# ADR-0011: Delivery workflow from idea to live site, with a test stage

- **Status:** Proposed (to be agreed by the team in this pull request)
- **Date:** 2026-12-07
- **Deciders:** Project team (three members)
- **Relates to:** ADR-0002, ADR-0003, ADR-0007, ADR-0009, ADR-0010

## Context

Three people work on the site together, each with Claude Code. Ideas and
content arrive through a shared iCloud intake (ADR-0002). Git is used for
management and documentation so that the work does not end in a mess after a
few days. Production is the static site on Netlify (ADR-0010, `docs/deploy.md`),
and the team prefers *not* to change hosting if it works.

A team member also runs a small plain web server (static files only, no
services) at Hetzner in Finland (EU) at about EUR 2.50 per month. It could serve
as a separate **test stage** before changes go live. Pull-request previews on
Netlify already provide a first test stage; Netlify's free plan has monthly
credits that every deploy and preview uses.

## Decision

We adopt one delivery path with explicit stages and human gates:

1. **Idea or material** arrives in the intake (`05_ideas/` or
   `01_drop-here/`). Ideas are not cleared; material passes rights review
   first (ADR-0003, ADR-0007).
2. **Work branch.** A member, optionally with Claude Code, prepares the change
   on a branch (`feature/...`, `fix/...`, `claude/...`). Agents may **read**
   the intake, but use only cleared material and never write into the intake
   or commit originals, secrets or personal data.
3. **Pull request** with the PR template; checks `typecheck` and `build` must
   pass.
4. **Test stage.** Every PR is looked at on a preview. Today this is the
   Netlify deploy preview. Optionally, `main` (or a chosen branch) is also
   deployed to a **test server** on the Hetzner host, e.g. `test.cue-point.se`,
   protected by HTTP basic auth and `noindex`, so that the team can review the
   whole site before release. The test server is optional and does not replace
   the PR preview.
5. **Review.** A member other than the author approves the PR; GitHub enforces
   this on `main` (ADR-0009). Nobody merges their own PR.
6. **Release.** The merge to `main` publishes to production (Netlify,
   ADR-0010). Publishing stays a deliberate human step: bundle small changes
   into one PR to save Netlify credits.

Rules for any deployment automation (GitHub Actions to the test server):

- Credentials (SSH key, host, user) live **only** in GitHub Actions secrets,
  never in the repository, never in the intake. The repository is public
  (ADR-0009).
- Deploy by uploading the static `out/` folder (for example with rsync over
  SSH) to a dedicated directory; no server-side code.
- The workflow is added in its own PR so it can be reviewed.

Hosting is **not** changed by this ADR. Whether production should move from
Netlify to the Hetzner server is a separate decision and not needed now.

## Alternatives considered

- **Only Netlify previews, no test server** – simplest and already working;
  limited by free-plan credits and by previews being per PR, not for the whole
  site over time. Remains the default until a test server exists.
- **Move production to Hetzner** – cheaper and independent, but needs TLS,
  updates, monitoring and DNS changes at Strato (never touch MX); more to
  operate for no immediate gain.
- **Agents write directly into iCloud and the repository** – faster, but risks
  uncleared material, iCloud sync conflicts and corrupted repositories
  (ADR-0002).

## Consequences

- **Positive:** One understandable path with a review gate and a place to test
  the full site; cheap; hosting stays as it is.
- **Negative:** Another environment to maintain if the test server is added;
  secrets handling must be done carefully.
- **Open points:**
  - Does the team want the Hetzner test server (domain/subdomain, who
    maintains it)?
  - Branch protection on `main` is enabled (see the update in ADR-0009): every
    change needs a review by another member and a passing `build` check.
  - Where agents run and how they access the intake (macOS blocks reading
    iCloud for some tools; may need explicit permission on each Mac).
