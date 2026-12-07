# ADR-0009: Public repository, private rights records, pull-request collaboration

- **Status:** Accepted
- **Date:** 2026-12-07
- **Deciders:** Project team (three members)

## Context

The team (three organisation members, working with Claude Code) first made the
repository private to keep rights records and contributor names internal. That
broke the hosting: on Netlify's free plan, private repositories that belong to
an organisation are not deployed, so pull-request previews and later
publication fail. The site itself is meant to be public anyway. Separately,
branch protection rules are not available for private repositories on GitHub's
free plan.

## Decision

1. The repository is **public**. It holds the site, the decisions (ADRs), the
   process documentation and policy texts. It holds **no personal data** and no
   rights records of individual contributors.
2. The **rights register** (`register.csv`), consent forms, contracts and
   licence receipts live in the **private rights store** (ADR-0006), outside
   the repository.
3. Work happens by **pull request**: branch → commit → PR → review by a human
   other than the author → merge. Nobody, including Claude Code, pushes to
   `main` or merges their own PR (as already stated in `CLAUDE.md`).
4. Every PR passes `npm run typecheck` and `npm run build` (the *Build*
   workflow) and says what a human should look at.
5. PRs that add or change media or contributor text confirm rights clearance
   (ADR-0003) in the PR template.
6. Conduct follows `CODE_OF_CONDUCT.md`.
7. Since the repository is public, branch protection is available and should be
   enabled for `main` (required review, required `Build` check) once the team
   agrees; until then "no direct push to `main`" is a convention.

## Alternatives considered

- **Private repository + Netlify Pro** – keeps everything internal; recurring
  cost.
- **Private repository in a personal account** – Netlify deploys it for free,
  but the organisation loses the working repository.
- **Private repository, different host** – extra migration work for no gain.

## Consequences

- **Positive:** Free hosting and PR previews work; transparent decisions; rights
  data stays private.
- **Negative:** Everything committed is public and stays in history. Reviewers
  must watch for personal data, consent forms and unreleased material.
- **Follow-ups:** Decide on enabling branch protection on `main`.

## Update (2026-12-07): branch protection enabled

Point 7 has been carried out. `main` is protected: changes only via pull
request, one approving review from a member other than the author, the `build`
check must pass, open conversations must be resolved, no force-push, no
deletion. The rules apply to admins as well. To bypass them in an emergency a
member must switch the protection off temporarily in the repository settings
(Branches) and document it in the pull request.
