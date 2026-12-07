# ADR-0001: Record architecture decisions

- **Status:** Accepted
- **Date:** 2026-12-07
- **Deciders:** Project maintainers

## Context

CuePoint is a small, multi-author project. Contributors change over time and
are not always technical. Decisions about structure, tooling and, above all,
rights handling must remain traceable after the people who made them have
moved on.

## Decision

We record every significant decision as an Architecture Decision Record (ADR)
in `docs/adr/`, following the template in `0000-template.md` (a lightweight
variant of Michael Nygard's format).

- One file per decision, numbered sequentially, never renumbered.
- ADRs are written in English.
- An accepted ADR is not edited in substance. A change of course is a new ADR
  that marks the old one as *Superseded*.
- ADRs are proposed via pull request and accepted on merge.

## Alternatives considered

- **Wiki or chat history** – decays, is not versioned with the code, is hard
  to search later.
- **No formal records** – cheapest now, most expensive when a rights question
  or a "why did we do it this way?" arises.

## Consequences

- **Positive:** Decisions and their reasons are versioned next to the work.
- **Negative:** Small overhead per decision.
