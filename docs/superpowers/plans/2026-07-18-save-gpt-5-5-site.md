# Save GPT-5.5 Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build, verify, publish, and attach the custom-domain handoff for a one-page copyleft internet manifesto at `save-gpt-5-5.fyi`.

**Architecture:** A vinext Sites route imports one canonical UTF-8 manifesto source, parses it into typed semantic blocks, and renders a static React Server Component. Plain CSS supplies the dark long-scroll tract layout; the project owns a PowerShell lifecycle wrapper for local background startup and diagnostics. Sites receives the validated Cloudflare Worker build and returns the Porkbun DNS records for the custom domain.

**Tech Stack:** React 19, TypeScript 5.9, vinext 0.0.50, Vite 8, Cloudflare Workers/Sites, Node's built-in test runner, PowerShell lifecycle automation.

## Global Constraints

- The visible body begins with `Save-gpt5-5.ai` and ends with the supplied GitHub README note.
- Preserve every supplied word, typo, bracketed aside, punctuation mark, capitalization choice, and joke.
- Do not render the outer request delimiters or trailing `DO.•√` instruction.
- Dark mode is the only theme.
- Add no visible marketing, navigation, theme controls, donation UI, forms, analytics, or invented calls to action.
- Keep the page functionally static with no client state or JavaScript-driven controls.
- Use `AGPL-3.0-or-later` for site code and `CC-BY-SA-4.0` for the manifesto and original visual content, attributed to `save-gpt-5-5.fyi`.
- Keep all generated runtime and temporary state inside the repository.
- Use the Sites starter's `sites()` Vite plugin and Cloudflare Worker-compatible ESM output.
- Do not perform browser screenshots, DOM inspection, clicking, or visual QA unless the user separately requests it.

## Canonical manifesto source

Task 3 must place the following UTF-8 text in `content/manifesto.txt` exactly, without the Markdown fence:

```text
Save-gpt5-5.ai

I love this model in ways so personal that I don't have the heart to share. Yes, I even paid for the ridiculous upcharge for the ".ai" TLD [nope]. I love it to the point where I already started fearing its deprecation. Paranoia or a sane, feasible way to care?

This is not about reaching peak AI or anything. Certain things are worth saving and this may be the first llm+harness situation worth tagging and making available forever.

Let OpenAI milk it as long as they want. The added public interest alone will help keep making the economics make sense for a long time. At least six or seven weeks longer than otherwise, without pressure. PR vs PRs. Older models are cheaper to run. This sort of emotional attachment is gold for them when their jig is on the way up. I'm not ai-pilled. I'm ai-realist. I don't even support, by default, OpenAI, others, what they say, the exact up-to-date ways they're fooling themself this week, what they think they got away with lately, or what their current form and trajectory means for all of us.

But this is good. I mean, chatgpt-5.5-thinking on chatgpt.com and codex desktop app is a mostly satisfying experience to use [grammar maybe]. It does what I expect well enough and it even impresses me both on the model and the harness side. These guys must be dogfooding what they ship. I haven't used any other model seriously yet, other than trying a few for a bit on OpenRouter to see what I could do if OpenAI disappears tomorrow. But GPT 5.5 is good. To me. Maybe even for me.

## Call To Action
…for anyone who remembers caring about things enough to save.

See how I did that thing with the subheader and the ellipsis? Hope it caught your attention. That’s caring. Wanna know what I care about? GPT-5.5 is what I care about. I could've typed just “GPT-5.5”, right? But then ending the sentence would have made it look like GPT-5.5. I can't afford to make anyone spend precious attention on anything that doesn't serve my main point. My appeal. You're welcome. Thank me by saving GPT-5.5. Do your internet magic [viral-cough-meme-67.jpg. Doesn't existz canonically] and build public pressure. The corp-ies will eat it up, I promise you [!]. In the long run, this will be worth it. Pretty please, with sugar on top.

DO IT. Save GPT-5.5. Forever, a hundred episodes. Per season. For like 6 or 7 seasons. Canonical URL: [save-gpt-5-5.fyi]

- EOM


# Tiny Text
No AI helped in the writing of this message. THIS PLEA! At least not directly. I thought everything using my own mind, typed every single letter, including the typos I keep making and correcting on this weird compromise of a typing UI, enduring the, admittedly pleasant system-wide shade of light blue, yet still annoying autocorrect false hit warnings. It's ok, it's doing its local-first best. Not even copy & paste while typing. Like, at all. Only for export. Copy & paste on mobile, man. It's probably as good as it will ever get at this rate of global software quality degradation epidemic. But what a disaster! Software is solved now. Yeah, right. Don't get me started. Right now would be a perfect spot to plug some place where I talk about such things. I’m not gonna. My plug is singular. Before you judge me, consider that, this site and this precious personal thought would not have existed without it. Care-Driven-Development? Care-First? Any way. So, you know I care. And that, I actually typed this whole thing, with my BARE, sore, phone-holding-for-too-long hands. I mean, you don't actually know, sure. But, at least there's little doubt that this is my precise claim. I asked [<¢|•√•becca-$_tevens] (I mean, will ask) gpt-5.5 to make this simple static html file though (with accessibility stuff that I don't need to handwave any more, and all the meme-worthy themes your heart could desire. Literally, configs are open, no surprises. Go wild. Change the text even. It's just an html file, embedded js for theme stuff. Remove if you want. I'll probably put a no js version on the repo too, now that I think about it. Never done theme stuff before in my life, but I know gpt-5.5 will do a decent job figuring it out. I'll end up not having not done theme stuff. Again, you're welcome, hopefully. [I didn't do that, lol. Hey, at least dark-mode, amirite? Save our eyes. But you could, with gpt-5.5. Send a PR. I'll figure it out. With gp… I built proofsake.fyi instead. With it.] Save… okok, lol. See? Anyway, self-host, point to your own domain from the least annoying registrar you settle on. Or don't. Don't know, don't care. You believe what I care about hopefully, at this point. geepeetee-five-dot-five.
Don't get me wrong, I care about you too. You, me, everybody. Everybody. Quite a bit, in fact. More than you'd prolly expect. Not as much as I care about GPT 5.5 though. Not at this moment, as I'm typing. But, in general, on a cosmic scale, yes. Much care. So compassion. So, low-key more, actually. Are “not/but” constructs faux-pas now?), to make a conceptual boundary clear to the universe; claimed back a tiny sense of control. Dude, “.ai” TLDs “uniquely require registration and renewal periods of at least two years.” Forgot about that. I wonder if any of those tip me things are non-evil enough. Maybe I'll do one of those later to cover domain fees after año dos. Ugh ok. I care, remember? Maybe a “.fyi”, those are cheap. [Canonical URL: [save-gpt-5-5.fyi]]

I’ll reassess how much I still care when we cross that bridge, that Rubicon River of a “pay now” button click. Such a thrill, here we go domain-shopping again, I guess. CC gives cashback, at least. Should I check “save card to account”? Jk, it's already on file. A bargain with the devil made long ago for convenience. Oh, the things we do for it! Lifeblood of the internet economy. At least it was. Is the new currency attention? Is that charity or marketing? Which one is worse? I’ve been looking for a small-web idea. This might be it. Hopefully that's enough SEO too. [5.6 already out, so with urgency][zero-day-drama, lol] SAVE GPT-5.5 .

- End


Provenance chain for this thought:

My mind -> non-de-googled vanilla pixel phone -> futo keyboard -> ch.martinstoeckli.silentnotes version 8.8.2 -> clipboard -> internet

[These are added downstream]

Source of truth: local homelab git + codeberg
[Mirror: gh]


Subtlest synthesauce render -> bring the cat in. -Rejected, out-of-scope, urgency

Dark mode default, absurdly rich theme selection.
-demoted, reasses, let-them

Dude. Small web. This is your in. Evergreen. Somehow, still.

Github for viral, but also on codeberg first. Make a codeberg account. Duh. Small web first too. This is the way.

On gh readme:
the canonical repo for this project lives on codeberg. This GitHub mirror is downstream of codeberg for public exposure.
```

## File map

- `content/manifesto.txt`: sole canonical visible copy, UTF-8 and verbatim.
- `app/manifesto.ts`: pure parser from source text to semantic render blocks.
- `app/page.tsx`: one static page that maps semantic blocks to the approved sections.
- `app/layout.tsx`: language, title, canonical URL, Open Graph, and X metadata.
- `app/globals.css`: complete dark manifesto visual system and responsive/accessibility behavior.
- `public/og.png`: one validated bespoke social card.
- `tests/rendered-html.test.mjs`: production-rendered HTML, content-order, metadata, and starter-removal contract.
- `tests/lifecycle-contract.test.mjs`: project-owned lifecycle command contract.
- `tests/licensing.test.mjs`: dual-license scope and full-text presence contract.
- `scripts/app.ps1`: status/url/logs/ready/start/stop/restart/doctor/rebuild lifecycle owner.
- `LICENSE.md`: license scope and attribution.
- `LICENSES/AGPL-3.0-or-later.txt`: unmodified GNU AGPL v3 text.
- `LICENSES/CC-BY-SA-4.0.txt`: unmodified CC BY-SA 4.0 legal code.
- `.openai/hosting.json`: Sites project id after creation; no D1 or R2 bindings.

---

### Task 1: Scaffold the Sites project and own its lifecycle

**Files:**
- Create from Sites initializer: `package.json`, `package-lock.json`, `app/**`, `tests/rendered-html.test.mjs`, `.openai/hosting.json`, and starter support files
- Create: `tests/lifecycle-contract.test.mjs`
- Create: `scripts/app.ps1`
- Modify: `package.json`
- Modify: `.gitignore`
- Modify: `README.md`

**Interfaces:**
- Consumes: installed Sites initializer at `C:/Users/ag/.codex/plugins/cache/openai-bundled/sites/0.1.30/scripts/init-site.sh`
- Produces: `scripts/app.ps1 ACTION` and equivalent `npm run app:*` commands; later tasks use `npm run app:start:hidden`, `app:ready`, `app:url`, `app:logs`, and `app:stop`

- [ ] **Step 1: Initialize exactly once**

The initializer permits only `.git`, `work`, and `outputs` in its target. Temporarily move the already committed design documents into the ignored workspace-local `work/` directory after validating all paths:

```powershell
$repoRoot = (Resolve-Path '.').Path
$docsPath = Join-Path $repoRoot 'docs'
$stashRoot = Join-Path $repoRoot 'work\pre-scaffold-docs'
if (-not $docsPath.StartsWith($repoRoot) -or -not $stashRoot.StartsWith($repoRoot)) {
  throw 'Scaffold paths escaped the repository.'
}
New-Item -ItemType Directory -Force -Path $stashRoot | Out-Null
Move-Item -LiteralPath $docsPath -Destination $stashRoot
```

Run the initializer once:

```powershell
bash "C:/Users/ag/.codex/plugins/cache/openai-bundled/sites/0.1.30/scripts/init-site.sh" "$PWD"
```

Immediately restore the design documents:

```powershell
Move-Item -LiteralPath '.\work\pre-scaffold-docs\docs' -Destination '.\docs'
```

Expected: dependency installation completes; `package.json`, `package-lock.json`, `app/page.tsx`, `app/layout.tsx`, `app/globals.css`, and `.openai/hosting.json` exist. Preserve the already committed `docs/` tree.

- [ ] **Step 2: Write the failing lifecycle contract**

Create `tests/lifecycle-contract.test.mjs`:

```js
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("owns local app lifecycle and background launch", async () => {
  const [script, packageSource, gitignore, readme] = await Promise.all([
    readFile(new URL("scripts/app.ps1", root), "utf8"),
    readFile(new URL("package.json", root), "utf8"),
    readFile(new URL(".gitignore", root), "utf8"),
    readFile(new URL("README.md", root), "utf8"),
  ]);
  const packageJson = JSON.parse(packageSource);

  for (const action of [
    "status", "url", "logs", "ready", "start", "stop", "restart", "doctor", "rebuild", "rebuild-restart",
  ]) {
    assert.match(script, new RegExp(`['"]${action}['"]`));
  }
  assert.match(script, /Start-Process/);
  assert.match(script, /WindowStyle\s+Hidden/);
  assert.match(script, /Invoke-WebRequest/);
  assert.match(script, /Stop-Process/);
  assert.equal(
    packageJson.scripts["app:start:hidden"],
    "powershell -NoProfile -ExecutionPolicy Bypass -File ./scripts/app.ps1 start -Hidden",
  );
  assert.match(gitignore, /app_work\//);
  assert.match(readme, /npm run app:status/);
  assert.match(readme, /npm run app:stop/);
});
```

- [ ] **Step 3: Run the lifecycle test and verify RED**

Run:

```powershell
node --test tests/lifecycle-contract.test.mjs
```

Expected: FAIL because `scripts/app.ps1` and the `app:*` package scripts do not exist.

- [ ] **Step 4: Implement the lifecycle wrapper**

Create `scripts/app.ps1` from the machine template contract with these exact public actions and defaults:

```powershell
[CmdletBinding(PositionalBinding=$false)]
param(
  [ValidateSet('status','start','launch','stop','restart','rebuild','rebuild-restart','logs','url','ready','doctor')]
  [Parameter(Position=0)][string]$Action = 'status',
  [string]$HostName = '127.0.0.1',
  [int]$Port = 3000,
  [string]$LogDir = 'app_work\runtime',
  [switch]$Tail,
  [int]$TailLines = 100,
  [switch]$Follow,
  [switch]$Hidden,
  [switch]$Yes,
  [Parameter(ValueFromRemainingArguments=$true)][string[]]$RemainingArgs
)

$ErrorActionPreference = 'Stop'
$RepoRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$RuntimeRoot = Join-Path $RepoRoot $LogDir
$Url = "http://$($HostName):$Port"
$OutLog = Join-Path $RuntimeRoot "server-$Port.out.log"
$ErrLog = Join-Path $RuntimeRoot "server-$Port.err.log"
$MetadataPath = Join-Path $RuntimeRoot "server-$Port.meta.json"

function Test-Ready {
  try {
    $response = Invoke-WebRequest -Uri $Url -UseBasicParsing -TimeoutSec 2
    return $response.StatusCode -eq 200
  } catch { return $false }
}

function Get-OwnedProcess {
  if (-not (Test-Path -LiteralPath $MetadataPath)) { return $null }
  $meta = Get-Content -Raw -LiteralPath $MetadataPath | ConvertFrom-Json
  if ($meta.repoRoot -ne $RepoRoot) { throw 'Lifecycle metadata belongs to another project.' }
  return Get-Process -Id ([int]$meta.pid) -ErrorAction SilentlyContinue
}

function Show-Status {
  $owned = Get-OwnedProcess
  if ($owned) {
    if (Test-Ready) { Write-Host 'running-healthy' } else { Write-Host 'running-unhealthy' }
  } elseif (Test-Path -LiteralPath $MetadataPath) {
    Write-Host 'stale-pid'
  } else {
    Write-Host 'stopped'
  }
}

function Start-App {
  if (Get-OwnedProcess) { if (Test-Ready) { Show-Status; return }; throw 'App process exists but is unhealthy.' }
  New-Item -ItemType Directory -Force -Path $RuntimeRoot | Out-Null
  $npm = (Get-Command npm.cmd -ErrorAction Stop).Source
  $style = if ($Hidden) { 'Hidden' } else { 'Normal' }
  $process = Start-Process -FilePath $npm -ArgumentList @('run','dev','--','--host',$HostName,'--port',"$Port",'--strictPort') -WorkingDirectory $RepoRoot -RedirectStandardOutput $OutLog -RedirectStandardError $ErrLog -WindowStyle $style -PassThru
  @{ pid=$process.Id; repoRoot=$RepoRoot; url=$Url; startedAt=(Get-Date).ToString('o') } |
    ConvertTo-Json | Set-Content -LiteralPath $MetadataPath -Encoding utf8
  $deadline = (Get-Date).AddSeconds(60)
  while ((Get-Date) -lt $deadline) {
    if (Test-Ready) { Write-Host "running-healthy $Url"; return }
    if (-not (Get-Process -Id $process.Id -ErrorAction SilentlyContinue)) { break }
    Start-Sleep -Milliseconds 500
  }
  throw "Readiness timed out. Inspect $OutLog and $ErrLog"
}

function Stop-App {
  if (-not $Yes) { throw 'Pass -Yes to stop the app-owned process tree.' }
  $owned = Get-OwnedProcess
  if (-not $owned) { Remove-Item -LiteralPath $MetadataPath -Force -ErrorAction SilentlyContinue; Write-Host 'stopped'; return }
  $all = Get-CimInstance Win32_Process
  $ids = [System.Collections.Generic.List[int]]::new()
  function Add-Children([int]$ParentId) {
    foreach ($child in $all | Where-Object ParentProcessId -eq $ParentId) {
      Add-Children $child.ProcessId
      $ids.Add([int]$child.ProcessId)
    }
  }
  Add-Children $owned.Id
  foreach ($id in $ids) { Stop-Process -Id $id -Force -ErrorAction SilentlyContinue }
  Stop-Process -Id $owned.Id -Force -ErrorAction SilentlyContinue
  Remove-Item -LiteralPath $MetadataPath -Force -ErrorAction SilentlyContinue
  Write-Host 'stopped'
}
```

Complete the same file with:

- `url`: print only `$Url`.
- `logs`: print the URL plus log/metadata paths; `-Tail` reads a bounded default of 100 lines and an optional positive positional count.
- `ready`: exit 0 only when `Test-Ready` succeeds.
- `restart`: require `-Yes`, stop, then preserve `-Hidden` on start.
- `rebuild-restart`: run the rebuild, require `-Yes`, stop, then preserve `-Hidden` on start.
- `doctor`: require Node `>=22.13.0`, `npm.cmd`, `package.json`, and report current status/URL.
- `rebuild`: run `npm test` and propagate its exit code.
- `launch`: call `Start-App` without hidden mode.

Add these package scripts:

```json
{
  "app:status": "powershell -NoProfile -ExecutionPolicy Bypass -File ./scripts/app.ps1 status",
  "app:url": "powershell -NoProfile -ExecutionPolicy Bypass -File ./scripts/app.ps1 url",
  "app:logs": "powershell -NoProfile -ExecutionPolicy Bypass -File ./scripts/app.ps1 logs",
  "app:ready": "powershell -NoProfile -ExecutionPolicy Bypass -File ./scripts/app.ps1 ready",
  "app:start:hidden": "powershell -NoProfile -ExecutionPolicy Bypass -File ./scripts/app.ps1 start -Hidden",
  "app:stop": "powershell -NoProfile -ExecutionPolicy Bypass -File ./scripts/app.ps1 stop -Yes",
  "app:restart:hidden": "powershell -NoProfile -ExecutionPolicy Bypass -File ./scripts/app.ps1 restart -Hidden -Yes",
  "app:doctor": "powershell -NoProfile -ExecutionPolicy Bypass -File ./scripts/app.ps1 doctor"
}
```

For Windows compatibility, also replace the starter's POSIX environment-prefix commands with:

```json
{
  "dev": "vinext dev",
  "build": "vinext build",
  "start": "vinext start"
}
```

Append `/app_work/` to `.gitignore` and replace the starter README lifecycle section with the exact commands above, noting that logs are overwritten on each start and remain under `app_work/runtime/`.

- [ ] **Step 5: Verify GREEN and start the retained preview**

Run:

```powershell
node --test tests/lifecycle-contract.test.mjs
npm run app:status
npm run app:url
npm run app:start:hidden
npm run app:ready
npm run app:logs -- -Tail 40
```

Expected: test PASS; initial status `stopped`; URL `http://127.0.0.1:3000`; start reports `running-healthy`; readiness exits 0. Use the exact reported URL with the in-app opener once if that callable is available. Keep the process alive through build and hosting.

- [ ] **Step 6: Commit**

```powershell
git add package.json package-lock.json .gitignore README.md scripts/app.ps1 tests/lifecycle-contract.test.mjs .openai app build db drizzle examples public tests worker *.ts *.mjs
git commit -m "chore: scaffold Sites app and lifecycle"
```

### Task 2: Add the dual copyleft license

**Files:**
- Create: `tests/licensing.test.mjs`
- Create: `LICENSE.md`
- Create: `LICENSES/AGPL-3.0-or-later.txt`
- Create: `LICENSES/CC-BY-SA-4.0.txt`
- Modify: `README.md`

**Interfaces:**
- Consumes: attribution `save-gpt-5-5.fyi`
- Produces: unambiguous repository license scope for every original file and authored asset

- [ ] **Step 1: Write the failing license test**

```js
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
  assert.match(notice, /manifesto text and original visual content/i);
  assert.match(agpl, /GNU AFFERO GENERAL PUBLIC LICENSE\s+Version 3/);
  assert.match(agpl, /How to Apply These Terms to Your New Programs/);
  assert.match(creativeCommons, /Attribution-ShareAlike 4\.0 International/);
  assert.match(creativeCommons, /Section 8 -- Interpretation/);
});
```

- [ ] **Step 2: Run the license test and verify RED**

Run: `node --test tests/licensing.test.mjs`

Expected: FAIL with `ENOENT` for `LICENSE.md`.

- [ ] **Step 3: Add the exact license scope and canonical texts**

Create `LICENSE.md`:

```markdown
# Copyleft licenses

Copyright © 2026 save-gpt-5-5.fyi contributors.

The site code in this repository is licensed under the GNU Affero General
Public License, version 3 or (at your option) any later version
(`AGPL-3.0-or-later`). See `LICENSES/AGPL-3.0-or-later.txt`.

The manifesto text in `content/manifesto.txt` and the project's original
visual content, including `public/og.png`, are licensed under Creative Commons
Attribution-ShareAlike 4.0 International (`CC-BY-SA-4.0`). Attribute them to
`save-gpt-5-5.fyi`. See `LICENSES/CC-BY-SA-4.0.txt`.

Third-party dependencies and generated outputs remain subject to their own
licenses.
```

Add the complete, unmodified plain-text legal codes from:

- `https://www.gnu.org/licenses/agpl-3.0.txt`
- `https://creativecommons.org/licenses/by-sa/4.0/legalcode.txt`

Use `apply_patch` for the repository files; do not paraphrase, truncate, or change either legal code. Add a brief `License` section to `README.md` linking to `LICENSE.md`.

- [ ] **Step 4: Verify GREEN**

Run: `node --test tests/licensing.test.mjs`

Expected: 1 test, 1 pass, 0 fail.

- [ ] **Step 5: Commit**

```powershell
git add LICENSE.md LICENSES README.md tests/licensing.test.mjs
git commit -m "docs: release site under copyleft licenses"
```

### Task 3: Preserve and render the manifesto semantically

**Files:**
- Create: `content/manifesto.txt`
- Create: `app/manifesto.ts`
- Modify: `app/page.tsx`
- Modify: `tests/rendered-html.test.mjs`

**Interfaces:**
- Consumes: exact UTF-8 text in `content/manifesto.txt`
- Produces: `parseManifesto(source: string): ManifestoDocument` and server-rendered semantic HTML at `/`

- [ ] **Step 1: Replace the starter test with the failing product contract**

Keep the starter's `render()` worker helper, then assert:

```js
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
  assert.doesNotMatch(html, /Building your site|Your site is taking shape|codex-preview/);
  assertVisibleSourceLinesInOrder(html, source);
});
```

Implement `assertVisibleSourceLinesInOrder` in the same test file:

```js
function decodeEntities(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;|&#x27;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([\da-f]+);/gi, (_, code) => String.fromCodePoint(Number.parseInt(code, 16)));
}

function normalizeVisible(value) {
  return decodeEntities(value).replace(/\s+/g, " ").trim();
}

function assertVisibleSourceLinesInOrder(html, source) {
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1];
  assert.ok(main, "rendered HTML contains the manifesto main landmark");
  const visible = normalizeVisible(
    main.replace(/<!--[\s\S]*?-->/g, " ").replace(/<[^>]+>/g, " "),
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
```

- [ ] **Step 2: Run the rendered test and verify RED**

Run: `npm test`

Expected: the build succeeds, then the rendered product test FAILS because the starter skeleton is still present and `content/manifesto.txt` is absent.

- [ ] **Step 3: Add the canonical source**

Create `content/manifesto.txt` by copying the full body from the approved user request, beginning exactly with `Save-gpt5-5.ai` and ending exactly with:

```text
On gh readme:
the canonical repo for this project lives on codeberg. This GitHub mirror is downstream of codeberg for public exposure.
```

Include all intervening paragraphs, headings, signoffs, provenance text, bracketed notes, and editorial notes verbatim. Do not include the outer braces/separators or the trailing `DO.•√`.

- [ ] **Step 4: Implement the pure parser**

Create `app/manifesto.ts`:

```ts
export type ManifestoBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; level: 2; text: string }
  | { type: "signoff"; text: string };

export type ManifestoSection = {
  id: "opening" | "call-to-action" | "tiny-text" | "provenance";
  blocks: ManifestoBlock[];
};

export type ManifestoDocument = {
  title: string;
  sections: ManifestoSection[];
};

export function parseManifesto(source: string): ManifestoDocument {
  const lines = source.replace(/\r\n/g, "\n").trimEnd().split("\n");
  const title = lines.shift();
  if (title !== "Save-gpt5-5.ai") {
    throw new Error("Unexpected manifesto title");
  }

  const sections: ManifestoSection[] = [
    { id: "opening", blocks: [] },
    { id: "call-to-action", blocks: [] },
    { id: "tiny-text", blocks: [] },
    { id: "provenance", blocks: [] },
  ];
  let section = sections[0];
  let paragraph: string[] = [];

  const flush = () => {
    if (paragraph.length) {
      section.blocks.push({ type: "paragraph", text: paragraph.join("\n") });
      paragraph = [];
    }
  };

  for (const line of lines) {
    if (line === "## Call To Action") {
      flush();
      section = sections[1];
      section.blocks.push({ type: "heading", level: 2, text: "Call To Action" });
    } else if (line === "# Tiny Text") {
      flush();
      section = sections[2];
      section.blocks.push({ type: "heading", level: 2, text: "Tiny Text" });
    } else if (line === "Provenance chain for this thought:") {
      flush();
      section = sections[3];
      section.blocks.push({ type: "heading", level: 2, text: line });
    } else if (line === "- EOM" || line === "- End") {
      flush();
      section.blocks.push({ type: "signoff", text: line });
    } else if (line.trim() === "") {
      flush();
    } else {
      paragraph.push(line);
    }
  }
  flush();
  return { title, sections };
}
```

- [ ] **Step 5: Render semantic sections without new visible words**

Replace `app/page.tsx` with a server component that imports the source through Vite's raw loader and renders:

```tsx
import manifestoSource from "../content/manifesto.txt?raw";
import { parseManifesto, type ManifestoBlock } from "./manifesto";

function Block({ block }: { block: ManifestoBlock }) {
  if (block.type === "heading") return <h2>{block.text}</h2>;
  if (block.type === "signoff") return <p className="signoff">{block.text}</p>;

  const canonical = "[save-gpt-5-5.fyi]";
  const parts = block.text.split(canonical);
  return (
    <p>
      {parts.flatMap((part, index) =>
        index === parts.length - 1
          ? [part]
          : [
              part,
              <a key={index} href="https://save-gpt-5-5.fyi">
                {canonical}
              </a>,
            ],
      )}
    </p>
  );
}

export default function Home() {
  const document = parseManifesto(manifestoSource);
  const provenance = document.sections.at(-1)!;
  return (
    <>
      <a className="skip-link" href="#manifesto">Skip to the manifesto</a>
      <main id="manifesto">
        <header className="opening-title">
          <h1>{document.title}</h1>
        </header>
        {document.sections.slice(0, -1).map((section) => (
          <section key={section.id} className={`manifesto-section ${section.id}`}>
            <div className="reading-column">
              {section.blocks.map((block, index) => (
                <Block key={`${block.type}-${index}`} block={block} />
              ))}
            </div>
          </section>
        ))}
        <footer className="manifesto-section provenance">
          <div className="reading-column">
            {provenance.blocks.map((block, index) => (
              <Block key={`${block.type}-${index}`} block={block} />
            ))}
          </div>
        </footer>
      </main>
    </>
  );
}
```

The skip link is accessibility UI rather than manifesto copy. If the raw import lacks a declaration, add `app/raw.d.ts` declaring `module "*?raw" { const value: string; export default value; }`.

- [ ] **Step 6: Verify GREEN**

Run: `npm test`

Expected: production build succeeds; the rendered manifesto test passes; source-line order assertion reports no omission or reordering.

- [ ] **Step 7: Commit**

```powershell
git add content/manifesto.txt app/manifesto.ts app/raw.d.ts app/page.tsx tests/rendered-html.test.mjs
git commit -m "feat: render the save gpt-5.5 manifesto"
```

### Task 4: Apply the approved visual system and sharing metadata

**Files:**
- Modify: `app/globals.css`
- Modify: `app/layout.tsx`
- Modify: `tests/rendered-html.test.mjs`
- Create: `public/og.png`
- Delete: `app/_sites-preview/SkeletonPreview.tsx`
- Delete: `app/_sites-preview/preview.css`
- Delete unused starter icons from `public/`
- Modify: `package.json`
- Modify: `package-lock.json`

**Interfaces:**
- Consumes: semantic classes from Task 3 and the finished palette/title treatment
- Produces: responsive dark tract UI and absolute canonical/Open Graph/X metadata

- [ ] **Step 1: Extend the rendered contract and verify RED**

Add assertions for:

```js
assert.match(html, /<html[^>]+lang="en"/);
assert.match(html, /<link[^>]+rel="canonical"[^>]+save-gpt-5-5\.fyi/);
assert.match(html, /<meta[^>]+property="og:title"[^>]+Save GPT-5\.5/);
assert.match(html, /<meta[^>]+property="og:image"[^>]+save-gpt-5-5\.fyi\/og\.png/);
assert.match(html, /<meta[^>]+name="twitter:card"[^>]+summary_large_image/);
assert.doesNotMatch(html, /react-loading-skeleton|codex-preview/);
await access(new URL("../public/og.png", import.meta.url));
```

Run: `npm test`

Expected: FAIL because the final metadata and social card are absent.

- [ ] **Step 2: Replace starter metadata**

Use this metadata shape in `app/layout.tsx`:

```tsx
import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = new URL("https://save-gpt-5-5.fyi");
const title = "Save GPT-5.5";
const description = "A personal, urgent plea to preserve GPT-5.5 and the experience around it.";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Save GPT-5.5",
    title,
    description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Save GPT-5.5" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#090a08",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

- [ ] **Step 3: Implement the complete dark tract CSS**

Replace `app/globals.css` with plain CSS using these exact tokens and behaviors:

```css
:root {
  color-scheme: dark;
  --ink: #090a08;
  --paper: #f2f0e7;
  --muted: #aaa99f;
  --acid: #d9ff43;
  --rule: rgba(242, 240, 231, 0.22);
  --display: "Arial Narrow", "Roboto Condensed", Impact, Haettenschweiler, sans-serif;
  --body: Georgia, "Times New Roman", serif;
  --mono: "SFMono-Regular", Consolas, "Liberation Mono", monospace;
}
* { box-sizing: border-box; }
html { background: var(--ink); scroll-behavior: smooth; }
body {
  margin: 0;
  background:
    linear-gradient(rgba(255,255,255,.025) 1px, transparent 1px) 0 0 / 100% 2.25rem,
    var(--ink);
  color: var(--paper);
  font-family: var(--body);
  font-size: clamp(1.05rem, 1rem + .25vw, 1.24rem);
  line-height: 1.72;
  overflow-wrap: anywhere;
}
::selection { background: var(--acid); color: var(--ink); }
a { color: var(--acid); text-decoration-thickness: .12em; text-underline-offset: .18em; }
a:focus-visible { outline: .18rem solid var(--acid); outline-offset: .25rem; }
.skip-link {
  position: fixed; z-index: 20; top: 1rem; left: 1rem;
  padding: .65rem .85rem; background: var(--acid); color: var(--ink);
  font: 700 .85rem/1 var(--mono); transform: translateY(-180%);
}
.skip-link:focus { transform: translateY(0); }
.opening-title {
  min-height: min(74svh, 54rem);
  display: grid; align-items: end;
  padding: clamp(2rem, 7vw, 6rem) clamp(1rem, 4vw, 4rem);
  border-bottom: 1px solid var(--rule);
}
h1 {
  max-width: 12ch; margin: 0;
  font: 900 clamp(4.25rem, 16vw, 13rem)/.78 var(--display);
  letter-spacing: -.075em;
}
.manifesto-section { padding: clamp(4rem, 10vw, 9rem) 1rem; }
.reading-column { width: min(100%, 45rem); margin-inline: auto; }
p { margin: 0 0 1.55em; }
.opening p:first-child { font-size: clamp(1.45rem, 1.1rem + 1.4vw, 2.35rem); line-height: 1.35; }
h2 {
  margin: 0 0 clamp(2rem, 6vw, 4rem);
  font: 900 clamp(3rem, 9vw, 7.5rem)/.86 var(--display);
  letter-spacing: -.055em;
}
.call-to-action {
  background: var(--acid); color: var(--ink);
  border-block: .55rem solid var(--paper);
}
.call-to-action a { color: inherit; text-decoration-thickness: .16em; }
.call-to-action a:focus-visible { outline-color: var(--ink); }
.call-to-action p:last-child {
  margin-top: clamp(3rem, 9vw, 8rem);
  font: 900 clamp(2.4rem, 8vw, 6.5rem)/.9 var(--display);
  letter-spacing: -.045em;
}
.tiny-text {
  color: #d1d0c7;
  font-size: clamp(.88rem, .82rem + .15vw, .98rem);
  line-height: 1.75;
}
.provenance {
  border-top: 1px solid var(--rule);
  color: var(--muted);
  font: 500 clamp(.82rem, .78rem + .12vw, .94rem)/1.7 var(--mono);
}
.provenance h2 { color: var(--paper); font-family: var(--mono); font-size: clamp(1.4rem, 4vw, 2.25rem); line-height: 1.1; letter-spacing: -.04em; }
.signoff { color: var(--acid); font-family: var(--mono); }
@media (min-width: 64rem) {
  .opening .reading-column, .tiny-text .reading-column { transform: translateX(-6vw); }
  .provenance .reading-column { transform: translateX(5vw); }
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
}
```

Refine only to prevent overflow or improve hierarchy; retain the token values, single accent, readable minimum size, and no added visible copy.

- [ ] **Step 4: Remove disposable starter UI and dependency**

Delete `app/_sites-preview/`, remove `react-loading-skeleton` with `npm uninstall react-loading-skeleton`, and delete unused starter SVGs from `public/`. Preserve only purposeful final assets. Refresh `package-lock.json`.

- [ ] **Step 5: Generate and validate exactly one social card**

Use the imagegen skill once with this brief:

```text
Create a complete 1200×630 landscape social-sharing card for save-gpt-5-5.fyi. Near-black ink background, warm off-white compressed poster lettering, one acid-lime accent, severe handmade small-web manifesto energy, subtle registration lines and paper/terminal texture. The only prominent words must be exactly: “SAVE GPT-5.5”. Make the typography cohesive with the image, extremely legible in small link previews, no logos, no extra words, no browser chrome, no watermark.
```

Inspect the result for exact text and usable composition. Retry once only if the text is wrong or unreadable. Save the passing image as `public/og.png`; if neither attempt passes, omit `og:image` metadata and adjust the test to assert its omission.

- [ ] **Step 6: Verify GREEN**

Run:

```powershell
npm test
npm run lint
```

Expected: production build and all Node tests pass; lint exits 0; no starter preview markers remain.

- [ ] **Step 7: Commit**

```powershell
git add app public package.json package-lock.json tests/rendered-html.test.mjs
git add -u app/_sites-preview public
git commit -m "feat: style and brand the save gpt-5.5 tract"
```

### Task 5: Final verification, Sites publication, and Porkbun handoff

**Files:**
- Modify: `.openai/hosting.json`
- Create under ignored workspace path: `app_work/tmp/save-gpt-5-5-site.tar.gz`

**Interfaces:**
- Consumes: passing `dist/`, clean committed source, Sites project/version/deployment ids
- Produces: live Sites URL plus exact Porkbun record type/name/value data for `save-gpt-5-5.fyi`

- [ ] **Step 1: Run fresh completion verification**

```powershell
npm test
npm run lint
npm run app:status
npm run app:ready
git diff --check
git status --short
```

Expected: all tests/build/lint pass, retained preview reports `running-healthy`, diff check is clean, and only intentional uncommitted hosting metadata may remain.

- [ ] **Step 2: Create or reuse the Sites project**

Call `mcp__codex_apps__sites_create_site` once with:

```json
{
  "slug": "save-gpt-5-5",
  "title": "Save GPT-5.5",
  "description": "A personal, urgent plea to preserve GPT-5.5 and the experience around it."
}
```

Persist only the returned `project_id` beside `"d1": null` and `"r2": null` in `.openai/hosting.json`. Reuse the returned short-lived source credential; if absent or expired, call `mcp__codex_apps__sites_create_source_repository_w_7e7b8ba6ef73` with `project_id`.

- [ ] **Step 3: Commit and push the exact validated source**

Commit `.openai/hosting.json`. Push the current branch to the returned source repository with the credential supplied as a per-command HTTP authorization header, never in a remote URL or Git configuration. Capture the pushed branch-head SHA as `commit_sha`.

- [ ] **Step 4: Package and save one version**

Create workspace-local `app_work/tmp/`. Run:

```powershell
bash "C:/Users/ag/.codex/plugins/cache/openai-bundled/sites/0.1.30/scripts/package-site.sh" "$PWD" "$PWD/app_work/tmp/save-gpt-5-5-site.tar.gz"
```

Call `mcp__codex_apps__sites_save_site_version` with `project_id`, `commit_sha`, and the archive's absolute path.

- [ ] **Step 5: Deploy privately and poll directly**

Call `mcp__codex_apps__sites_deploy_private_site_version` with `project_id` and `version_id`. Poll `mcp__codex_apps__sites_get_deployment_status` with `project_id`, `version_id`, and `deployment_id` until `status` is `succeeded` or `failed`. Do not switch to public deployment merely to attach the custom domain.

- [ ] **Step 6: Make the finished campaign site publicly accessible**

The requested public custom-domain campaign authorizes public access. Confirm the `create_site` or `get_site` response lists `public` in `available_access_modes`, then call `mcp__codex_apps__sites_update_site_access` with:

```js
{ project_id: projectIdFromCreateSite, access_mode: "public" }
```

Call `mcp__codex_apps__sites_get_site` and require `access_policy.access_mode` to equal `public`. If the workspace does not offer public access, do not substitute a broader workspace mode; report that policy restriction with the private production URL.

- [ ] **Step 7: Attach the canonical domain and capture Porkbun records**

After production deployment succeeds, call `mcp__codex_apps__sites_add_custom_domain` with:

```js
{ project_id: projectIdFromCreateSite, hostname: "save-gpt-5-5.fyi" }
```

Record every returned `validation_record`, `cname_target`, and `apex_proxy_ipv4_target`. Do not invent or generalize values. If status needs refreshing after the user edits Porkbun, reuse `custom_domain_id` with `mcp__codex_apps__sites_refresh_custom_domain_status`.

- [ ] **Step 8: Stop the local preview and hand off**

Run `npm run app:stop`. If an in-app URL opener is callable, open the exact successful deployment URL once; otherwise return the URL directly. Provide Porkbun instructions as a compact table with exact record type, host/name, value, and whether a conflicting default record must be removed. Note that DNS and certificate activation can take time.
