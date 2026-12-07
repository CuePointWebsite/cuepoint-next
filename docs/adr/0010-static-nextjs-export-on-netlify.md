# ADR-0010: Build the site as a static Next.js export, hosted on Netlify

- **Status:** Accepted (recorded retroactively on 2026-12-07)
- **Date:** 2026-12-07
- **Deciders:** Project team (three members)
- **Source:** `CLAUDE.md`, `README.md`, `netlify.toml`, `docs/deploy.md`

## Context

cue-point.se was a Framer site (no Git history for the whole site, a one-page
layout, duplicated DOM, missing `alt` texts; see the earlier analysis). The team
wants a site that is under version control, fast, accessible and editable by
non-developers. There is no need for server-side features.

## Decision

- Use **Next.js (App Router, TypeScript) with static export**
  (`output: "export"`); `npm run build` writes plain files to `out/`.
- **No server**: no API routes, server actions, middleware, `next/image`
  optimisation or cookies.
- Host on **Netlify** (free plan), preview link per pull request. Domain and
  e-mail stay at Strato; MX records are never changed.
- All text in `content/site.ts`; design tokens in `app/globals.css`; no new
  dependencies without agreement in a PR.

## Alternatives considered

- **Stay on Framer** – no Git workflow; limited control over semantics and
  accessibility.
- **Astro** – prototyped, equally suitable for static output; dropped to avoid
  two parallel code bases.

## Consequences

- **Positive:** Cheap, fast, version-controlled, reviewable by PR.
- **Negative:** Dynamic features (forms, auth) would need external services;
  contact is `mailto:` for now.
