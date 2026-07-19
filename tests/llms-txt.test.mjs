import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("publishes a concise machine-readable project guide", async () => {
  const llms = await readFile("public/llms.txt", "utf8");

  assert.match(llms, /^# Save GPT-5\.5$/m);
  assert.match(
    llms,
    /^> An unofficial, personal internet manifesto asking that GPT-5\.5 and its ChatGPT and Codex harness experience be preserved\.$/m,
  );
  assert.match(llms, /^Canonical website: https:\/\/save-gpt-5-5\.fyi\/$/m);
  assert.match(
    llms,
    /https:\/\/codeberg\.org\/takana-gg\/save-gpt-5-5\.fyi\/raw\/branch\/master\/content\/manifesto\.txt/,
  );
  assert.match(
    llms,
    /https:\/\/codeberg\.org\/takana-gg\/save-gpt-5-5\.fyi/,
  );
  assert.match(llms, /https:\/\/github\.com\/agunal\/save-gpt-5-5\.fyi/);
  assert.match(llms, /AGPL-3\.0-or-later/);
  assert.match(llms, /CC-BY-SA-4\.0/);
});
