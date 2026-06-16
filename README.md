# EXCELERATE_WEB_APP

Minimal web app for fetching and displaying public APIs (demo).

## Requirements
- Node.js (for dev tools)
- Python 3 (for a quick static server)

## Setup
Install node dependencies:

```bash
npm ci
npm run e2e:install
```

## Run locally
Start a simple static server:

```bash
npm run start
# or
python -m http.server 8000
```

Open http://127.0.0.1:8000 in your browser and use the search box.

## Tests
- `test-harness` uses `jsdom` to run a deterministic DOM test:

```bash
npm run test-harness
```

- Playwright E2E (mocked network in `tests/e2e.spec.js`):

```bash
npm run e2e
```

CI will run Playwright on push/PR via the included workflow.

## Notes
- `test-harness.js` is a lightweight unit-style harness using `jsdom`.
- `tests/e2e.spec.js` runs Playwright against the local server and intercepts the external API to keep tests deterministic.

