# ADR-0002: Use a shared iCloud folder as intake only; Git is the source of truth

- **Status:** Superseded by [ADR-0013](0013-local-project-folder-replaces-icloud.md)
- **Date:** 2026-12-07
- **Deciders:** Project maintainers

## Context

Authors (team members, partners, photographers) need a low-friction way to
hand over texts, images, audio and video. Most are not familiar with Git. The
maintainers use macOS and iCloud Drive. Git repositories inside iCloud Drive
are prone to corruption: iCloud synchronises the `.git` directory file by
file, creates conflict copies ("file 2") and may evict files from local
storage.

## Decision

1. A shared iCloud Drive folder (`2026-12_cuepoint`) is the **intake** only: a
   staging area where contributors drop *submissions*.
2. The Git repository lives **outside** iCloud Drive and is the single source
   of truth for everything that is published.
3. Only a maintainer moves material from intake to the repository, after the
   rights review defined in ADR-0003. Contributors never write to the
   repository directly via iCloud.
4. The intake folder structure is versioned in the repository
   (`intake-template/`) so it can be recreated at any time.

## Alternatives considered

- **Repository inside iCloud Drive** – risk of silent corruption and conflict
  copies; rejected.
- **Contributors use Git or GitHub directly** – cleanest history, but too high
  a barrier for non-technical authors; remains an option for technical
  contributors via pull request.
- **Nextcloud, Google Drive, Dropbox** – equivalent as intake; iCloud chosen
  because all current participants use Apple devices. The decision is
  reversible because intake is decoupled from the repository.

## Consequences

- **Positive:** Simple for authors; repository integrity is protected; the
  intake can be replaced without touching the repository.
- **Negative:** Requires an Apple ID for every contributor; a manual ingest
  step; iCloud is not an archive and must not hold the only copy of anything
  that has been accepted.
- **Follow-ups:** Consider an alternative intake if a non-Apple contributor
  joins.
