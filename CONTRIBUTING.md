# Contributing

Please read [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md) and [`CLAUDE.md`](CLAUDE.md)
first. The repository is public; the rules apply to members and to Claude Code.

## The short version

1. **Never push to `main`.** Create a branch (`feature/...`, `fix/...`,
   or `claude/...` for Claude Code).
2. Commit, open a **pull request**, describe *what a human should look at*.
3. `npm run typecheck` and `npm run build` must pass.
4. Another member reviews. **Nobody merges their own PR.**
5. Big or lasting decisions get an ADR: copy `docs/adr/0000-template.md`.

## Text, images, audio, video from authors

Authors drop material in the shared iCloud intake folder, not in this
repository. A maintainer checks the rights and only then adds web files to the
site. Nothing is published without documented clearance. See:

- [`docs/process/intake-workflow.md`](docs/process/intake-workflow.md)
- [`docs/process/review-checklist.md`](docs/process/review-checklist.md)
- [`docs/adr/0003-rights-clearance-before-use.md`](docs/adr/0003-rights-clearance-before-use.md)

## Never commit

Secrets (`.env`, tokens), consent forms or contracts, original large media
(`*.mov`, `*.wav`, `*.psd`, ...). Web files follow [`docs/media.md`](docs/media.md).

## Read-only copy for authors
After a merge that changes `docs/adr`, `docs/process` or `docs/rights`, run
`tools/sync-docs-to-intake.sh` to refresh the read-only copy in the shared
intake folder (`06_project-docs`). Git remains the source of truth.
