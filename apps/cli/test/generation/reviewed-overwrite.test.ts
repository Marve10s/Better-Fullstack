import { expect, test } from "bun:test";
import { writeFileSync } from "node:fs";
import { mkdir, mkdtemp, readdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { getDefaultConfig } from "@/constants";
import { createProject } from "@/helpers/core/create-project";
import { runWithContextAsync } from "@/presentation/context";
import { UserCancelledError } from "@/presentation/errors";
import { overwriteFingerprint } from "@/project/project-directory";

test.each(["edit", "replace"])(
  "reviewed overwrite refuses a destination change (%s)",
  async (change) => {
    const root = await mkdtemp(join(tmpdir(), "bfs-review-"));
    const projectDir = join(root, "example");
    const file = join(projectDir, "src", "index.ts");
    try {
      await mkdir(join(projectDir, "src"), { recursive: true });
      await writeFile(file, "before");
      const reviewed = await overwriteFingerprint(projectDir);
      if (change === "replace") {
        await rename(projectDir, join(root, "previous"));
        await mkdir(join(projectDir, "src"), { recursive: true });
      }
      await writeFile(file, "edited");
      const config = {
        ...getDefaultConfig(),
        projectDir,
        projectName: "example",
        relativePath: "example",
        install: false,
        git: false,
        addons: [],
      };
      await expect(
        runWithContextAsync({ silent: true }, () =>
          createProject(config, { clearExistingDirectory: true, reviewedOverwrite: reviewed }),
        ),
      ).rejects.toThrow("changed since overwrite was selected");
      expect(await readFile(file, "utf8")).toBe("edited");
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  },
);

test("cancel at the manifest checkpoint restores an overwritten project", async () => {
  const root = await mkdtemp(join(tmpdir(), "bfs-review-"));
  const projectDir = join(root, "example");
  try {
    await mkdir(join(projectDir, "src"), { recursive: true });
    await writeFile(join(projectDir, "src", "index.ts"), "original");
    await writeFile(join(projectDir, "package.json"), "{}");
    const reviewedOverwrite = await overwriteFingerprint(projectDir);
    const config = {
      ...getDefaultConfig(),
      projectDir,
      projectName: "example",
      relativePath: "example",
      install: false,
      git: false,
      addons: [],
    };
    await expect(
      runWithContextAsync({ silent: true }, () =>
        createProject(config, {
          clearExistingDirectory: true,
          reviewedOverwrite,
          onScaffoldCheckpoint(stage) {
            if (stage !== "before-commit") return;
            writeFileSync(join(projectDir, "notes.txt"), "during setup");
            throw new UserCancelledError();
          },
        }),
      ),
    ).rejects.toBeInstanceOf(UserCancelledError);
    expect(await readFile(join(projectDir, "package.json"), "utf8")).toBe("{}");
    expect(await readFile(join(projectDir, "src", "index.ts"), "utf8")).toBe("original");
    const recovery = (await readdir(root)).filter((name) => name !== "example");
    expect(recovery).toHaveLength(1);
    expect(await readFile(join(root, recovery[0]!, "notes.txt"), "utf8")).toBe("during setup");
    expect((await readdir(projectDir)).sort()).toEqual(["package.json", "src"]);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test.each(["add", "edit"])("preserves a last-minute %s before backup", async (change) => {
  const root = await mkdtemp(join(tmpdir(), "bfs-review-"));
  const projectDir = join(root, "example");
  try {
    await mkdir(projectDir);
    await writeFile(join(projectDir, "original.txt"), "before");
    const file = join(projectDir, change === "add" ? "new.txt" : "original.txt");
    const config = {
      ...getDefaultConfig(),
      projectDir,
      projectName: "example",
      relativePath: "example",
      install: false,
      git: false,
      addons: [],
    };
    const reviewedOverwrite = await overwriteFingerprint(projectDir);
    await expect(
      runWithContextAsync({ silent: true }, () =>
        createProject(config, {
          clearExistingDirectory: true,
          reviewedOverwrite,
          onScaffoldCheckpoint(stage) {
            if (stage === "before-write") writeFileSync(file, "edited");
          },
        }),
      ),
    ).rejects.toThrow("changed since overwrite was selected");
    expect(await readFile(file, "utf8")).toBe("edited");
    expect(await readdir(root)).toEqual(["example"]);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("a setup prompt exiting the process restores the reviewed project", async () => {
  const root = await mkdtemp(join(tmpdir(), "bfs-review-"));
  const projectDir = join(root, "example");
  try {
    await mkdir(projectDir);
    await writeFile(join(projectDir, "original.txt"), "original");
    const script = `
      import { beginReviewedOverwrite, overwriteFingerprint } from "./src/project/project-directory";
      import { exitCancelled } from "./src/presentation/errors";
      const dir = process.env.PROJECT_DIR;
      await beginReviewedOverwrite(dir, await overwriteFingerprint(dir));
      await Bun.write(dir + "/new.txt", "partial");
      exitCancelled("Operation cancelled");
    `;
    const child = Bun.spawn([process.execPath, "-e", script], {
      cwd: join(import.meta.dir, "../.."),
      env: { ...process.env, PROJECT_DIR: projectDir },
    });
    expect(await child.exited).toBe(1);
    expect(await readFile(join(projectDir, "original.txt"), "utf8")).toBe("original");
    const partial = (await readdir(root)).find((name) => name.startsWith(".bfs-partial-"));
    expect(await readFile(join(root, partial!, "new.txt"), "utf8")).toBe("partial");
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test.skipIf(process.platform === "win32")(
  "Ctrl+C at Prisma setup cancels the overwrite",
  async () => {
    const root = await mkdtemp(join(tmpdir(), "bfs-review-"));
    const projectDir = join(root, "example");
    try {
      await mkdir(projectDir);
      await writeFile(join(projectDir, "original.txt"), "original");
      const script = `
      import { getDefaultConfig } from "./src/constants";
      import { createProject } from "./src/helpers/core/create-project";
      import { overwriteFingerprint } from "./src/project/project-directory";
      const projectDir = process.env.PROJECT_DIR;
      const config = {
        ...getDefaultConfig(), projectDir, projectName: "example", relativePath: "example",
        git: false, install: false, addons: [], database: "postgres", orm: "prisma",
        dbSetup: "prisma-postgres", auth: "none", frontend: ["none"], api: "none",
      };
      await createProject(config, {
        clearExistingDirectory: true, reviewedOverwrite: await overwriteFingerprint(projectDir),
      });
    `;
      let output = "";
      let cancelled = false;
      const child = Bun.spawn([process.execPath, "-e", script], {
        cwd: join(import.meta.dir, "../.."),
        env: { ...process.env, CI: "false", PROJECT_DIR: projectDir },
        terminal: {
          data(terminal, data) {
            output += new TextDecoder().decode(data);
            if (!cancelled && output.includes("Prisma Postgres setup: choose mode")) {
              cancelled = true;
              terminal.write("\x03");
            }
          },
        },
      });
      const timeout = setTimeout(() => child.kill(), 8000);
      try {
        expect(await child.exited).toBe(1);
        expect(cancelled).toBe(true);
        expect(await readFile(join(projectDir, "original.txt"), "utf8")).toBe("original");
      } finally {
        clearTimeout(timeout);
        child.terminal?.close();
      }
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  },
  10000,
);
