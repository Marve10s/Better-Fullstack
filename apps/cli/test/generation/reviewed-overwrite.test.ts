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
            if (stage !== "committed") return;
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
