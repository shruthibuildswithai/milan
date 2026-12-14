# Milan

Mix-and-match wardrobe app: see a new item styled with your own clothes, and get an honest Buy or Skip verdict before you spend.

Phase 1 is front end first, built page by page with sample data. Western and everyday wear only.
The one exception is realistic AI avatars, made by Google's image model (Nano Banana) through a small local server in `server/`.

## Run it on your computer

One-time setup:

1. Install **Node.js** (current LTS) from https://nodejs.org and **Git** from https://git-scm.com.
2. Clone this repository and open a terminal in its folder.
3. Run `npm install`.

Each time:

1. `git pull` to get the latest page, then `npm install` if it says packages changed.
2. `npm run dev`, then open http://localhost:5173 in Chrome. This starts the app and Milan's small local server together.
3. Phone view: right-click, Inspect, click the phone icon, pick a phone (for example Pixel 7).
4. Optional, on your real phone (same Wi-Fi): `npm run dev:phone` and open the Network address it prints.

## Turn on AI avatars (Google)

AI avatars cost about US$0.034 (about ₹3) per avatar, billed by Google. Without a key, Milan still works and offers to carry on without the AI picture.

1. Go to https://aistudio.google.com/apikey, sign in, and click **Create API key**.
2. Turn on billing for that key's Google Cloud project (Google's image model has no free tier). AI Studio shows a **Set up billing** link next to the key.
3. In the Milan folder, copy `.env.example` to a new file named `.env` (Mac or Linux: `cp .env.example .env`; Windows: `copy .env.example .env`).
4. Open `.env` and paste your key after `GEMINI_API_KEY=`. Save.
5. Stop Milan (Ctrl+C) and run `npm run dev` again. The terminal should no longer say "AI avatars are off".

Keep the key private: never paste it in chat, email or code. `.env` is ignored by Git, so it is never uploaded.
Your key stays in the local server; the app in the browser never sees it. Images made by Google include an invisible SynthID watermark.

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
shared/             Types shared by the app and the server (avatar request and response)
server/             Local server: holds the Google key, checks every request, calls Google's image model
```

## Build progress

| Page | Status |
| --- | --- |
| 0. App shell, route map and design direction | Approved |
| 1. Welcome and Sign up | Approved |
| 2. Avatar creation | Ready for review |
| 3. Home | Not started |
