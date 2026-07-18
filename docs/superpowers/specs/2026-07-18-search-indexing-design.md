# Search Indexing Design

## Goal

Make the single-page site at `https://save-gpt-5-5.fyi/` immediately discoverable to standards-compliant crawlers and notify IndexNow participants after deployment.

## Selected approach

Ship three static public files:

- `public/robots.txt` explicitly allows all crawlers and advertises the sitemap.
- `public/sitemap.xml` lists the sole canonical homepage URL.
- `public/5b258178043a4b919a41e0eb3ac4e9a5.txt` proves control of the hostname for IndexNow.

Static files are the most reliable fit for this one-page Vinext/Sites project: they require no runtime code, preserve the existing page, and are copied verbatim into the production artifact.

## Alternatives considered

1. Next metadata routes such as `app/robots.ts` and `app/sitemap.ts`. These are useful for dynamic sites but add unnecessary runtime behavior and Vinext compatibility surface here.
2. Search-console submission without site files. That can request a crawl, but leaves no durable sitemap discovery path and cannot notify IndexNow participants.

## Search-engine notification

After the verified build is deployed, submit `https://save-gpt-5-5.fyi/` once to the IndexNow global endpoint using the published verification key. A successful `200` or first-use `202` response is acceptable receipt evidence; it does not guarantee inclusion.

Google Search Console and Bing Webmaster Tools remain account-bound manual steps. The owner will verify the domain, request indexing for the homepage, and submit the sitemap.

## Testing and acceptance

- An automated test must fail before the three files exist.
- `robots.txt` must allow `/` and reference the absolute sitemap URL.
- The sitemap must be well-formed XML containing only the canonical homepage URL.
- The IndexNow filename and file body must exactly equal the generated key.
- The full test suite, production build, and lint must pass.
- After deployment, all three public files must return `200` with their expected content.
- The IndexNow request must receive `200` or `202`.

## Scope boundaries

Do not change the manifesto, visual design, canonical URL, tracking, analytics, or page structure. Do not add speculative structured data.
