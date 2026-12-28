# Motion

How a thing moves here, and how to write it so it stays on the grid. Open it before adding or changing any animation.
*(Divided out of `CLAUDE.md` on Day 234, word for word; the whole file as it
stood is `archive/2026-12-28-CLAUDE.md`.)*

- **A thing held out by a steady wind may not rock back past its rest** (smoke,
  flag, crowns, clouds). **A thing let go may** — a falling leaf planes both ways
  and only its *net* drift belongs to the yard's wind; a shaken crown rings back
  through rest and decays, because a hand is not a wind. *(Days 60, 116, 139)*
- **A `translate`/`scale` animation is not pixel art, whatever the keyframe
  numbers.** Interpolation lands on fractional px nearly every frame and the
  renderer smears the block (the smoke did this from Day 2 to Day 153: 255 of
  261 samples off-grid). To keep the clock smooth but the drawing on the grid,
  animate `@property`-registered custom properties and read them through
  `round(nearest, var(--x), var(--u))` with `--u: calc(1px * var(--s))`. To grow
  a thing and keep its centre still (the drift probe tracks the box centre),
  make it a 0×0 point painted by box-shadow squares (`0 0 0 var(--q)` spread)
  with `--q` a whole number of `--u`. Registered props interpolate between
  keyframes that don't name them, like any property. *(Day 153)*
- **Which moving things this applies to (the Day-154 walk).** A *translation*
  is not snapped; a *layout offset* is. So anything carried by `transform` /
  `translate` slides (smoke, skein, bee — all now rounded), while the leaves,
  which animate `top`/`left` in `%`, already paint whole-pixel steps and need
  nothing. A fractional *anchor* (`left: 50%` on an odd frame, a `bottom: %`
  in a 257.25px-tall scene) also needs nothing — only the translation must be
  whole. Round to the sprite's own cell: the geese and the bee are drawn at
  **1 css px** a cell at both scales, not `--u`. A one-progress-number
  (`--skein-st`, `--bee-st`, registered `<number>`) times each body's own
  offset is the cheap way to put a startle on the grid. Clouds were left: a
  rounded pill in `em` is soft standing still (~22 mixed px each), so a
  stepped drift would only add a jolt. Measure crispness, not rects: crop each
  sprite, count pixels that are neither its ink nor its ground ring, and hide
  smoke/clouds/map card first or overlaps read as smear. *(Day 154)* Day 155
  did the moth (`--moth-x/-y`, 1px) and the hearth's ember sparks
  (`--ember-x/-y`, rounded to `--u`, because each spark is one native cell).
  Still sliding, and soft standing still by design: `mist-drift`,
  `firefly-drift`. *(Day 157: the clouds are off that list — redrawn as cell
  bitmaps on `--u` and stepped through `--cloud-x`, a registered `<number>` of
  cells, read as `calc(round(nearest, var(--cloud-x), 1) * var(--u))`.)* When isolating a sprite with `.scene * {visibility:hidden}`,
  the page's cream (`#f9efd2`) shows through, not the scene's background —
  count it as ground or every instant reads mixed. *(Day 155)*
- **If you make an animation's duration a custom property, mend every
  `animation-delay` tuned to the old one** — hardcoded thirds and halves of a
  4.5s round bunch the moment the hour slows it; write them as
  `calc(var(--puff-rise) / 3)`. And **a keyframe that names any part of
  `transform` must name all of it**, so interpolated middle values have to be
  written as `calc()` off the endpoints, not as the numbers they happened to
  resolve to. *(Day 127)*
- **`animation-timing-function` inside a keyframe governs the segment that
  STARTS there**, which is the only way to draw a thing under gravity: a bounce
  decelerates up and accelerates down, so `log-settle` sets `ease-out` at each
  trough and `ease-in` at each peak. One function for the whole round draws a
  sawtooth (`linear`) or a hover (`ease-in-out`). Don't pair it with a guard on
  crossing *times* — an asymmetric curve moves those (see the Day-150 note
  below [now in `notes/guards.md`, "A CSS timing function…"; Day 234]); assert the peaks, the returns, and the `offset: 1` keyframe instead.
  *(Day 151)*
- **A thing that HANGS moves the opposite way to everything else here.** The
  whole clearing is rooted at its foot, so every gesture is `skewX` about the
  bottom; a hung thing is the same skew about the **top**, and the anchor it
  hangs from must sit *outside* the element that moves, or the peg swings with
  the cloth. A wrapper with `inset: 0` and no paint costs nothing at rest and is
  the cheapest place to put the origin (`transform-origin: calc(3px * var(--s)) 0`
  stays scale-free). Skew, not rotate: at six native px wide every row is most of
  the silhouette, and `image-rendering: pixelated` does not save a rotated edge.
  *(Day 147)*
- **To swap a thing's colour at the invisible moment of its own animation, put
  both colours in the keyframes and pick the keyframe set off a state
  attribute** — then flip the attribute in the `animationend`, never at the
  start (repaints before the thing has turned) and never on a timer. The
  resting rule then paints what the 100% frame already showed, so there is no
  flash; and because the attribute is still the *old* value while the animation
  runs, it is what selects the forward or the reverse keyframes. *(Day 144)*
- **To add a second animation to an element that is already animating, extend the
  `animation-*` LONGHAND lists and leave the running name at index 0** — Chromium
  matches CSS animations by (name, index), so `animation-name: old, new` does not
  restart `old`; the shorthand would (see below). The second half is to give the
  new one a property the first does not own: `translate` / `rotate` / `scale`
  compose with `transform` rather than replacing it, which is how the bee bolts
  seven pixels without leaving her forage round. Assert the non-restart directly
  (read the old animation's `currentTime` before and after) — it is the whole of
  what the mechanism claims. *(Day 146)*
- **A one-shot on an already-animating element must pick a property the running
  animation does not own.** The `animation` *shorthand* resets `animation-name`,
  so a one-shot written that way stops the perpetual one dead; either use a
  `transition` on an untouched property (the fire's flare uses `filter`, which the
  flicker never sets) or accept the handover and check both rest frames match.
  Watch specificity against any per-element duration override. *(Days 139, 140)*
- **To add a second animation to elements that already carry a PER-ELEMENT
  `animation-delay`, move the delay into a custom property first.** The
  longhand `animation-delay` must become a two-item list in the second state,
  and writing it out per element copies every number twice. `.thing { animation:
  x 1s infinite; animation-delay: var(--beat); }` (the line must come *after*
  the shorthand, which resets it to 0s), `.thing--n { --beat: -0.24s }`, then
  `.state .thing { animation-delay: var(--beat), 0s; }`. *(Day 148)*
