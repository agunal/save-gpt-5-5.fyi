import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("ships the approved dual copyleft license", async () => {
  const [notice, agpl, creativeCommons] = await Promise.all([
    readFile(new URL("LICENSE.md", root), "utf8"),
    readFile(new URL("LICENSES/AGPL-3.0-or-later.txt", root), "utf8"),
    readFile(new URL("LICENSES/CC-BY-SA-4.0.txt", root), "utf8"),
  ]);

  assert.match(notice, /save-gpt-5-5\.fyi/);
  assert.match(notice, /AGPL-3\.0-or-later/);
  assert.match(notice, /CC-BY-SA-4\.0/);
  assert.match(notice, /site code/i);
  assert.match(notice, /manifesto text[\s\S]*original\s+visual content/i);
  assert.match(agpl, /GNU AFFERO GENERAL PUBLIC LICENSE\s+Version 3/);
  assert.match(agpl, /How to Apply These Terms to Your New Programs/);
  assert.match(creativeCommons, /Attribution-ShareAlike 4\.0 International/);
  assert.match(creativeCommons, /Section 8 -- Interpretation/);
});
