# Search Indexing Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publish crawler discovery files and submit the canonical homepage to IndexNow.

**Architecture:** Keep discovery artifacts as static files under `public/` so Vinext copies them directly into the Sites deployment. Protect their exact contents with a Node test, deploy the validated source, verify the live endpoints, then notify IndexNow once.

**Tech Stack:** Vinext, Node.js built-in test runner, XML sitemap protocol, robots exclusion protocol, IndexNow HTTP API, ChatGPT Sites.

## Global Constraints

- Canonical URL is exactly `https://save-gpt-5-5.fyi/`.
- Do not modify manifesto text or visual presentation.
- IndexNow key is exactly `5b258178043a4b919a41e0eb3ac4e9a5`.
- Work directly on `master`.
- Use test-first implementation and deploy only after build and tests pass.

---

### Task 1: Specify crawler discovery artifacts

**Files:**
- Create: `tests/indexing.test.mjs`
- Create: `public/robots.txt`
- Create: `public/sitemap.xml`
- Create: `public/5b258178043a4b919a41e0eb3ac4e9a5.txt`

**Interfaces:**
- Consumes: the canonical hostname and generated IndexNow key.
- Produces: three static URLs consumed by crawlers and the IndexNow service.

- [x] **Step 1: Write the failing test**

```js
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
```

- [x] **Step 2: Run the focused test and verify it fails because the files are absent**

Run: `node --test tests/indexing.test.mjs`

Expected: FAIL with `ENOENT` for `public/robots.txt`.

- [x] **Step 3: Add the minimal static artifacts**

`public/robots.txt`:

```text
User-agent: *
Allow: /
Sitemap: https://save-gpt-5-5.fyi/sitemap.xml
```

`public/sitemap.xml`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://save-gpt-5-5.fyi/</loc>
  </url>
</urlset>
```

`public/5b258178043a4b919a41e0eb3ac4e9a5.txt`:

```text
5b258178043a4b919a41e0eb3ac4e9a5
```

- [x] **Step 4: Run the focused test and full suite**

Run: `node --test tests/indexing.test.mjs`

Expected: one passing test.

Run: `npm test`

Expected: build succeeds and all tests pass.

- [ ] **Step 5: Commit the verified source**

```powershell
git add docs/superpowers/specs/2026-07-18-search-indexing-design.md docs/superpowers/plans/2026-07-18-search-indexing.md tests/indexing.test.mjs public/robots.txt public/sitemap.xml public/5b258178043a4b919a41e0eb3ac4e9a5.txt
git commit -m "feat: add search indexing discovery"
```

### Task 2: Publish and notify search engines

**Files:**
- Modify: no source files.

**Interfaces:**
- Consumes: the verified deployment and live public artifact URLs.
- Produces: a production deployment and an IndexNow receipt.

- [ ] **Step 1: Run final validation**

Run: `npm run build`

Expected: exit code 0.

Run: `npm run lint`

Expected: exit code 0.

- [ ] **Step 2: Publish the committed source through Sites**

Package the validated artifact, save one new Sites version, deploy it to the existing public site, and poll until the deployment status is `succeeded`.

- [ ] **Step 3: Verify live crawler endpoints**

Request the homepage, `/robots.txt`, `/sitemap.xml`, and `/5b258178043a4b919a41e0eb3ac4e9a5.txt`.

Expected: all return `200`; the three artifact bodies match the source.

- [ ] **Step 4: Notify IndexNow**

Request:

```text
https://api.indexnow.org/indexnow?url=https%3A%2F%2Fsave-gpt-5-5.fyi%2F&key=5b258178043a4b919a41e0eb3ac4e9a5
```

Expected: HTTP `200` or first-use `202`.

- [ ] **Step 5: Report the remaining owner action**

Provide the live sitemap URL and tell the owner to submit it in Google Search Console and request indexing for the canonical homepage.
