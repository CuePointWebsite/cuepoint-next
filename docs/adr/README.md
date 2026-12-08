# Architecture decision records

Format: `0000-template.md`. Rules: ADR-0001. Accepted ADRs are not rewritten; a
change of course is a new ADR that supersedes the old one.

| ADR | Title | Status |
|---|---|---|
| [0001](0001-record-architecture-decisions.md) | Record architecture decisions | Accepted |
| [0002](0002-icloud-as-intake-git-as-source-of-truth.md) | iCloud as intake only; Git is the source of truth | Superseded by 0013 |
| [0003](0003-rights-clearance-before-use.md) | No material is used without documented rights clearance | Accepted |
| [0004](0004-repository-structure.md) | Repository structure | Accepted |
| [0005](0005-large-media-outside-git.md) | Keep originals out of Git; publish only small web files | Accepted |
| [0006](0006-private-rights-store.md) | Separate, private rights store | Accepted |
| [0007](0007-ideas-folder.md) | Unvetted "ideas" folder in the intake | Accepted |
| [0008](0008-originals-archived-in-icloud-interim.md) | Originals in the iCloud intake as interim archive | Superseded by 0013 |
| [0009](0009-public-repository-and-team-collaboration.md) | Public repository, private rights records, PR collaboration | Accepted |
| [0010](0010-static-nextjs-export-on-netlify.md) | Static Next.js export on Netlify | Accepted (retroactive) |
| [0013](0013-local-project-folder-replaces-icloud.md) | One local project folder replaces the shared iCloud folder | Accepted |

## Open points (future ADRs)
- Video hosting beyond YouTube
- Long-term archive for original media
- Lawyer review of the contributor agreement
