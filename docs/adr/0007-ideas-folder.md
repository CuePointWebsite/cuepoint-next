# ADR-0007: Provide an unvetted "ideas" folder in the intake

- **Status:** Accepted
- **Date:** 2026-12-07
- **Deciders:** Project maintainers

## Context

Not every contribution is finished material. Authors have loose notes,
sketches, voice memos and links, and a rights form for each of them would
discourage sharing. At the same time ADR-0003 forbids using anything without
rights clearance.

## Decision

- The intake contains `05_ideas/` where anything can be dropped without a form.
- Files are named `YYYY-MM-DD idea.ext`; a few descriptive words may follow
  `idea` when several files are added on one day.
- Content in `05_ideas/` is **not cleared** and must not be published, copied
  into the site or used in client-facing material.
- An idea that is to be used is re-submitted through `01_drop-here/` with a
  `submission.yml`, and passes the normal review (ADR-0003).

## Alternatives considered

- **Require submissions for ideas** – too heavy; ideas would not be shared.
- **Treat ideas as usable by default** – conflicts with the requirement that
  everything used is documented as usable.

## Consequences

- **Positive:** Low barrier for creative input; a clear line between
  inspiration and publishable material.
- **Negative:** Possible duplication when an idea is later submitted.
