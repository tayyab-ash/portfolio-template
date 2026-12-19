# Ask Worker

A Cloudflare Worker that answers visitors' questions about you in the site's AI Assistant terminal.
It sends the question to Gemini together with the site's own data (`src/data/*`), so the
answers always match the website. The Gemini key stays in the Worker, never in the browser.

```
browser ──POST /ask──▶ Worker (holds the key, checks origin and rate limit) ──▶ Gemini
        ◀── streamed plain text ──┘
```

## Deploy (once)

1. Get a free Gemini API key at <https://aistudio.google.com/apikey>.
2. In this folder, sign in to Cloudflare and deploy:

   ```bash
   cd worker
   npx wrangler login
   npx wrangler secret put GEMINI_API_KEY
   npm run deploy
   ```

   The deploy prints a URL like `https://portfolio-ask.<your-subdomain>.workers.dev`.

3. In Vercel, open the project's **Settings → Environment Variables**, add
   `VITE_ASK_URL` = `https://portfolio-ask.<your-subdomain>.workers.dev/ask`, and redeploy the site.

Until `VITE_ASK_URL` is set, the terminal plays its demo without an input, so nothing breaks.

## Settings

All in `wrangler.jsonc`. Change them, then run `npm run deploy` again.

- `GEMINI_MODEL`: any model ID from Google's model list (default `gemini-3.5-flash-lite`).
- `ALLOWED_ORIGINS`: the sites allowed to call the Worker. Add a Vercel preview domain here if you want it to work on previews.
- `ratelimits`: 8 questions per visitor per minute. If a deploy rejects this block on your plan, delete it; the Worker skips the check when it is missing.

What the bot knows and how it behaves (rules, tone, length) lives in `src/context.ts`.

## Run locally

```bash
cd worker
npm run dev:mock   # canned answers, no key needed
# or, with a real key in worker/.dev.vars (copy .dev.vars.example):
npm run dev
```

Then put `VITE_ASK_URL=http://localhost:8787/ask` in the site's `.env.local` and run the site as usual.

## When the free quota runs out

Gemini's free tier has a daily limit. When it is used up, the Worker returns `quota_exhausted` and the
terminal tells visitors to email instead. It recovers by itself when Google resets the quota.
