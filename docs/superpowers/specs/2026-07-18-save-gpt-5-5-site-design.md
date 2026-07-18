# Save GPT-5.5 Site Design

## Summary

Build a single-page, dark-first internet manifesto for `save-gpt-5-5.fyi` using ChatGPT Sites. The page should feel handmade, urgent, personal, and slightly unruly while remaining comfortable to read as a long-form document.

## Goals

- Preserve the supplied writing verbatim, including typos, bracketed asides, punctuation, capitalization, and jokes.
- Make the plea feel like a small-web artifact rather than a conventional campaign landing page.
- Keep the long text readable on phones and large screens.
- Publish through Sites and prepare an exact Porkbun DNS handoff for `save-gpt-5-5.fyi`.
- Provide accessible semantics, contrast, keyboard behavior, and reduced-motion behavior without turning accessibility into visible product copy.
- Release both the implementation and the authored material under appropriate copyleft licenses.

## Non-goals

- No theme picker or alternate light theme.
- No forms, analytics, accounts, database, comments, donations, or server-side state.
- No added marketing copy, navigation labels, counters, testimonials, or invented calls to action.
- No silent grammar or spelling corrections.
- No dependency on decorative photography or illustration.

## Content boundaries and fidelity

The visible body begins with `Save-gpt5-5.ai` and ends with the supplied GitHub README note. The outer `---` and `{ ... }` request delimiters and the trailing `DO.•√` instruction are not page content. Everything inside those delimiters remains visible and in the supplied order, including the editorial-looking notes near the end.

Line breaks may be adjusted into semantic paragraphs and headings, but words and punctuation must not change. The supplied `## Call To Action` and `# Tiny Text` markers become real headings without displaying the Markdown marker characters. The bracketed canonical URL becomes a live link to `https://save-gpt-5-5.fyi` while retaining its visible wording.

## Visual direction

The selected direction is a **long-scroll web tract** within a raw **internet manifesto** aesthetic.

- Near-black ink background with warm off-white body text.
- One acidic highlight color for links, rules, selections, and small annotations.
- Oversized, compressed display typography for the opening title and selected existing phrases.
- A quieter readable face for the long-form body and a monospace treatment for provenance and production notes.
- Strong rules, offset annotations, occasional full-width breakouts, and intentionally imperfect alignment create handmade-web energy.
- No decorative image is required in the page body. Typography and layout carry the visual identity.

## Page structure

1. **Opening:** an oversized `Save-gpt5-5.ai` title and the opening paragraphs establish the premise immediately.
2. **Main tract:** a narrow reading column carries the manifesto. Selected phrases may break out at poster scale, but only by repeating or reformatting supplied text.
3. **Call To Action:** a high-contrast full-width crescendo centered on the existing `DO IT. Save GPT-5.5.` language and canonical URL.
4. **Tiny Text:** the complete section remains visible at a smaller but accessible size with generous line height.
5. **Provenance and downstream notes:** the provenance chain, source-of-truth note, rejected/demoted ideas, small-web remarks, and repository note close the page like a terminal record.

There is no conventional header navigation, menu, footer marketing, or floating control. A visually hidden skip link may be added for keyboard users.

## Responsive behavior

- Mobile is the primary reading surface.
- The body uses a single column with a comfortable line length and fluid type sizing.
- Full-width breakout sections remain inside the viewport and never introduce horizontal scrolling.
- Wide screens retain the narrow reading measure while allowing selected annotations or rules to extend into the surrounding space.
- Touch targets and the canonical link meet comfortable mobile sizing.

## Interaction and motion

The page is functionally static. It requires no application state and no JavaScript-driven controls. Links, text selection, and keyboard focus receive clear visual treatment. Any ambient CSS motion must be subtle, nonessential, and disabled under `prefers-reduced-motion`; omitting motion entirely is acceptable and preferred over distracting movement.

## Accessibility

- Use semantic landmarks, one primary heading, correctly nested section headings, paragraphs, lists where the source uses lists, and a footer/provenance region.
- Maintain strong foreground/background contrast.
- Provide visible keyboard focus and a skip link.
- Keep “Tiny Text” at a readable minimum size with adequate line height despite its intentionally diminished visual role.
- Preserve natural zoom and reflow at narrow widths.
- Avoid communicating meaning through color alone.

## Technical architecture

- One Sites route at `/` using the provided Sites starter architecture.
- One page component plus focused global styling; split content into data or small presentational components only if that improves fidelity and reviewability.
- No persistence, API routes, external connectors, or runtime secrets.
- Cloudflare Worker-compatible Sites output.
- Dark color scheme declared to the browser so built-in controls and selection behavior match.

## Metadata and sharing

- Canonical URL: `https://save-gpt-5-5.fyi`.
- Site title and description should accurately summarize the plea without adding visible page copy.
- Create one bespoke landscape social card that uses the finished page’s palette, title treatment, and `Save GPT-5.5` message.
- Validate the social card text before shipping it; omit the image if a usable card cannot be produced within the allowed retry.

## Copyleft licensing

Use a dual-license arrangement attributed to `save-gpt-5-5.fyi`:

- License the site code under **GNU Affero General Public License v3.0 or later** (`AGPL-3.0-or-later`).
- License the manifesto text and original visual content under **Creative Commons Attribution-ShareAlike 4.0 International** (`CC-BY-SA-4.0`).

Place the scope notice in top-level `LICENSE.md`. Store the complete texts at `LICENSES/AGPL-3.0-or-later.txt` and `LICENSES/CC-BY-SA-4.0.txt`. The notice must clearly identify which files and materials each license covers. Do not add a license notice to the visible manifesto, because the supplied page copy is closed to additions. Machine-readable or repository metadata may identify the licenses when useful.

## Verification

- Run a production build and require a successful exit.
- Check the rendered source/content representation against the supplied text in order, with no unapproved corrections or omissions.
- Confirm canonical, Open Graph, and social metadata use the custom domain.
- Confirm no starter loading UI, starter metadata, unused theme selector, or unrelated visible copy remains.
- Confirm the repository contains both full license texts and an unambiguous scope notice using the approved SPDX identifiers.
- Browser screenshot or interaction testing is outside scope unless separately requested.

## Publishing and domain handoff

Publish the validated build through Sites. Retain the generated Sites URL as a working fallback. Configure or initiate the custom-domain attachment for `save-gpt-5-5.fyi` when the hosting surface permits it, then provide the exact DNS record type, host/name, and value the user should enter in Porkbun. Explain that DNS and certificate activation may take time and distinguish any records that must replace conflicting Porkbun defaults.

## Acceptance criteria

- The complete supplied body is present in order and unchanged apart from semantic formatting.
- The result reads as a dark, raw, handmade internet manifesto.
- The opening, call to action, tiny text, and provenance each have a clear visual role.
- The page is usable on mobile and desktop without horizontal overflow.
- Accessibility requirements above are implemented.
- Site code is available under `AGPL-3.0-or-later`; manifesto text and original visual content are available under `CC-BY-SA-4.0`, attributed to `save-gpt-5-5.fyi`.
- The production build succeeds.
- A Sites deployment URL is returned.
- The user receives actionable Porkbun DNS instructions for `save-gpt-5-5.fyi`.
