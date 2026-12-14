# Milan

Mix-and-match wardrobe app: see a new item styled with your own clothes, and get an honest Buy or Skip verdict before you spend.

Phase 1 is front end only, built page by page with sample data. Western and everyday wear only.

## Run it on your computer

One-time setup:

1. Install **Node.js** (current LTS) from https://nodejs.org and **Git** from https://git-scm.com.
2. Clone this repository and open a terminal in its folder.
3. Run `npm install`.

Each time:

1. `git pull` to get the latest page.
2. `npm run dev`, then open http://localhost:5173 in Chrome.
3. Phone view: right-click, Inspect, click the phone icon, pick a phone (for example Pixel 7).
4. Optional, on your real phone (same Wi-Fi): `npm run dev -- --host` and open the Network address it prints.

## Checks

- `npm test` runs unit and accessibility tests.
- `npm run typecheck` runs strict TypeScript.
- `npm run lint` runs the linter.

## Structure

```
src/
  app/              App shell, routes, bottom navigation, error page
  design-system/    Tokens live in index.css; shared components (Button, Card, Tag, Skeleton, VerdictBadge, states)
  features/<name>/  One folder per feature, each with its own pages
  lib/              Shared utilities (structured logger, classNames)
  test/             Test setup and helpers
```

## Build progress

| Page | Status |
| --- | --- |
| 0. App shell and design direction | Ready for review |
| 1. Paste a link | Not started |
