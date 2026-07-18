import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

function decodeEntities(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;|&#x27;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([\da-f]+);/gi, (_, code) =>
      String.fromCodePoint(Number.parseInt(code, 16)),
    );
}

function normalizeVisible(value) {
  return decodeEntities(value).replace(/\s+/g, " ").trim();
}

function assertVisibleSourceLinesInOrder(html, source) {
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1];
  assert.ok(main, "rendered HTML contains the manifesto main landmark");
  const visible = normalizeVisible(
    main
      .replace(/<!--[\s\S]*?-->/g, " ")
      .replace(/<\/?a\b[^>]*>/gi, "")
      .replace(/<[^>]+>/g, " "),
  );
  let cursor = 0;
  for (const sourceLine of source.split(/\r?\n/)) {
    const needle = normalizeVisible(sourceLine.replace(/^#{1,2}\s+/, ""));
    if (!needle) continue;
    const index = visible.indexOf(needle, cursor);
    assert.notEqual(index, -1, `missing or out-of-order source line: ${needle}`);
    cursor = index + needle.length;
  }
}

test("server-renders the complete manifesto in source order", async () => {
  const [response, source] = await Promise.all([
    render(),
    readFile(new URL("../content/manifesto.txt", import.meta.url), "utf8"),
  ]);
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<main[^>]+id="manifesto"/);
  assert.match(html, /<h1[^>]*>Save-gpt5-5\.ai<\/h1>/);
  assert.match(html, /<h2[^>]*>Call To Action<\/h2>/);
  assert.match(html, /<h2[^>]*>Tiny Text<\/h2>/);
  assert.match(html, /Provenance chain for this thought:/);
  assert.match(html, /the canonical repo for this project lives on codeberg/);
  assert.doesNotMatch(
    html,
    /Building your site|Your site is taking shape|codex-preview/,
  );
  assert.match(html, /<html[^>]+lang="en"/);
  assert.match(html, /<link[^>]+rel="canonical"[^>]+save-gpt-5-5\.fyi/);
  assert.match(html, /<meta[^>]+property="og:title"[^>]+Save GPT-5\.5/);
  assert.match(
    html,
    /<meta[^>]+property="og:image"[^>]+save-gpt-5-5\.fyi\/og\.png/,
  );
  assert.match(
    html,
    /<meta[^>]+name="twitter:card"[^>]+summary_large_image/,
  );
  assert.doesNotMatch(html, /react-loading-skeleton|codex-preview/);
  await access(new URL("../public/og.png", import.meta.url));
  assertVisibleSourceLinesInOrder(html, source);
});
