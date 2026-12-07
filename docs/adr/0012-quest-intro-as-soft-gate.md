# ADR-0012: A short "quest" intro as a soft gate in front of the site

- **Status:** Proposed
- **Date:** 2026-12-07
- **Deciders:** Project team (three members)
- **Source:** Idea from Mario, 2026-12-07 (team chat)

## Context

In the talk shown in the "Why it works" video, Prof. Jana-Verena Gerhart moved
sideways across the stage. Each position stood for a pitch. The audience was
conditioned to sing along and to hit the pitch from her movements. It worked.
This is a small, clear model of leadership as a shared, live practice: one
person leads, the group listens, adapts and follows.

The idea: carry this model into the site itself. A visitor solves a short quest
first, and only then the site opens. This fits CuePoint's message ("experienced,
not just discussed"), makes people curious and is unique. It also has risks:
visitors are mostly busy decision makers, many on phones and in offices where
sound is off, and some cannot use a pointer or hear sound.

## Decision

Build the quest as a **soft gate**, not a hard gate, and start with a **choice**.

- **Choice first: Access or Experience.** The first screen offers two equal
  buttons. "Access" opens the site at once. "Experience" starts the quest. The
  visitor decides, which is itself a small taste of the CuePoint idea. Both are
  reachable by keyboard and screen reader; "Access" is the first in tab order.
  Without JavaScript the site is simply open (Access).
- **The quest stays reachable.** After choosing Access, a small link ("Try the
  experience") stays available, so the quest is never lost.
- **Always skippable.** A visible "Skip" button from the first second of the
  quest. Nobody is locked out.
- **Content stays in the page.** The quest is an overlay on top of the normal
  HTML. Text, headings and links remain in the DOM for search engines, screen
  readers and users without JavaScript.
- **Short and easy.** Target: under 30 seconds, one try is enough, generous
  tolerance. Failing never blocks; after two misses the quest offers "Open the
  site" or solves itself.
- **Call and response on a stage.** The quest shows a simple horizontal
  "stage" with four positions, left to right, each with its own tone, like the
  positions in the talk. The site plays a short sequence of two or three tones
  (the call), a small figure jumps to each position as it sounds. The visitor
  repeats it by clicking or tapping the positions (the response). Success opens
  the site with a short transition. Tones come from the Web Audio API, no
  library. Call and response is how jazz musicians listen and follow, and it
  mirrors leading and following.
- **No singing, no microphone.** The visitor only clicks or taps. No
  permission prompt, no pitch detection.
- **Context stays the stage.** We keep the sideways positions of the talk and do
  not turn the quest into a generic instrument (for example four bass strings).
  Bass may appear as a sound or a small detail, but not as the main metaphor.
- **Sound-off fallback.** A visual cue (position, colour, height) carries the
  same information, so the quest also works on mute.
- **Remember the choice and the result only for the session** (`sessionStorage`), so it does
  not appear again on every reload. No cookies, no tracking, no data leaves the
  browser.
- **Respect `prefers-reduced-motion`.** With it set, the quest is skipped or
  shown as a static, simple version.
- **Rights first (ADR-0003).** Any footage of the talk used in the quest needs
  documented clearance of Jana and the venue. The quest itself does not need
  the footage.
- Text goes in `content/site.ts`; colours from `app/globals.css`; no new
  dependencies.

## Alternatives considered

- **Hard gate** (site opens only after solving) – strongest effect, but it
  blocks users who cannot play (no sound, no pointer, screen reader), hurts
  search visibility, raises the bounce rate and contradicts "Accessible to
  everyone". Rejected.
- **Quest as an optional section** further down the page – safe, but few
  people would find it and the "makes you curious" effect is lost. Kept as the
  fallback if the team finds the soft gate too intrusive.
- **No quest** – the status quo. Safe, but the site then talks about
  experience instead of offering one.

## Consequences

- **Positive:** The site demonstrates the product. Memorable and distinctive.
  Static export is unaffected (client-side only).
- **Negative:** More front-end code to build, test and keep accessible. Some
  visitors will find it annoying even when skippable. Needs testing on phones,
  Firefox and Safari (audio unlock requires a user gesture).
- **Open:** Real-user feedback is needed. After a trial period on the test
  stage (ADR-0011) the team decides: keep, shorten, or drop.
- **Negative:** The choice screen is one extra click for everyone. Most
  visitors will probably pick "Access", so the teaser for "Experience" must be
  inviting (short line, clear picture, no pressure).
- **Open:** Whether to show it only on the first visit or on every new session.
- **Open:** Rights clearance for footage, if any is used.

## Next steps

1. Team review of this ADR (PR, not merged by the author).
2. Small prototype on a branch: one screen, four positions, a sequence of
   three tones, skip button.
3. Test on the stage with a few people from outside the project.
