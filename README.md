# Save GPT-5.5

Source for the one-page internet manifesto at `save-gpt-5-5.fyi`, built with
OpenAI Sites on vinext.

**the canonical repo for this project lives on codeberg. This GitHub mirror is downstream of codeberg for public exposure.**

## Requirements

- Node.js `>=22.13.0`
- Windows PowerShell 5.1 or newer for the project lifecycle wrapper

Install dependencies with `npm install`.

## Project-owned lifecycle

Use these commands instead of launching an ad hoc development server:

```powershell
npm run app:status
npm run app:url
npm run app:logs
npm run app:logs -- -Tail 100
npm run app:ready
npm run app:start:hidden
npm run app:doctor
npm run app:stop
npm run app:restart:hidden
```

The hidden start command binds to `127.0.0.1:3000`, waits for readiness, and
returns control to the caller. Runtime metadata and logs live under
`app_work/runtime/`; server output logs are overwritten on each fresh start.
The stop and restart commands terminate only the process tree recorded for
this repository.

## Verification

```powershell
npm test
npm run lint
```

The production build is emitted under `dist/` for Sites packaging.

## License

The original code, manifesto, and visual assets are available under the dual
copyleft terms described in [LICENSE.md](LICENSE.md).
