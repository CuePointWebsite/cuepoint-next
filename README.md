# CuePoint website (Next.js)

The website **cue-point.se**, rebuilt as code. Three pages, in English: a landing page (`/`), the main page (`/explore/`) and a research page (`/science/`).

- Built with **Next.js** (React + TypeScript). The build creates plain HTML,
  CSS and JS files in `out/`.
- Hosted on **Netlify** (free). Domain and e-mail stay at Strato.
  Every pull request gets its own preview link.
- The old Framer site stays live until this one is approved.

> **This repository is public.** Everyone can read the code and its history.
> Never commit passwords, tokens, consent forms, contracts or other personal
> data. Only members of CuePointWebsite can merge changes.

## Change a text (most common task)

All texts, links, images and videos are in **one file**:
[`content/site.ts`](content/site.ts).

1. Open `content/site.ts` on GitHub and click the pencil (Edit).
2. Change the text between the quotes `"…"`.
3. Click **Commit changes…** → choose **Create a new branch** → **Propose changes**.
4. Open the pull request. Someone checks it and merges it.

You can also ask Claude Code: *"Change the hero text to …"*.

## How the code is organised

```
content/site.ts          all text, links, images, videos
app/
  layout.tsx             fonts, page title, Google/social preview (SEO)
  page.tsx               landing page: logo, one line, "Enter the room"
  explore/page.tsx       main page: the order of the sections
  science/page.tsx       research page ("The science behind the practice")
  globals.css            colours, fonts, spacing (design tokens)
  robots.ts, sitemap.ts  for search engines
components/
  landing/               Landing (the first screen on /)
  layout/                Header (with mobile menu), Footer
  sections/              one file per section (Hero, Team, Topics, …)
  ui/                    small building blocks (Button, Heading, Section, …)
  video/                 VideoCard + VideoProgressBar (from the Framer code)
  topics/                TopicAccordion (open/close boxes)
  media/                 YouTubeFacade (loads YouTube only after a click)
public/
  media/img/             images (webp, several sizes)
  media/video/           videos (mp4)
docs/                    media, deploy, testing
netlify.toml             Netlify build settings
```

Every section has a `.tsx` file (structure) and a `.module.css` file (look).

**Screen sizes** (same as Framer): desktop ≥ 1200 px, tablet 810–1199 px,
mobile < 810 px.

## Project documentation

Decisions (ADRs), intake workflow and rights: [`docs/adr/`](docs/adr/README.md),
[`docs/process/`](docs/process/), [`docs/rights/`](docs/rights/). How to
contribute: [`CONTRIBUTING.md`](CONTRIBUTING.md). Conduct: [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md).

## Run it on your computer

You need Node.js 22 (see `.nvmrc`).

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:3000. Changes show at once.

Check the real build:

```bash
npm run build
```

```bash
npm run preview
```

## Workflow

1. Never work on `main`. Make a branch (`content/…`, `fix/…`, `feature/…`).
2. Open a pull request. GitHub checks the build (✓) and Netlify posts a
   **preview link** – click it to see the change.
3. A person reviews and merges. Merging to `main` updates the live site.

## More docs

- [`CLAUDE.md`](CLAUDE.md): rules for Claude Code (and for us).
- [`docs/media.md`](docs/media.md): add or change images and videos.
- [`docs/deploy.md`](docs/deploy.md): Netlify setup and going live.
- [`docs/testing.md`](docs/testing.md): what to check before merging.
