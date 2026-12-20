# MoneyVerse

## About

MoneyVerse is a gamified personal-finance companion: track a budget, run an
investing simulator, set savings goals, and learn as you go — earning XP and
badges along the way.

## Your data

Everything lives **on your device** in `localStorage` — nothing is uploaded.
From **Profile → Settings** you can:

- **Transactions CSV** — export your ledger (also available from the Budget view's "Recent History").
- **Full Backup (JSON)** — download every MoneyVerse data set in one versioned file.
- **Restore from Backup** — load a backup JSON back in (validated before it overwrites).

Because data is per-browser, exporting a backup is the way to move your data to
another device or keep it safe before clearing site data.

## Run locally

Requires Node.js 20+.

```bash
npm install
echo "GEMINI_API_KEY=your-key" > .env.local   # optional; AI features show offline tips without it
npm run dev
```

## Test and build

```bash
npm test         # vitest: storage recovery, export/backup round-trips
npm run build    # static site in dist/ (deploy to Vercel, Netlify or GitHub Pages)
```

CI runs both on every push and pull request.

## Before a public deploy

Vite inlines `GEMINI_API_KEY` into the client bundle at build time, so anyone can read it from the deployed JavaScript. Leave the key unset for a public build, or move the Gemini calls behind a small server endpoint.
