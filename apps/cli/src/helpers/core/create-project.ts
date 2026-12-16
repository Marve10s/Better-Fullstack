import { lifecycleResult } from "@better-fullstack/project-lifecycle/contracts";
import { log } from "@clack/prompts";
import { $ } from "execa";
import fs from "fs-extra";
import os from "node:os";
import path from "node:path";

import { writeBtsConfig } from "@/config/bts-config";
import { setupAddons } from "@/helpers/addons/addons-setup";
import { setupDatabase } from "@/helpers/core/db-setup";
import { commitInitialScaffold, initializeGit } from "@/helpers/core/git";
import {
  installDependencies,
  runCargoBuild,
  runBundleInstall,
  runDotnetRestore,
  runGradleTests,
  runMavenTests,
  runPythonInstall,
  runGoModTidy,
  runShardsInstall,
  runComposerInstall,
  runMixCompile,
  type SetupStepResult,
} from "@/helpers/core/install-dependencies";
import { displayPostInstallInstructions } from "@/helpers/core/post-installation";
import { applyDependencyVersionChannel } from "@/lifecycle/dependency-version-channel";
import {
  collectStructuredBaselines,
  getCurrentLifecycleVersions,
  recordScaffoldManifest,
} from "@/lifecycle/scaffold-manifest";
import { formatProject } from "@/platform/file-formatter";
import { childStderr, isSilent, withSetupCancellation } from "@/presentation/context";
import { exitCancelled, UserCancelledError } from "@/presentation/errors";
import { beginReviewedOverwrite, overwriteFingerprint } from "@/project/project-directory";
import { ProjectCreationError, type CreationStage } from "@/telemetry/creation-failure";
import { getStandaloneBackendEcosystem, isToolingOverlayOnly, type ProjectConfig } from "@/types";

export interface CreateProjectOptions {
  clearExistingDirectory?: boolean;
  reviewedOverwrite?: string;
  manualDb?: boolean;
  yolo?: boolean;
  allowExistingDirectory?: boolean;
  onScaffoldCheckpoint?: (stage: "before-write" | "before-commit" | "committed") => void;
}

export async function createProject(options: ProjectConfig, cliInput: CreateProjectOptions = {}) {
  const projectDir = options.projectDir;
  const isConvex = options.backend === "convex";
  const setupFailures: SetupStepResult[] = [];
  let addonWarnings: string[] = [];

  // Track whether the target directory already had user content before we
  // started writing. If it did (merge mode), we must never delete it on
  // failure; if it was empty/new, we own everything in it and can roll back.
  const dirHadContentBefore =
    (await fs.pathExists(projectDir)) && (await fs.readdir(projectDir)).length > 0;
  if (dirHadContentBefore && cliInput.allowExistingDirectory === false) {
    throw new ProjectCreationError(
      `Refusing to create a project in non-empty directory: ${projectDir}`,
      "directory_preparation",
      undefined,
      "target-not-empty",
    );
  }

  let failureStage: CreationStage = "directory_preparation";
  let overwrite: Awaited<ReturnType<typeof beginReviewedOverwrite>> | undefined;
  try {
    await fs.ensureDir(projectDir);
    failureStage = "generation";

    // Loaded here instead of at module top to keep CLI startup fast - the
    // template-generator bundle embeds all templates (~2.5 MB of source).
    const [
      { generateVirtualProject, EMBEDDED_TEMPLATES, getGraphProjectTasks },
      { writeTreeToFilesystem },
    ] = await Promise.all([
      import("@better-fullstack/template-generator"),
      import("@better-fullstack/template-generator/fs-writer"),
    ]);

    const result = await generateVirtualProject({
      config: options,
      skipDesignLintValidation: cliInput.yolo,
      templates: EMBEDDED_TEMPLATES,
    });

    if (!result.success || !result.tree) {
      throw new Error(result.error || "Failed to generate project templates");
    }

    failureStage = "file_write";
    if (
      cliInput.clearExistingDirectory &&
      cliInput.reviewedOverwrite !== undefined &&
      (await overwriteFingerprint(projectDir)) !== cliInput.reviewedOverwrite
    ) {
      throw new Error("The destination changed since overwrite was selected. Review it and retry.");
    }
    cliInput.onScaffoldCheckpoint?.("before-write");
    if (cliInput.clearExistingDirectory) {
      if (cliInput.reviewedOverwrite !== undefined) {
        overwrite = await beginReviewedOverwrite(projectDir, cliInput.reviewedOverwrite);
      } else {
        await fs.emptyDir(projectDir);
      }
    }
    await writeTreeToFilesystem(result.tree, projectDir);
    failureStage = "project_configuration";
    if (await fs.pathExists(path.join(projectDir, "package.json"))) {
      await setPackageManagerVersion(projectDir, options.packageManager);
      await ensurePackageManagerProjectFiles(projectDir, options.packageManager);
    }

    const setup = async () => {
      if (!isConvex && options.database !== "none") {
        const dbResult = await setupDatabase(options, cliInput);
        if (dbResult && !dbResult.success) setupFailures.push(dbResult);
      }

      if (options.addons.length > 0 && options.addons[0] !== "none") {
        addonWarnings = await setupAddons(options);
      }
    };
    if (overwrite) await withSetupCancellation(exitCancelled, setup);
    else await setup();

    await applyDependencyVersionChannel(projectDir, options.versionChannel);

    await writeBtsConfig(options);

    await formatProject(projectDir);

    // Record the scaffold baseline (bts.lock.json) from the final formatted,
    // pre-install bytes so `bfs update` can later tell template drift apart from
    // user edits. The pure-render content of package.json / *.env.example (before
    // the post-processing above mutated them on disk) is kept alongside the
    // hashes so `bfs update` can structurally merge future template changes.
    // The versioned manifest is part of a complete scaffold transaction. A
    // project without it cannot prove lineage or recover future mutations.
    failureStage = "scaffold_manifest";
    const manifest = await recordScaffoldManifest(projectDir, {
      baselines: collectStructuredBaselines(result.tree),
    });
    if (!manifest) {
      throw new Error("Failed to record the versioned scaffold manifest");
    }

    if (overwrite) await overwrite.verifyBackup();
    cliInput.onScaffoldCheckpoint?.("before-commit");
    await overwrite?.commit();
    overwrite = undefined;
    cliInput.onScaffoldCheckpoint?.("committed");
    if (!isSilent()) log.success("Project template successfully scaffolded!");

    failureStage = "git_initialization";
    const repositoryInitialized = await initializeGit(projectDir, options.git);

    failureStage = "dependency_install";
    const standaloneEcosystem = getStandaloneBackendEcosystem(options.stackParts);
    const usesGraph =
      Boolean(options.stackParts?.length) &&
      !isToolingOverlayOnly(options.stackParts) &&
      !standaloneEcosystem;
    const installEcosystem = standaloneEcosystem ?? options.ecosystem;
    if (options.install && usesGraph) {
      for (const task of getGraphProjectTasks(options)) {
        if (!task.setup) continue;
        if (task.kind === "workspace") {
          const result = await installDependencies({
            projectDir,
            packageManager: options.packageManager,
          });
          if (!result.success) setupFailures.push(result);
          continue;
        }
        try {
          if (!isSilent()) log.step(`Preparing ${task.label} (${task.path})`);
          await $({ cwd: projectDir, stderr: childStderr() })`bash -c ${task.setup}`;
        } catch (error) {
          setupFailures.push({
            step: `Prepare ${task.label}`,
            success: false,
            errorMessage: error instanceof Error ? error.message : String(error),
          });
        }
      }
    }

    // Skip npm/pnpm/bun install for Rust/Python/Go/Java projects (they use native toolchains)
    if (
      options.install &&
      !usesGraph &&
      (installEcosystem === "typescript" || installEcosystem === "react-native")
    ) {
      const result = await installDependencies({
        projectDir,
        packageManager: options.packageManager,
      });
      if (!result.success) setupFailures.push(result);
    }

    // Run cargo build for Rust projects
    if (options.install && !usesGraph && installEcosystem === "rust") {
      const result = await runCargoBuild({ projectDir });
      if (!result.success) setupFailures.push(result);
    }

    // Install Python dependencies with the selected Python package manager.
    if (options.install && !usesGraph && installEcosystem === "python") {
      const result = await runPythonInstall({
        projectDir,
        packageManager: options.pythonPackageManager,
      });
      if (!result.success) setupFailures.push(result);
    }

    // Run go mod tidy for Go projects
    if (options.install && !usesGraph && installEcosystem === "go") {
      const result = await runGoModTidy({ projectDir });
      if (!result.success) setupFailures.push(result);
    }

    // Run wrapper-based verification for Java projects
    if (
      options.install &&
      !usesGraph &&
      installEcosystem === "java" &&
      options.javaBuildTool !== "none"
    ) {
      const result =
        options.javaBuildTool === "gradle"
          ? await runGradleTests({ projectDir })
          : await runMavenTests({ projectDir });
      if (!result.success) setupFailures.push(result);
    }

    if (options.install && !usesGraph && installEcosystem === "crystal") {
      const result = await runShardsInstall({ projectDir });
      if (!result.success) setupFailures.push(result);
    }

    if (options.install && !usesGraph && installEcosystem === "ruby") {
      const result = await runBundleInstall({ projectDir });
      if (!result.success) setupFailures.push(result);
    }

    if (options.install && !usesGraph && installEcosystem === "php") {
      const result = await runComposerInstall({ projectDir });
      if (!result.success) setupFailures.push(result);
    }

    if (options.install && !usesGraph && installEcosystem === "elixir") {
      const result = await runMixCompile({ projectDir });
      if (!result.success) setupFailures.push(result);
    }

    if (options.install && !usesGraph && installEcosystem === "dotnet") {
      const result = await runDotnetRestore({ projectDir });
      if (!result.success) setupFailures.push(result);
    }

    failureStage = "git_commit";
    await commitInitialScaffold(projectDir, repositoryInitialized);

    failureStage = "post_installation";
    if (!isSilent()) {
      await displayPostInstallInstructions({
        ...options,
        depsInstalled: options.install && setupFailures.length === 0,
      });
    }

    return {
      projectDir,
      setupFailures,
      addonWarnings,
      fileCount: result.tree.fileCount,
      directoryCount: result.tree.directoryCount,
      lifecycle: lifecycleResult({
        operation: "create",
        status: "applied",
        projectDir,
        changes: { added: Object.keys(manifest.hashes).length },
        warnings: [
          ...setupFailures.map((failure) => `${failure.step} did not complete`),
          ...addonWarnings,
        ],
        provenance: {
          source: null,
          target: getCurrentLifecycleVersions(),
          verified: true,
        },
        recovery: { available: false, automaticRollback: true },
        nextActions: [
          "Install dependencies if they were skipped, then run `create-better-fullstack check`.",
        ],
      }),
    };
  } catch (error) {
    if (overwrite) {
      overwrite.rollback(error);
    } else if (cliInput.reviewedOverwrite === undefined) {
      await rollbackPartialProject(projectDir, dirHadContentBefore);
    }
    if (error instanceof UserCancelledError) throw error;
    if (error instanceof Error) {
      if (!isSilent()) console.error(error.stack);
      throw new ProjectCreationError(
        `Error during project creation: ${error.message}`,
        failureStage,
        error,
      );
    }
    if (!isSilent()) console.error(error);
    throw new ProjectCreationError(
      `An unexpected error occurred: ${String(error)}`,
      failureStage,
      error,
    );
  }
}

/**
 * Remove a half-written project directory after a fatal scaffolding error so the
 * user is not left with a broken, partially generated project. Only removes
 * directories we created ourselves (empty/new before scaffolding) - never one
 * that already had user content (merge mode). Set BTS_KEEP_FAILED_OUTPUT=1 to
 * keep the partial output for debugging template failures.
 */
async function rollbackPartialProject(
  projectDir: string,
  dirHadContentBefore: boolean,
): Promise<void> {
  if (dirHadContentBefore || process.env.BTS_KEEP_FAILED_OUTPUT) {
    if (!isSilent() && dirHadContentBefore) {
      log.warn(
        `Left partially created files in ${projectDir} (directory already existed). Review and clean up manually.`,
      );
    }
    return;
  }

  try {
    await fs.remove(projectDir);
    if (!isSilent()) {
      log.warn(
        `Cleaned up partially created project at ${projectDir}. Set BTS_KEEP_FAILED_OUTPUT=1 to keep it for debugging.`,
      );
    }
  } catch {
    // Best-effort cleanup; surface nothing if removal itself fails.
  }
}

async function setPackageManagerVersion(
  projectDir: string,
  packageManager: ProjectConfig["packageManager"],
): Promise<void> {
  const pkgJsonPath = path.join(projectDir, "package.json");
  if (!(await fs.pathExists(pkgJsonPath))) return;

  try {
    // Avoid local package manager shims in the generated project affecting detection.
    const { stdout } = await $({ cwd: os.tmpdir() })`${packageManager} -v`;
    const version = stdout.trim();
    const pkgJson = await fs.readJson(pkgJsonPath);
    pkgJson.packageManager = `${packageManager}@${version}`;
    await fs.writeJson(pkgJsonPath, pkgJson, { spaces: 2 });
  } catch {
    const pkgJson = await fs.readJson(pkgJsonPath);
    delete pkgJson.packageManager;
    await fs.writeJson(pkgJsonPath, pkgJson, { spaces: 2 });
  }
}

async function ensurePackageManagerProjectFiles(
  projectDir: string,
  packageManager: ProjectConfig["packageManager"],
): Promise<void> {
  if (packageManager !== "yarn") {
    return;
  }

  const yarnLockPath = path.join(projectDir, "yarn.lock");
  if (await fs.pathExists(yarnLockPath)) {
    return;
  }

  await fs.writeFile(yarnLockPath, "");
}
