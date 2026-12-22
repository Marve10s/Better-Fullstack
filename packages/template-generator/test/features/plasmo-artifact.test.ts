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

  try {
    await mkdir(output, { recursive: true });
    await writeFile(join(output, "manifest.json"), JSON.stringify(manifest));
    await writeFile(join(output, "bundle.js"), "");
    await writeFile(join(output, "icon.png"), "");
    const entry = '<script src="bundle.js"></script >';
    expect((await verify(entry)).exitCode).toBe(0);
    expect((await verify('<script src="/bundle.js"></script>')).exitCode).toBe(0);
    expect((await verify('<script src="bundle.js">1</script >')).exitCode).not.toBe(0);
    const inline = await verify(entry + "<script>1</script >");
    expect(inline.exitCode).not.toBe(0);
    expect(inline.stderr.toString()).toContain("Inline script");
    const missing = await verify('<script src="missing.js"></script >');
    expect(missing.exitCode).not.toBe(0);
    expect(missing.stderr.toString()).toContain("missing.js");
    expect((await verify("<!-- " + entry + " -->")).exitCode).not.toBe(0);
  } finally {
    await rm(project, { recursive: true, force: true });
  }
});
