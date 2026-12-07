# ADR-0006: Keep signed rights documents in a separate, private store

- **Status:** Accepted
- **Date:** 2026-12-07
- **Deciders:** Project maintainers
- **Amends:** ADR-0003 (location of the rights store)

## Context

ADR-0003 placed consent forms and contracts in `99_rights-documents/` inside
the shared intake folder and relied on restricting access. iCloud Drive shares a
folder as a whole: every participant sees every sub-folder, and sub-folders
cannot be hidden. These documents contain personal data (names, signatures,
sometimes addresses), so exposing them to all contributors is a data-protection
problem (GDPR).

## Decision

- The rights store is a **separate iCloud folder that is not shared**
  (`2026-12_cuepoint_rights-private`), located next to, never inside, the
  shared intake folder.
- It is created from `intake-template-private/` by `tools/create-intake-folder.sh`.
- Access is granted per maintainer by sharing that folder with that person only.
- Documents are referenced by ID (`R-YYYY-NNN`) in `submission.yml` and
  `register.csv` (kept in this private store); the Git repository never contains them.

## Alternatives considered

- **Restricted sub-folder in the shared folder** – not supported by iCloud.
- **Store in the Git repository (private)** – leaks personal data into history
  that cannot be cleanly erased.
- **Encrypted archive inside the shared folder** – workable, but contributors
  still see it and key management adds burden.

## Consequences

- **Positive:** Personal data is visible only to maintainers.
- **Negative:** Two locations to maintain; the link between them is the ID
  convention.
- **Risks:** The private folder must never be moved into the shared one; the
  README in the folder says so. iCloud is not a backup (see ADR-0008).
