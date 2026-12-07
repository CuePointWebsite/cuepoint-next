# ADR-0004: Repository structure and where each kind of material lives

- **Status:** Accepted
- **Date:** 2026-12-07
- **Deciders:** Project team (three members)

## Context

The repository is a Next.js static site (see ADR-0010). It already has a
convention: all text in `content/site.ts`, images and videos in
`public/media/`. We add documentation, a rights register and a blueprint of the
shared intake folder (ADR-0002) without disturbing the site code.

## Decision

```
content/site.ts            all site text, links, image and video references
public/media/img|video/    published media (web files only)
app/  components/          site code
docs/
  adr/                     architecture decision records (English)
  process/                 intake workflow, review checklist
  rights/                  contributor agreement, licensing policy, register.csv
  media.md deploy.md testing.md   existing how-to guides
intake-template/           blueprint of the shared iCloud intake folder
intake-template-private/   blueprint of the private rights store (ADR-0006)
tools/                     helper scripts
```

- No new top-level `content/` sub-folders are created; `content/` stays
  reserved for the site text.
- File names: lowercase, ASCII, hyphen-separated.
- Language: documentation and ADRs in English; website copy as the page needs.

## Alternatives considered

- **Separate content repository** – cleaner boundary, but too much overhead for
  three people.
- **Rights documentation in the Framer repository** – that repository is not
  the working repo and must not be changed from this repo's tasks.

## Consequences

- **Positive:** Existing workflow (`content/site.ts`, `docs/media.md`) is
  unchanged; new material has an obvious home.
- **Negative:** Rights information lives in `docs/rights/register.csv`, not next
  to each file; the register must be kept in step with `public/media/`.
