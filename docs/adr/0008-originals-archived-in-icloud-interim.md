# ADR-0008: Keep original media in the iCloud intake as an interim archive

- **Status:** Superseded by [ADR-0013](0013-local-project-folder-replaces-icloud.md)
- **Date:** 2026-12-07
- **Deciders:** Project team (three members)
- **Relates to:** ADR-0002, ADR-0005

## Context

ADR-0005 keeps originals out of Git. Contributors copy originals into the
shared iCloud folder. No dedicated archive and no external video host has been
chosen yet.

## Decision

- Originals stay where contributors put them and move with the submission
  folder to `03_accepted/` after clearance. This is the interim archive.
- Nothing is deleted from `03_accepted/`. Contributors are asked not to delete
  there (see `00_READ-ME-FIRST.md`).
- The repository holds only web files as defined in ADR-0005.
- **Video hosting beyond the existing YouTube use is undecided.** A follow-up
  ADR will cover hosting and the long-term archive.

## Alternatives considered

- **Dedicated archive now (NAS, object storage)** – better durability, but
  premature without knowing volumes and access needs.
- **Git LFS** – rejected for now (ADR-0005).

## Consequences

- **Positive:** No extra setup; originals sit next to their submission record.
- **Negative / risks:** iCloud is sync, not backup. A deletion by any editor
  syncs to everyone; "Optimise Mac Storage" may evict local copies; storage
  quota is limited. Contributors with edit rights can delete accepted originals.
- **Mitigation (recommended):** keep a regular second copy of `03_accepted/`
  outside iCloud (for example on the NAS or an external drive) and consider
  read-only sharing for contributors once the workflow is established.
- **Follow-ups:** ADR on video hosting; ADR on the long-term archive.
