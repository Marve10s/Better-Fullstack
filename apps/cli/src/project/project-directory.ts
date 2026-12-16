import { isCancel, log, select, spinner } from "@clack/prompts";
import fs from "fs-extra";
import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { lstat, readdir, readlink } from "node:fs/promises";
import path from "node:path";
import pc from "picocolors";

import type { NavigableSelectOptions } from "@/prompts/core/navigable";

import { getPromptDriver, isSilent } from "@/presentation/context";
import { exitCancelled, handleError } from "@/presentation/errors";
import { getProjectName } from "@/prompts/project/project-name";

type DirectoryConflictAction = "overwrite" | "merge" | "rename" | "cancel";

export async function overwriteFingerprint(projectDir: string, contents = projectDir) {
  const hash = createHash("sha256");
  const root = await lstat(projectDir, { bigint: true });
  if (!root.isDirectory()) throw new Error("Overwrite requires a directory, not a link.");
  hash.update(`${root.dev}:${root.ino};`);
  async function visit(directory: string) {
    for (const entry of (await readdir(directory)).sort()) {
      const target = path.join(directory, entry);
      const stat = await lstat(target, { bigint: true });
      hash.update(JSON.stringify(path.relative(contents, target)));
      hash.update(`:${stat.dev}:${stat.ino}:${stat.mode}:${stat.size};`);
      if (stat.isFile()) {
        for await (const chunk of createReadStream(target)) hash.update(chunk);
      } else if (stat.isSymbolicLink()) {
        hash.update(await readlink(target));
      } else if (stat.isDirectory()) {
        await visit(target);
      }
    }
  }
  await visit(contents);
  return hash.digest("hex");
}

export async function beginReviewedOverwrite(projectDir: string, reviewed: string) {
  const parent = path.dirname(projectDir);
  if (parent === projectDir) throw new Error("Cannot overwrite a filesystem root.");
  const original = await lstat(projectDir);
  const backup = await fs.mkdtemp(path.join(parent, ".bfs-overwrite-"));
  function moveEntries(destination: string, entries: string[]) {
    for (const entry of entries) {
      fs.renameSync(path.join(projectDir, entry), path.join(destination, entry));
    }
  }
  let writing = false;
  function restore() {
    const current = fs.lstatSync(projectDir);
    if (current.dev !== original.dev || current.ino !== original.ino) {
      throw new Error("The destination was replaced.");
    }
    if (writing) {
      const entries = fs.readdirSync(projectDir);
      if (entries.length) {
        const recovery = fs.mkdtempSync(path.join(parent, ".bfs-partial-"));
        log.warn(`Saving files created during setup in ${recovery}.`);
        moveEntries(recovery, entries);
      }
    }
    for (const entry of fs.readdirSync(backup)) {
      fs.moveSync(path.join(backup, entry), path.join(projectDir, entry), { overwrite: false });
    }
    fs.rmdirSync(backup);
  }
  const recoveryMessage = `Could not finish restoring the project. Check ${backup} for original files.`;
  function restoreOnExit() {
    try {
      restore();
    } catch (error) {
      fs.writeSync(2, `${recoveryMessage} ${String(error)}\n`);
    }
  }
  function rollback(error: unknown) {
    process.off("exit", restoreOnExit);
    try {
      restore();
    } catch (restoreError) {
      log.error(recoveryMessage);
      const failure = new AggregateError([error, restoreError], recoveryMessage, { cause: error });
      throw failure;
    }
  }
  async function verifyBackup() {
    if ((await overwriteFingerprint(projectDir, backup)) !== reviewed) {
      throw new Error("The destination changed since overwrite was selected. Review it and retry.");
    }
  }
  process.once("exit", restoreOnExit);
  try {
    moveEntries(backup, fs.readdirSync(projectDir));
    await verifyBackup();
    if (fs.readdirSync(projectDir).length) {
      throw new Error("Files appeared during backup. Review the destination and retry.");
    }
  } catch (error) {
    rollback(error);
    throw error;
  }
  writing = true;
  return {
    verifyBackup,
    rollback,
    async commit() {
      process.off("exit", restoreOnExit);
      try {
        await fs.remove(backup);
      } catch {
        log.warn(`Could not remove the previous project at ${backup}.`);
      }
    },
  };
}

export async function handleDirectoryConflict(currentPathInput: string) {
  while (true) {
    const resolvedPath = path.resolve(process.cwd(), currentPathInput);
    const dirExists = await fs.pathExists(resolvedPath);
    const dirIsNotEmpty = dirExists && (await fs.readdir(resolvedPath)).length > 0;

    if (!dirIsNotEmpty) {
      return { finalPathInput: currentPathInput, shouldClearDirectory: false };
    }

    if (isSilent()) {
      throw new Error(
        `Directory "${currentPathInput}" already exists and is not empty. In silent mode, please provide a different project name or clear the directory manually.`,
      );
    }

    log.warn(`Directory "${pc.yellow(currentPathInput)}" already exists and is not empty.`);

    const conflictPrompt = {
      message: "What would you like to do?",
      options: [
        {
          value: "overwrite",
          label: "Overwrite",
          hint: "Empty the directory and create the project",
        },
        {
          value: "merge",
          label: "Merge",
          hint: "Create project files inside, potentially overwriting conflicts",
        },
        {
          value: "rename",
          label: "Choose a different name/path",
          hint: "Keep the existing directory and create a new one",
        },
        { value: "cancel", label: "Cancel", hint: "Abort the process" },
      ],
      initialValue: "rename",
    } satisfies NavigableSelectOptions<DirectoryConflictAction>;
    const driver = getPromptDriver();
    const action = driver
      ? await driver.select(conflictPrompt, { canGoBack: false, stepKey: "directoryConflict" })
      : await select<DirectoryConflictAction>(conflictPrompt);

    if (isCancel(action)) return exitCancelled("Operation cancelled.");

    switch (action) {
      case "overwrite":
        return { finalPathInput: currentPathInput, shouldClearDirectory: true };
      case "merge":
        log.info(
          `Proceeding into existing directory "${pc.yellow(
            currentPathInput,
          )}". Files may be overwritten.`,
        );
        return {
          finalPathInput: currentPathInput,
          shouldClearDirectory: false,
        };
      case "rename": {
        log.info("Please choose a different project name or path.");
        const newPathInput = await getProjectName(undefined);
        return await handleDirectoryConflict(newPathInput);
      }
      case "cancel":
        return exitCancelled("Operation cancelled.");
    }
  }
}

export async function setupProjectDirectory(finalPathInput: string, shouldClearDirectory: boolean) {
  let finalResolvedPath: string;
  let finalBaseName: string;

  if (finalPathInput === ".") {
    finalResolvedPath = process.cwd();
    finalBaseName = path.basename(finalResolvedPath);
  } else {
    finalResolvedPath = path.resolve(process.cwd(), finalPathInput);
    finalBaseName = path.basename(finalResolvedPath);
  }

  if (shouldClearDirectory) {
    const s = spinner();
    s.start(`Clearing directory "${finalResolvedPath}"...`);
    try {
      await fs.emptyDir(finalResolvedPath);
      s.stop(`Directory "${finalResolvedPath}" cleared.`);
    } catch (error) {
      s.stop(pc.red(`Failed to clear directory "${finalResolvedPath}".`));
      handleError(error);
    }
  } else {
    await fs.ensureDir(finalResolvedPath);
  }

  return { finalResolvedPath, finalBaseName };
}
