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

## Spec

The page flows follow [docs/page-flow-prd.md](docs/page-flow-prd.md). Where it differs from the earlier project plan, the PRD wins.

## Structure

```
src/
  app/              Frame, routes (PRD route map), bottom bar, error page
  design-system/    Tokens live in index.css; shared components (Button, IconButton, AppHeader, MilanLogo, Card, Tag, Skeleton, states)
  features/<name>/  One folder per feature: auth, welcome, avatar, home, try-it, wardrobe, saved, profile, design-kit
  lib/              Shared utilities (structured logger, classNames)
  test/             Test setup and helpers
```

## Build progress

| Page | Status |
| --- | --- |
| 0. App shell, route map and design direction | Approved |
| 1. Welcome and Sign up | Approved |
| 2. Avatar creation | Ready for review |
| 3. Home | Not started |
