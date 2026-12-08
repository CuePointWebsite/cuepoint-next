# ADR-0013: One local project folder replaces the shared iCloud folder

- **Status:** Accepted
- **Date:** 2026-12-08
- **Deciders:** Project maintainers
- **Supersedes:** ADR-0002, ADR-0008

## Context

The shared iCloud folder collected material from outside without an
assignment. It mixed intake, originals and loose files, and iCloud is sync, not
backup (ADR-0008).

## Decision

Everything is built from one project folder, `2026-12 cuepoint/`, outside iCloud:

```
repo/            this Git repository (public; code and docs only)
worktrees/       Git worktrees of this repository
intake/          submissions, same structure as intake-template/
rights-private/  rights register and consent forms; never in Git, never shared
archive/         retired work (e.g. the old Astro version)
```

1. `intake/` and `rights-private/` are siblings of `repo/`, not inside it, so
   nothing personal can enter the public history (ADR-0003, ADR-0006, ADR-0009).
2. Material arrives through a maintainer, not through an open shared folder.
3. Originals stay in `intake/03_accepted`. The project folder is backed up
   outside this Mac (NAS or external drive); this closes the ADR-0008 risk.
4. The rights rules of ADR-0003 and the "Git is the source of truth for
   published content" rule of ADR-0002 stay in force.

## Consequences

- **Positive:** One place, no unsolicited uploads, no iCloud sync risk.
- **Negative:** Authors can no longer drop files themselves; a maintainer
  transfers them. A backup must be set up for the project folder.
