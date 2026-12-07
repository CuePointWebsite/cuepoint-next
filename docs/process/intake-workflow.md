# Intake workflow

```
Contributor            Maintainer                         Repository
-----------            ----------                         ----------
01_drop-here/  ──►  02_in-review/  ──► rights review ──►  public/media/ + content/site.ts
(new folder)            │                  │
                        │                  ├─ cleared ──► 03_accepted/
                        └─ questions ◄─────┴─ unclear ──► 04_on-hold-or-rejected/
```

## For contributors

1. Copy `01_drop-here/_TEMPLATE_submission` and rename the copy to
   `YYYY-MM-DD_lastname_short-title` (e.g. `2026-12-14_jullander_bio-and-portrait`).
2. Put your files in the folder.
3. Fill in `submission.yml` (one entry per file). Be honest and specific; it is
   what lets us use your material.
4. Do **not** put signed forms or contracts in your folder; send them to a
   maintainer, who stores them in the private rights store.
5. Notify a maintainer. Do not edit the folder afterwards; make a new one for
   corrections.

## For maintainers

1. Move the folder to `02_in-review/`.
2. Run the review checklist (`review-checklist.md`).
3. Outcome:
   - **cleared:** prepare web files (`public/media/...` or text in `content/site.ts`), add rows to
     `register.csv` in the private rights store, open a pull request, move the folder to
     `03_accepted/`.
   - **unclear:** set `needs-clarification`, ask the contributor, move to
     `04_on-hold-or-rejected/`.
   - **blocked:** set `blocked`, tell the contributor, move to
     `04_on-hold-or-rejected/`.
4. Keep accepted originals in `03_accepted/` until an archive is chosen
   (ADR-0005). Never delete the only copy of an original.
