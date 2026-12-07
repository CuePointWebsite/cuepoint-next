# Licensing policy

**Principle:** nothing is published unless we can show *why* we may publish it.

## Rights status values

| Status | Meaning | May be used? |
|---|---|---|
| `cleared` | Origin, holder, licence and consents are documented and cover the intended use | Yes |
| `needs-clarification` | Information missing or unclear | No |
| `blocked` | Rights not available or conflicting | No |

## Origins

| `origin` | Requirement for `cleared` |
|---|---|
| `own-work` | Contributor is the author; agreement accepted |
| `commissioned` | Written transfer or licence from the creator (reference in the private rights store) |
| `third-party-licensed` | Licence text or URL stored; terms cover our use; attribution fulfilled |
| `public-domain` | Evidence of public-domain status (source and reason) |
| `ai-generated` | Tool, date and tool terms recorded; no recognisable third-party works or persons; maintainer sign-off |

## Special cases (always ask a maintainer)

- **People:** identifiable persons need documented consent. Minors need a
  guardian's consent.
- **Music:** a recording involves several rights (composition, recording,
  performers). Original compositions by the contributor are straightforward;
  covers and samples are not cleared by default.
- **Institutional material:** content created for a university or employer may
  belong to them.
- **Stock / "free" images:** keep the licence receipt; check commercial use
  and attribution.

## Register

Every cleared media file in `public/media/` has one row in `register.csv` (in the private rights store, ADR-0006). See
`docs/process/review-checklist.md`.
