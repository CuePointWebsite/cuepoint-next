# ADR-0003: No material is used without documented rights clearance

- **Status:** Accepted
- **Date:** 2026-12-07
- **Deciders:** Project maintainers
- **Amended by:** ADR-0006 (location of the rights store)
- **Note:** This ADR describes process, not legal advice. The contributor
  agreement and the licence terms must be reviewed by a qualified lawyer
  before first use with external contributors.

## Context

The explicit requirement is that everything in the project may actually be
used (website, social media, workshop material, promotion). Typical risks:

- copyright in text, photographs, recordings and videos held by third parties;
- rights of depicted or recorded persons (image rights, consent, GDPR);
- music: composition and recording rights, collecting societies (STIM in
  Sweden, GEMA in Germany);
- stock or "free" material with attribution or usage restrictions;
- AI-generated material with unclear provenance or licence terms;
- material provided by a contributor who is not the rights holder (employer,
  university, label, agency).

Rights questions are cheap to settle at intake and expensive after publication.

## Decision

1. **Gate.** Material (media in `public/media/`, text in `content/site.ts`) may be published only if its
   submission is marked `rights.status: cleared` after maintainer review.
2. **Submission record.** Every submission folder contains a completed
   `submission.yml` (see `intake-template/`) that states, per file: origin,
   rights holder, licence, attribution, depicted persons and consent
   reference, music involvement and restrictions.
3. **Contributor agreement.** Each contributor accepts the contributor
   agreement once (version recorded in `submission.yml`). It grants the project
   a non-exclusive, worldwide licence for the stated usage scope and confirms
   the contributor's authority to do so.
4. **Rights register.** Cleared assets are listed in
   `register.csv` in the private rights store (ADR-0006), which maps each published asset to its
   submission, rights holder, licence, attribution and consent reference.
5. **Personal data stays out of Git.** Signed releases, consent forms and
   contracts are stored in a separate, private rights store outside the shared intake (see ADR-0006; access
   restricted) and referenced by ID only. The repository never contains them.
6. **Default is "no".** Missing, unclear or conflicting information leads to
   status `needs-clarification` or `blocked`; the material is not used until
   resolved.
7. **Revocation.** If a licence is withdrawn or found invalid, the asset is
   removed from the site, flagged in the register and the history is
   documented.

## Alternatives considered

- **Trust-based intake without records** – fastest; rejected because rights
  cannot be demonstrated later.
- **Per-file legal sign-off by a lawyer** – safest; disproportionate for the
  expected volume. Reserved for unusual cases (third-party music, minors).
- **Embedding rights metadata in files (EXIF/XMP)** – useful as an addition,
  but not available for text, video containers and many formats; the
  sidecar/register approach is format-independent.

## Consequences

- **Positive:** Every published asset can be traced to a documented grant.
- **Negative:** Authors must fill in a short form; review takes maintainer time.
- **Risks:** Quality depends on honest, accurate contributor statements; the
  agreement and review checklist mitigate but do not eliminate this.
