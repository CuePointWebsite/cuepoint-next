# ADR-0005: Keep originals out of Git; publish only small web files

- **Status:** Accepted
- **Date:** 2026-12-07
- **Deciders:** Project team (three members)
- **Relates to:** `docs/media.md`

## Context

Git handles large binaries badly: the repository grows for good, clones slow
down, and history cannot be shrunk without rewriting it. GitHub rejects files
above 100 MB. The legacy site referenced about 476 MB of video. `docs/media.md`
already sets the practical limits for this site: webp images in several widths,
mp4 videos (H.264, AAC) under about 10 MB, a poster image for each video; the
Berlin Science Week video stays on YouTube.

## Decision

- **Originals** (raw video, WAV, camera files, layered files) are **never
  committed**. Per ADR-0008 they stay in the intake (`03_accepted/`) as an
  interim archive.
- **Published files** follow `docs/media.md`: images as webp in
  `public/media/img/`, videos as mp4 under about 10 MB in `public/media/video/`.
- Longer or larger video goes to YouTube (via `YouTubeFacade`) or another host;
  the choice of host is open and will get its own ADR.
- `.gitignore` excludes common original formats (`*.mov`, `*.wav`, `*.psd`,
  `media-originals/`).
- Git LFS is not adopted for now.

## Alternatives considered

- **Git LFS** – workable, but adds quota limits and tooling for contributors.
- **Everything in Git** – simple, but irreversible repository bloat.

## Consequences

- **Positive:** Small, fast repository; clear rule for contributors.
- **Negative:** Originals are not versioned with the code; archive location is
  still an open point (ADR-0008).
