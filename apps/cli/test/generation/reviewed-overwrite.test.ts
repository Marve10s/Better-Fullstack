import { expect, test } from "bun:test";
import { mkdir, mkdtemp, readFile, rename, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { getDefaultConfig } from "@/constants";
import { createProject } from "@/helpers/core/create-project";
import { runWithContextAsync } from "@/presentation/context";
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
