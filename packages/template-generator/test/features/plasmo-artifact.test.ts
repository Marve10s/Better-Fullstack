import { expect, it } from "bun:test";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

it("checks the actual scripts in the built Plasmo popup", async () => {
  const project = await mkdtemp(join(tmpdir(), "plasmo-artifact-"));
  const output = join(project, "apps/extension/build/chrome-mv3-prod");
  const verifier = join(import.meta.dir, "../_fixtures/verify-plasmo-artifact.ts");
  const manifest = {
    manifest_version: 3,
    content_security_policy: { extension_pages: "script-src 'self'; object-src 'self'" },
    action: { default_popup: "popup.html" },
    background: { service_worker: "bundle.js" },
    icons: { 16: "icon.png" },
    content_scripts: [{ matches: ["https://example.com/*"], run_at: "document_idle", js: ["bundle.js"] }],
  };

  async function verify(html: string) {
    await writeFile(join(output, "popup.html"), html);
    return Bun.spawnSync([process.execPath, verifier, project]);
  }

  async function expectRejected(html: string, message: string) {
    const result = await verify(html);
    expect(result.exitCode).not.toBe(0);
    expect(result.stderr.toString()).toContain(message);
  }

  try {
    await mkdir(output, { recursive: true });
    await writeFile(join(output, "manifest.json"), JSON.stringify(manifest));
    await writeFile(join(output, "bundle.js"), "");
    await writeFile(join(output, "icon.png"), "");
    const entry = '<script src="bundle.js"></script >';
    await writeFile(join(output, "popup.css"), "");
    expect((await verify('<link rel="stylesheet" href="popup.css">' + entry)).exitCode).toBe(0);
    expect((await verify('<script src="/bundle.js"></script>')).exitCode).toBe(0);
    await expectRejected('<script src="bundle.js">1</script >', "Inline code");
    await expectRejected(entry + "<script>1</script >", "Inline script");
    await expectRejected('<script src="missing.js"></script >', "missing.js");
    await expectRejected("<!-- " + entry + " -->", "Popup must load its bundled entrypoint");
    await expectRejected('<link href="">' + entry, "Empty link");
    await expectRejected('<link href="https://example.com/site.css">' + entry, "Non-local artifact reference");
  } finally {
    await rm(project, { recursive: true, force: true });
  }
});
