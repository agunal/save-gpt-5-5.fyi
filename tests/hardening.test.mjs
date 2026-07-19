import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("hardening-test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("https://save-gpt-5-5.fyi/", {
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

test("adds the production security header contract", async () => {
  const response = await render();

  assert.equal(response.status, 200);
  assert.equal(
    response.headers.get("strict-transport-security"),
    "max-age=63072000; includeSubDomains",
  );
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.equal(
    response.headers.get("referrer-policy"),
    "strict-origin-when-cross-origin",
  );
  assert.equal(response.headers.get("x-frame-options"), "DENY");
  assert.equal(
    response.headers.get("permissions-policy"),
    "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  );
  const contentSecurityPolicy = response.headers.get(
    "content-security-policy",
  );
  assert.match(contentSecurityPolicy, /default-src 'self'/);
  assert.match(contentSecurityPolicy, /object-src 'none'/);
  assert.match(contentSecurityPolicy, /frame-ancestors 'none'/);
  assert.match(contentSecurityPolicy, /form-action 'none'/);
});

test("serves crawler-friendly, cacheable HTML with explicit image metadata", async () => {
  const response = await render();
  const html = await response.text();

  assert.equal(response.headers.get("cache-control"), "public, max-age=300");
  assert.equal(Number(response.headers.get("content-length")), Buffer.byteLength(html));
  assert.match(html, /<html[^>]+prefix="og: https:\/\/ogp\.me\/ns#"/);
  assert.match(
    html,
    /property="og:image" content="https:\/\/save-gpt-5-5\.fyi\/og\.jpg\?v=2"/,
  );
  assert.match(html, /property="og:image:secure_url"/);
  assert.match(html, /property="og:image:type" content="image\/jpeg"/);
});

test("keeps the social preview as a compact baseline JPEG", async () => {
  const socialCard = await readFile("public/og.jpg");

  assert.equal(socialCard.subarray(0, 2).toString("hex"), "ffd8");
  assert.equal(socialCard.subarray(-2).toString("hex"), "ffd9");
  assert.ok(
    socialCard.length < 500_000,
    `social preview must be smaller than 500 KB; got ${socialCard.length} bytes`,
  );
});
