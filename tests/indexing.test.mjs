import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const canonical = "https://save-gpt-5-5.fyi/";
const key = "5b258178043a4b919a41e0eb3ac4e9a5";

test("publishes crawler discovery files", async () => {
  const [robots, sitemap, keyFile] = await Promise.all([
    readFile("public/robots.txt", "utf8"),
    readFile("public/sitemap.xml", "utf8"),
    readFile(`public/${key}.txt`, "utf8"),
  ]);

  assert.match(robots, /^User-agent: \*$/m);
  assert.match(robots, /^Allow: \/$/m);
  assert.match(
    robots,
    /^Sitemap: https:\/\/save-gpt-5-5\.fyi\/sitemap\.xml$/m,
  );
  assert.match(sitemap, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  assert.equal((sitemap.match(/<url>/g) ?? []).length, 1);
  assert.match(sitemap, /<loc>https:\/\/save-gpt-5-5\.fyi\/<\/loc>/);
  assert.equal(keyFile.trim(), key);
  assert.equal(canonical, "https://save-gpt-5-5.fyi/");
});
