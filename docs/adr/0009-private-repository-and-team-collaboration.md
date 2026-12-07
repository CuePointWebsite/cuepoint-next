# ADR-0009: Private repository and pull-request collaboration for three members

- **Status:** Accepted
- **Date:** 2026-12-07
- **Deciders:** Project team (three members)

## Context

The repository was public. It will now hold rights documentation (register,
contributor agreement) and names of contributors, and it is worked on by three
people (the organisation's members) together with Claude Code. The
organisation is on GitHub's free plan; **branch protection rules are not
available for private repositories on that plan**, so "no direct push to main"
cannot be enforced technically.

## Decision

1. The repository is **private**; access is limited to organisation members
   (base permission: read, admins: the team).
2. Work happens by **pull request**: branch → commit → PR → review by a human
   other than the author → merge. Nobody, including Claude Code, pushes to
   `main` or merges their own PR (as already stated in `CLAUDE.md`).
3. Every PR passes `npm run typecheck` and `npm run build` (the *Build*
   workflow) and describes what a human should look at.
4. PRs that add or change media or text from contributors confirm rights
   clearance (ADR-0003) in the PR template.
5. Conduct follows `CODE_OF_CONDUCT.md`: respectful, assume good intent,
   criticise the work, not the person, decide together, keep words simple.
6. These rules are a convention. If the team moves to a paid plan, branch
   protection (required review, required checks) should be enabled and this ADR
   superseded.

## Alternatives considered

- **Keep the repository public** – maximum transparency, but exposes rights
  records and contributor names; conflicts with ADR-0003 and ADR-0006.
- **Separate private repository only for rights documents** – avoids a private
  main repo, but splits the project and its history.
- **Paid plan for branch protection now** – technically stronger; not needed
  for three people who already follow the PR rule.

## Consequences

- **Positive:** Rights records stay internal; one clear review habit.
- **Negative:** A direct push to `main` is technically possible; relies on
  discipline. Netlify must be able to read the private repository (check the
  Netlify GitHub app connection after the change).
- **Follow-ups:** Verify the Netlify deploy; revisit on plan upgrade.
