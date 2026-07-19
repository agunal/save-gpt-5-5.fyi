# Maintenance Hardening Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Resolve actionable dependency advisories, reduce the social card below 500 KB, and add production security headers without changing the visible site.

**Architecture:** Keep the existing vinext/Sites application and insert a small response-hardening function at the Worker boundary. Optimize the existing PNG mechanically, refresh only necessary dependencies, and remove unused starter-only database/authentication code that otherwise expands the audit surface.

**Tech Stack:** TypeScript, vinext, Vite, Cloudflare Worker/Sites, Node test runner, PNG tooling.

## Global Constraints

- Work directly on `master` as requested.
- Preserve all manifesto text, layout, links, canonical metadata, and `www` behavior.
- Keep `public/og.png` as a 1200x630 PNG smaller than 500,000 bytes.
- Preserve the intentional Codeberg/GitHub `README.md` difference.
- Publish the exact validated canonical commit through Sites.

---

### Task 1: Lock the security and image contracts

**Files:**
- Modify: `tests/rendered-html.test.mjs`
- Modify: `tests/indexing.test.mjs`

**Interfaces:**
- Consumes: the built Worker exported by `dist/server/index.js` and `public/og.png`.
- Produces: regression assertions for response headers and PNG dimensions/size.

- [ ] **Step 1: Write failing header assertions**

Add exact assertions for HSTS, `nosniff`, referrer policy, denied framing,
permissions policy, and required CSP directives to the existing rendered HTML
test after the response status assertion.

- [ ] **Step 2: Write failing social-card assertions**

Read the PNG bytes, decode width and height from the PNG IHDR fields at byte
offsets 16 and 20, and assert the PNG signature, 1200x630 dimensions, and
`bytes.length < 500_000`.

- [ ] **Step 3: Verify RED**

Run `npm test` and confirm failures report missing headers and the current
1.49 MB image size.

### Task 2: Add production response hardening

**Files:**
- Modify: `worker/index.ts`

**Interfaces:**
- Consumes: `Response` objects from image optimization and the vinext handler.
- Produces: `withSecurityHeaders(response: Response): Response` returning the
  same status/body with the exact header contract applied.

- [ ] **Step 1: Implement the minimal response wrapper**

Create a `Headers` copy, set the six approved headers, and return a new
`Response(response.body, { status, statusText, headers })`.

- [ ] **Step 2: Apply it to both response paths**

Await the image-optimization response and the main handler response, then pass
each through `withSecurityHeaders` before returning.

- [ ] **Step 3: Verify GREEN for headers**

Run `npm test` and confirm only the image-size assertion remains red.

### Task 3: Optimize the existing social card

**Files:**
- Modify: `public/og.png`

**Interfaces:**
- Consumes: the existing 1200x630 artwork.
- Produces: visually equivalent indexed PNG at the same dimensions below
  500,000 bytes.

- [ ] **Step 1: Create an optimized candidate**

Use an installed PNG/ImageMagick optimizer to strip metadata and reduce the
palette without resizing or regenerating the artwork. Write the candidate under
`app_work/tmp/` first.

- [ ] **Step 2: Validate and promote the candidate**

Confirm 1200x630 dimensions, size below 500,000 bytes, and acceptable visual
fidelity before replacing `public/og.png`.

- [ ] **Step 3: Verify GREEN for the asset**

Run `npm test` and confirm all asset and metadata assertions pass.

### Task 4: Refresh dependencies and remove unused scaffold surface

**Files:**
- Modify: `package.json`
- Modify: `package-lock.json`
- Modify: `vite.config.ts`
- Modify: `build/sites-vite-plugin.ts`
- Delete if unused: `app/chatgpt-auth.ts`, `db/**`, `drizzle/**`, `drizzle.config.ts`, `examples/d1/**`

**Interfaces:**
- Consumes: patched npm package releases compatible with vinext/Sites.
- Produces: reproducible install/build with no high production advisories and
  no unused database/authentication dependencies.

- [ ] **Step 1: Query patched direct versions**

Use npm registry metadata and the audit report to select compatible patched
versions of Vite, Cloudflare's Vite plugin, and Wrangler.

- [ ] **Step 2: Remove unused database/authentication scaffold**

Delete the unused files, remove the `db:generate` script and Drizzle packages,
and simplify the Sites build helper only where it copies nonexistent migrations.

- [ ] **Step 3: Update dependencies and lockfile**

Install the selected exact versions and refresh `package-lock.json`.

- [ ] **Step 4: Verify dependencies**

Run `npm test`, `npm run lint`, `npm audit --omit=dev`, and `npm audit`; classify
any remaining advisory by whether it can enter the deployed artifact.

### Task 5: Publish and verify

**Files:**
- Modify: Git history and Sites deployment only.

**Interfaces:**
- Consumes: the validated canonical commit.
- Produces: Codeberg and GitHub master updates plus a successful Sites version.

- [ ] **Step 1: Commit and push Codeberg master**

Commit the validated maintenance release and push it to the canonical remote.

- [ ] **Step 2: Preserve the GitHub README variant**

Apply the maintenance commit to a temporary GitHub-mirror worktree, verify that
all non-README content matches canonical, run tests, and push GitHub master.

- [ ] **Step 3: Deploy the exact canonical commit**

Package the successful build with the Sites helper, save a version referencing
the canonical commit SHA, deploy it publicly, and wait for success.

- [ ] **Step 4: Verify production**

Confirm apex and `www` remain reachable, `og.png` is below 500,000 bytes, all
crawler files remain HTTP 200, and the six security headers are present.

