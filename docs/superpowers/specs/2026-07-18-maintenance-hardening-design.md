# Maintenance hardening design

## Goal

Prepare `save-gpt-5-5.fyi` for broader attention by resolving actionable
dependency advisories, reducing the 1200x630 social preview below 500 KB, and
adding conservative production security headers without changing the visible
manifesto, its links, or the current `www` behavior.

## Decisions

- Preserve the current page design, manifesto text, self-links, canonical host,
  and `www` alias behavior exactly.
- Update direct build dependencies only to compatible patched releases, refresh
  the lockfile, and remove unused database/authentication starter scaffolding
  when it is the sole reason a dependency remains.
- Keep `public/og.png` as a PNG at exactly 1200x630. Optimize its encoding and
  palette without regenerating or redesigning the artwork. The committed file
  must be smaller than 500,000 bytes.
- Apply headers at the Worker response boundary so document and asset responses
  receive the same baseline. Use HSTS, MIME sniffing protection, a strict
  referrer policy, denied framing, a restrictive permissions policy, and a CSP
  compatible with the framework's current inline bootstrap behavior.
- Do not add redirects, sharing controls, repository links to the visible page,
  analytics, or new runtime services.

## Header contract

Every successful Worker response will include:

- `Strict-Transport-Security: max-age=63072000; includeSubDomains`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `X-Frame-Options: DENY`
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()`
- `Content-Security-Policy` restricting resources to the same origin, denying
  plugins, forms, and framing, permitting data images/fonts, and permitting the
  framework's required inline scripts and styles.

## Testing

- A server-render regression test will assert the full header contract.
- An indexing/asset test will assert that `public/og.png` remains PNG,
  1200x630, and below 500,000 bytes.
- The existing content-order, metadata, licensing, indexing, lifecycle, and
  `llms.txt` tests must remain green.
- Final validation includes build, lint, production dependency audit, full
  audit classification, mobile/desktop image inspection, and live endpoint
  checks after deployment.

## Repository and deployment

The canonical commit lands directly on Codeberg `master`. The same source
change is applied to GitHub `master` while preserving its intentional README
variant. The exact validated canonical commit is then deployed through Sites.

