# What to check before merging

GitHub checks the build automatically. A person checks the look.

## Quick check (every PR)

Run `npm run build` then `npm run preview` (or `npm run dev`), and look at the
changed section on **desktop, tablet and phone** (in the browser: right-click →
Inspect → device toolbar; widths 1440, 810, 390).

## Full check (bigger changes)

- Header links scroll to the right section. Mobile menu opens, closes (also
  with Esc) and closes after a click on a link.
- "Start a conversation" opens an email to contact@cue-point.se.
- Videos: play, pause, drag the progress bar; only one plays at a time; at the
  end the poster comes back.
- Topics open and close.
- Berlin Science Week: YouTube loads only after the click.
- Keyboard: Tab through the page – you always see where you are.
- Chrome DevTools → Lighthouse: Performance, Accessibility, SEO should be 90+.
