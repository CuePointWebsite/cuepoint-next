# CLAUDE.md – CuePoint website (Next.js)

Rules for Claude Code and for the team (Jana, Arvid, Mario). Read before you
change anything. Talk to the team in **simple, short words**.

## The setup

- Next.js App Router, TypeScript, **static export** (`output: "export"`).
  `npm run build` writes the whole site to `out/`. Netlify serves those files
  (`netlify.toml`). Domain and e-mail are at Strato – never touch MX records.
- There is **no server**. Do not add API routes, server actions, middleware,
  `next/image` optimisation, cookies or anything that needs Node at runtime.
- Three pages: `/` (`app/page.tsx`, landing: logo, one line, "Enter the
  room" button), `/explore/` (`app/explore/page.tsx`, the main page with all
  sections) and `/science/` (`app/science/page.tsx`, research). Navigation
  scrolls to section `id`s on `/explore/`. Paths live in `pages` in
  `content/site.ts`.
  "Start a conversation" and contact links are `mailto:`.

## Hard rules

1. **Never push to `main`.** Branch → commit → pull request → human review.
   Never merge your own PR.
2. **The repository is public.** Anyone can read the code and the full
   history, and anyone can open a pull request from a fork; only members can
   merge. So **never commit** secrets (passwords, tokens, `.env`), consent
   forms, contracts or other personal data – not even temporarily, because
   the history stays visible. (It must stay public: Netlify's free plan does
   not deploy private repositories owned by an organisation.)
3. **No new dependencies** unless the team agrees in a PR. Today we only have
   `next`, `react`, `react-dom` and TypeScript types.
4. **Text goes in `content/site.ts`**, not in components.
5. **Do not change the design** unless the task asks for it. Use the
   colour and spacing variables in `app/globals.css`, not new hex values.
6. Business schools on the Research page (`/science/`) are **examples**. Never call them
   partners or proof that CuePoint works.
7. Section `id`s are used by links. On `/explore/`: `start`, `action`,
   `about`, `team`, `why-it-works`, `spotlights` (Topics),
   `berlin-science-week`, `partners`, `contact`. On `/science/`: `research`,
   `contact`. Renaming one breaks the nav. Old links like `/#team` are sent
   on to `/explore/#team` by a small script in `app/page.tsx`.

8. **No media or text from authors without rights clearance** (`docs/rights/`,
   ADR-0003). Check the register (private rights store) and the PR template. Never commit consent
   forms, contracts or original large media.
9. Be respectful: follow `CODE_OF_CONDUCT.md` and `CONTRIBUTING.md`.

## Code rules

- CSS Modules next to each component + tokens in `app/globals.css`.
  Breakpoints: `max-width: 1199.98px` (tablet), `max-width: 809.98px` (mobile).
- Client components (`"use client"`) only where needed (header menu, videos,
  accordion, YouTube). Clean up listeners and timers in `useEffect`.
- Accessibility: real `<button>`/`<a>`, `alt` text for every image, visible
  focus, keyboard support, respect `prefers-reduced-motion`.
- Images: webp in `public/media/img`, several widths (see `docs/media.md`).
  Videos: mp4 in `public/media/video`, keep each under ~10 MB.
- YouTube only via `YouTubeFacade` (nothing loads before a click).

## Before you open a PR

```bash
npm run typecheck
```

```bash
npm run build
```

Both must pass. Then write in the PR **what a human should look at**
(which section, which screen size). See `docs/testing.md`.

## The Framer repo

`CuePointWebsite/CuePointWebsite` is the Framer site. Do **not** change it from
this repo's tasks.
