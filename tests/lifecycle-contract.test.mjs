import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import test from "node:test";

const root = new URL("../", import.meta.url);
const execFileAsync = promisify(execFile);

test("owns local app lifecycle and background launch", async () => {
  const [script, packageSource, gitignore, readme, viteConfig] = await Promise.all([
    readFile(new URL("scripts/app.ps1", root), "utf8"),
    readFile(new URL("package.json", root), "utf8"),
    readFile(new URL(".gitignore", root), "utf8"),
    readFile(new URL("README.md", root), "utf8"),
    readFile(new URL("vite.config.ts", root), "utf8"),
  ]);
  const packageJson = JSON.parse(packageSource);

  for (const action of [
    "status",
    "url",
    "logs",
    "ready",
    "start",
    "stop",
    "restart",
    "doctor",
    "rebuild",
    "rebuild-restart",
  ]) {
    assert.match(script, new RegExp(`[\"']${action}[\"']`));
  }

  assert.match(script, /Start-Process/);
  assert.match(script, /WindowStyle\s+Hidden/);
  assert.match(script, /Invoke-WebRequest/);
  assert.match(script, /Stop-Process/);
  assert.match(script, /["']--hostname["']/);
  assert.equal(
    packageJson.scripts["app:start:hidden"],
    "powershell -NoProfile -ExecutionPolicy Bypass -File ./scripts/app.ps1 start -Hidden",
  );
  assert.match(gitignore, /app_work\//);
  assert.match(readme, /npm run app:status/);
  assert.match(readme, /npm run app:stop/);
  assert.match(viteConfig, /inspectorPort:\s*false/);
  assert.match(viteConfig, /command\s*===\s*["']build["']/);
  assert.match(viteConfig, /\.\.\.productionPlugins/);
});

test("status accepts an absent remainder argument", async () => {
  const script = fileURLToPath(new URL("scripts/app.ps1", root));
  const { stdout } = await execFileAsync(
    "powershell",
    ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", script, "status"],
    { cwd: fileURLToPath(root) },
  );

  assert.match(
    stdout.trim(),
    /^(stopped|stale-pid|blocked|running-healthy|running-unhealthy)$/,
  );
});
