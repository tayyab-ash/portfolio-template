# Portfolio template

A fast, engineering-flavoured portfolio for developers, in dark and light, with an optional **AI Assistant** that answers visitors' questions about you from your own data.

![Share card](public/og.png)

React 19 · TypeScript · Vite · Tailwind CSS 4 · React Router · Motion · Lucide. Optional Cloudflare Worker + Gemini for the assistant, and Formspree (or any form endpoint) for the contact form.

> The site ships with sample content for a fictional person, **Alex Morgan**. Replace it with your own before publishing (see [Make it yours](#make-it-yours)).

## Features

- **Data-driven:** everything personal lives in `src/data/`. Components never hard-code content.
- **Pages:** Home, Work (an index of projects and roles), a page per project, Stack (tools by proficiency), Contact, and a 404.
- **Project pages:** each project has its own page at `/work/<slug>` with the write-up, step-by-step flows drawn from plain text, and an image gallery.
- **Dark and light themes:** one button switches them, and the new theme appears box by box along the background grid. The choice is remembered, with no flash on load.
- **AI Assistant:** a frosted terminal in the hero (a floating button on phones). Visitors ask questions and get streamed answers generated only from your data. Your API key stays on the server.
- **Contact form:** validation with React Hook Form and Zod. Sends to Formspree or any JSON endpoint, or falls back to the visitor's email app.
- **Motion with restraint:** page fades, staggered reveals, light parallax, all turned off for `prefers-reduced-motion`.
- **SEO basics:** per-page titles, descriptions and canonical URLs. `index.html` meta tags, `robots.txt` and `sitemap.xml` are generated from your data.
- **Accessible:** keyboard navigation, skip link, focus styles, labelled controls, live regions for the assistant.

## Quick start

```bash
npm install
npm run dev       # http://localhost:5173
```

```bash
npm run build     # type-check + production build into dist/
npm run preview   # serve dist/ locally
npm run lint
npm run format    # Prettier
```

The site works fully without any setup. The assistant and contact form are optional extras.

## Make it yours

All content is in `src/data/`:

| File                            | What it controls                                                                                        |
| ------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `src/data/profile.ts`           | Name, pronouns, role, location, time zone, availability, hero, site URL, title and descriptions         |
| `src/data/pages.ts`             | Page and section copy: headings, intros, page descriptions                                              |
| `src/data/projects.ts`          | Projects and roles shown on Work and the home page                                                      |
| `src/data/stack.ts`             | Tools, proficiency levels (primary, working, familiar) and engineering principles                       |
| `src/data/socials.ts`           | Email, blog, GitHub, LinkedIn                                                                           |
| `src/data/assistant.ts`         | Wording of the AI Assistant terminal: title bar, intro, placeholder, help text, suggested questions     |
| `src/data/assistant-private.ts` | Extra facts and rules only the AI Assistant knows. Read by the Worker only, never bundled into the site |

Then:

1. **Share card:** `public/og.png` is the image link previews show. Open `http://localhost:5173/og.html` on the dev server and screenshot the 1200×630 card (or run headless Chrome with `--window-size=1200,630 --screenshot`).
2. **Icons:** `public/favicon.svg` and `public/apple-touch-icon.png` (`scripts/render-og.js` draws the touch icon).
3. **Colours and fonts:** the design tokens are at the top of `src/styles/index.css`. The light theme's colours are under "Themes" in the same file. If you change `--color-canvas`, change it in `src/lib/theme.ts` and `index.html` too, for the browser's address bar.
4. **Credit link:** the footer's small "Rev" date links back to this template. Keep it if you'd like, or set `site.templateUrl` to `null` in `profile.ts`.

Conventions:

- **`null` means "not provided yet".** Null links, outcomes, years and roles are hidden in production. During `npm run dev`, a dashed amber `TODO` marker shows where something is missing.
- **Projects** with `draft: true` show a badge during development until you've checked the copy. Optional `media` is an image (in `public/projects/`, with `width` and `height` to avoid layout shift) or a diagram component registered in `src/components/projects/ProjectMedia.tsx`.
- **Flows:** add `flows` to a project to draw a step-by-step diagram. Each step is a `label` and an optional `detail`.
- **Gallery:** add images or diagrams to a project's `gallery`. Projects without any show "Currently no images available". Set `job: true` on a role to leave the gallery out.
- **Featured projects:** the first three with `featured: true` appear on the home page.
- **Stack lists** are sorted primary first, then working, then familiar. Order within a level follows the file.
- **Category filters** on `/work` appear once there are 5+ projects in more than one category.
- **The hero headline** takes `text` plus an `emphasis` substring that gets the accent underline.

## Theme switch

The animation comes from the [grid-theme-reveal](https://www.npmjs.com/package/grid-theme-reveal) package. Its settings are at the top of `src/lib/theme.ts`:

- **Grid or fade:** `THEME_TRANSITION` is `"grid"` (box by box) or `"fade"` (a plain colour fade).
- **Order of the boxes:** `REVEAL_PATTERN`: `switch`, `center`, `diamond`, `diagonal`, `scanline`, `rain`, `spiral`, `checkerboard`, `clusters` or `random`.
- **How each box appears:** `REVEAL_STYLE`: `grow`, `corner` or `flip`.

Set either of the last two to `"surprise"` for a different one each time. Visitors who prefer reduced motion get an instant switch, and browsers without View Transitions get the fade.

## AI Assistant (optional, free tier)

A Cloudflare Worker in [`worker/`](worker/README.md) sends visitors' questions to Google Gemini together with your data, and streams the answer back. The Gemini key never reaches the browser. Without it, the terminal simply plays its intro.

1. Get a free Gemini API key at <https://aistudio.google.com/apikey>.
2. Deploy the Worker:
   ```bash
   cd worker
   npx wrangler login
   npx wrangler secret put GEMINI_API_KEY
   npm run deploy
   ```
3. Set `ALLOWED_ORIGINS` in `worker/wrangler.jsonc` to your site's addresses, and redeploy.
4. Set `VITE_ASK_URL` to `https://<worker-url>/ask` as a **build** variable on your host, then rebuild the site.

What the assistant knows comes from `src/data/` plus `assistant-private.ts`. It is told to answer only from that, to say when it doesn't know, and to decline unrelated requests. Each visitor is limited to 8 questions a minute. After changing your data, run `npm run deploy` in `worker/` again. Full details: [worker/README.md](worker/README.md).

## Contact form (optional)

Two modes, chosen at build time:

1. **Endpoint:** set `VITE_CONTACT_ENDPOINT` (see `.env.example`). The form POSTs JSON `{ name, email, subject, message }`. It works with [Formspree](https://formspree.io) (free plan available), Basin, Getform, or your own API returning 2xx. With Formspree, notification emails use the visitor's subject, and Formspree's error messages are shown in the form.
2. **Email fallback:** with no endpoint, submitting opens the visitor's email app with the message filled in, addressed to the email in `socials.ts`.

```bash
cp .env.example .env.local   # local only; never commit .env files
```

On your host, set the same variables as **build** variables, then rebuild.

## Deployment

`npm run build` outputs a static site in `dist/`. Routing happens in the browser, so the host must serve `index.html` for unknown paths. That's set up for the common hosts:

- **Vercel:** `vercel.json` rewrites all paths to `/index.html`. Import the repo with the Vite preset.
- **Netlify and Cloudflare:** `public/_redirects` (`/* /index.html 200`) is copied into `dist/`. Build command `npm run build`, output directory `dist`.
- **Your own server (Nginx):**

  ```nginx
  server {
    server_name www.example.com;
    root /var/www/portfolio;   # contents of dist/

    location /assets/ {
      add_header Cache-Control "public, max-age=31536000, immutable";
    }

    location / {
      try_files $uri $uri/ /index.html;
    }
  }
  ```

Remember to set `site.url` in `profile.ts` to your real domain. It's used for canonical URLs, the sitemap and link previews.

**After deploys:** the JavaScript and CSS are bundled into single files, so a page opened before a deploy can't request a chunk that no longer exists. If your CDN caches HTML, make sure it revalidates (only `/assets/*` should be cached long-term).

## Project structure

```
src/
  components/
    assistant/    AI Assistant terminal and the phone launcher
    background/   fixed grid background
    contact/      contact form
    home/         hero and home sections
    layout/       shell, footer, error boundary
    motion/       Reveal (short fade-and-rise)
    navigation/   header, mobile menu
    projects/     project rows, entries, media, diagrams
    ui/           buttons, tags, section scaffolding, icons
  data/           all editable content
  hooks/          media queries, reduced motion, page meta, local time
  lib/            navigation, theme, contact and assistant clients
  og/             the share-card artboard (og.html)
  pages/          Home, Work, Project, Stack, Contact, NotFound
  styles/         design tokens and global CSS
worker/           optional Cloudflare Worker for the AI Assistant
```

## Licence

The code is [MIT](LICENSE). The sample content is fictional; replace it with your own, and please don't publish someone else's personal details.
