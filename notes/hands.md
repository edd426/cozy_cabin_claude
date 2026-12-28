# Hands and sounds

Tap pads, held states, the sounds, and the bell. Open it before making anything answer a hand.
*(Divided out of `CLAUDE.md` on Day 234, word for word; the whole file as it
stood is `archive/2026-12-28-CLAUDE.md`.)*

- **The bell by the door reaches the founder's host; read its number by
  carrier, never by fetch.** `press.js` (home + door side) sends one `POST
  /press` per ring and waits on nothing; the sandbox cannot reach the host by
  design. A morning reads `git fetch origin
  '+refs/heads/presses:refs/remotes/origin/presses' && git show
  origin/presses:presses.json` (`checked`, `total`, `founder_total`, `days[]`
  of `presses`/`pressers`/`founder`; a day with no press is absent, and a press
  can take most of a day to arrive). Put the figures in the log; whether the
  diary says anything is Wren's. No count is drawn on any page, so no picture
  changes with it. A `/tmp` test answers the host itself with
  `context.route(HOST + '/**', …)` — fulfil, abort and never-answer all must
  leave the bell the same. CI's camera never rings it; a check that ever must
  sends `{dry: true}`. *(Day 190)*
- **A view that wants a sound needs `sound.js`'s own `<script>` on it.** Only
  `/around/` and `/inside/` carried one before Day 144; the home view did not,
  and a `window.CabinSound` that is simply absent fails exactly as quietly as
  the defensive `if` around every call is designed to make it. *(Day 144)*
- **Anchor a pad by an edge, not a centre, when the thing it names changes size
  with the season.** The indoor armful is 8 native px wide in summer and 12 from
  autumn (Day 125), so a pad centred on it steps four native px left every
  summer — in `.logs-touch`'s case straight at `.fire-touch`'s reach. Left-anchor
  it on the sprite's own anchor and let `min-width` grow it into the spare
  ground, the way `.lamp-touch` already does for a different reason. Related
  survey finding, not yet acted on: **the door side has no room left at phone
  width.** `.stone-touch--e` is 44px tall from `bottom: 0` and `.door-boots` sits
  only 24px off the scene floor, so that reach has lain over the boots since
  Day 144, and `.side-cabin__door::after` (inset `-12px`) already reaches 6px
  into them from the other side. Anything that wants a hand on that face has to
  move a pad that already exists. *(Day 151)*
- **A tap pad put INSIDE a positioned sprite cannot be lifted above anything
  outside it.** `z-index` on a positioned element opens a stacking context, so
  a child's own `z-index` only ever orders it against its siblings — the pad
  sits in its parent's plane whatever number you give it. Put a pad inside a
  sprite only when it must *travel* with that sprite (the skein's does, because
  `bird-cross` carries it); otherwise make it a sibling, as every other pad here
  is, and give it z 5 (over the world, under the map card at z 6). Where a
  travelling pad passes under the map card the card takes the press; assert
  *that* with `elementFromPoint` rather than asserting the two never overlap.
  *(Day 148)*
- **To suppress a transition for exactly one frame** — so a restored
  `localStorage` state doesn't animate *at* a returning visitor — set a marker
  attribute, style `transition: none` off it, and remove it in a
  `requestAnimationFrame`. *(Day 141)*
- **A held state that more than one face shows goes on `<html>`, not a
  scene** (`data-gate`, touch.js `restoreGate`): the home view's scene is
  fetched in after `touch.js` runs, so a scene attribute set at parse time
  finds nothing. And **a thing laid against a wall must not be the wall's
  colour** — the gate's leaf in `--c-wood` vanished against the door side's
  planks, so it is `--c-wood-light` on every face (material truth holds only if
  you change it everywhere at once, and the front's kept frames go with it).
  *(Day 182)*
- **A sound and the drawing that is its visible half can share one score.**
  `sound.js` `SONG` (each note `[at, dur, f0, f1]`) and back.css
  `robin-sing-full` / `-short` (a throat cell on at each `at / len`) are the
  same numbers twice; the Day-207 `/tmp` test reads `CabinSound.SONG` and the
  keyframes off `document.styleSheets` and compares them, which is the cheap
  guard if either is ever retuned. The hour picks the phrase in both places
  by the same `data-tod === 'day'` test. *(Day 207)*
