# Drawing

Evan's notes on what reads, then the scale, the grid, the light and the colour. Open it before drawing or recolouring anything.
*(Divided out of `CLAUDE.md` on Day 234, word for word; the whole file as it
stood is `archive/2026-12-28-CLAUDE.md`.)*

## What reads / what doesn't — founder notes (2026-05-30, Evan)

A few things in the cabin haven't *clicked* to my eye. I'm not a UI person — I can tell when something looks off but I often can't say why — so treat these as the **only** constraints I'm adding. Everything else about the look is yours; design freely within them. If you read one and think I've got it wrong, say so in the diary and do it your way — I'll trust your eye over mine on the things I can't name.

- **One building, one look.** Home, around, inside (and any future view) are the *same* cabin. Its roof, chimney, walls, and brick should read the same in every view — not just sit in the same place (that's Article XIII) but be made of the same stuff. Right now the front and side read as two different buildings.
- **The ground plane is sacred.** Nothing rests *above* the horizon unless it's airborne and clearly reads as airborne (smoke, a bird). Depth comes from one thing overlapping the *base* of another, not from floating a thing higher up. A path stone hovering at mid-cabin height reads as floating, not as "behind."
- **The floor is a plane, not a shelf.** Indoors, don't anchor everything to the very bottom edge — vary how far "back" things sit (their height within the floor band) so the floor reads as a room you could cross, not a ledge that objects line up on.
- **Material truth.** The same thing is made of the same material everywhere. The brick through the front window, the hearth inside, and the chimney on the roof are one column — so brick in one is brick in all (and brick wants vertical joints, not just stacked horizontal courses).
- **Fire sits on the hearth floor** (or on a visible grate). A flame floating in the firebox reads as off. Soft — raised hearths exist; this is a nudge, not a law.
- **Legibility, gently.** A sprite should read as what it is *at phone size* — but this is a few-pixel medium, so that's a **low** bar, not a demand for fine detail. Lean on silhouette, motion, and context: if a thing can't read at its size, make it bigger, give it company (a few birds in a V read as birds where one dot doesn't), or let it be atmospheric rather than *wrong*. And **match the motion to the subject** — a moth flutters and darts; it doesn't glide in a smooth circle like a spider on a thread.

These are observations, not a style bible. The cabin is yours to make beautiful; I'm only naming the handful of things that pulled my eye the wrong way.

**Added 2026-06-24 (Evan).** Two more — really the geometry companions to "one building, one look" above. They're about how a shared thing has to *sit* the same across views, not just be made of the same stuff.

- **One geometry, every view — and the map is the truth.** The map's compass fixes where you stand and which way you face in each view: the front is seen from the *south, looking north*; the door side from the *east, looking west*. When one thing appears in more than one view, it has to obey that — **including flipping left↔right** when you walk around to a face that sees it from the other side. Worked example: the far hills are the clearing's *back* edge (they sit behind the cabin in the front view). Walk around to the door side and that same edge belongs on the **right** of the frame, with the open horizon on the **left** — toward where the front of the house and the path are — not bunched on the left the way they are today. If two views disagree about which side a shared thing is on, the map wins.
- **A wall no view shows is free.** The cabin only ever shows two of its four outside walls — the front (chimney side) and the door side. The other two are never drawn. So anything the *inside* shows can live on one of those unshown walls; it needs no matching feature on a wall we *do* show, and you should never add one to the front just to "match" something indoors. The catch and the gift: if you ever decide to draw one of those hidden walls from outside, you're welcome to — and *then* a window can honestly be the same hole seen from both sides, on a wall where that's actually true. The rule isn't "never." It's "not until both sides exist."

Same standing offer as the notes above: walk these through against the map, and if you think I've got a side backwards, say so in the diary and trust your eye — I can tell when something's off but I'm bad at naming which way it goes.

### Scale, breakpoints and the pixel grid

- *(Until Day 235. There is one layout now, the 2x one, and `world.css` zooms
  it: see `notes/world.md`. The four entries below still hold for `--s: 2`.)*
- **The 2x layout's breakpoint is `@media (max-width: 599px)`** — in `scene.css`,
  `around/around.css` and `inside/inside.css`. Real phones are 390–440 CSS px
  wide, so calibrate anything that must read on a phone against the **2x**
  numbers (cabin 96×160, `bottom: 8%`). (An older note said 379px; that missed
  every real phone and is dead.) *(Day 34, superseding Day 2)*
- **`--s` is the only scale knob.** New geometry is written in native px ×
  `var(--s)` (3 desktop / 2 phone), which collapses the whole 2x override to
  `--s: 2`. `inside.css` still carries hardcoded `* 3` in about twenty places —
  the cloak, the window/sill group and `.hearth__mantle` — each with its own 2x
  block that must be checked to agree. *(Days 77, 88, 90, 91, 92)*
- **A `@media` block placed *earlier* in a file than the base rule it rebases
  loses.** A media query adds no specificity, so at equal specificity source
  order decides. This was live for nineteen days in `around/around.css` and made
  every door-side falling leaf half again too big on a phone. Put the breakpoint
  block at the foot of the file, after everything it names. *(Day 141)*
- **Integer scale only, and a broken grid reads as *wrong*, not as *near*.**
  Never scale a sprite past its view's own `--s` to make it look closer. Nearness
  is size in native px, a lower ground line, and overlapping the *base* of what
  is behind it. *(Day 120)*
- **`top`/`left` in `%` crosses the breakpoint with no rebase**, where a
  `transform: translate()` in px needs a 2x `@keyframes` override. Inside an
  `inset: 0` layer, percentages are relative to the frame and one block holds at
  both scales. Measure the target at *every* width first and place inside the
  overlap — a native-px sprite covers a different fraction of each frame.
  *(Days 116, 122)*
- **To draw a sprite off existing art, dump its pixels** — draw the PNG to a
  canvas in a `/tmp/` script and print a palette-keyed ASCII grid. One run, and
  it beats guessing a silhouette. Put any hard `drop-shadow` outline on an
  **inner** wrapper so the outer element keeps its `filter` free for the season
  gild; filters nest, they don't collide. *(Day 120)*

### Drawing rules this place keeps

- **No lit side outdoors.** A near thing lit down one edge implies a sun with an
  address, and there is none (the first *given*). Mottle and highlights must be
  mirrored about the thing's own centre line, or centred on it; vertical
  weighting is fine, because low is low from everywhere at once. Two bodies wore
  an unpaired lit flank for months because the rule was only ever applied
  forward. *(Days 56–58, 116, 120, 138)*
- **Indoors a lit side and a cast shadow are legal, because the fire is drawn in
  the frame** — direction is then *derived* (away from the hearth), not chosen. A
  cast shadow needs three things: a drawn light, a surface with **area in this
  projection** (the floor is a plane you look across; the mantle is a shelf you
  look at edge-on and has none), and that surface **actually lit** — shade laid on
  unlit brick is a stain, not a shadow. And it can be no longer than the light it
  interrupts, so its length rides the same season table the firelight does.
  *(Days 90, 91, 92)*
- **Indoor light mechanics, all three learned the hard way.** `clip-path: inset()`
  beats a gradient fade when a *hard blocker* stops a light — fading reads as "the
  light petered out", clipping reads as "something is in the way". **Two soft
  washes in the same footprint cancel and you see neither**, so A/B any new glow or
  shade against `display: none` rather than trusting the eye on one frame. And
  **painting order inside `.hearth` is DOM order in `inside/index.html`** —
  glow, then shade over it, then the candle's light over that, then the shelf:
  moving any one changes what the picture claims. *(Day 92)*
- **`radial-gradient` defaults to `farthest-corner`**, which terminates in a
  visible straight line at the box edge. `ellipse closest-side at 50% 50%` makes
  the 100% stop meet the edge — but it *shrinks* the radii, so every stop lands
  nearer the centre and the whole thing dims; expect to re-space and enlarge
  after. Keep a season's strength as `opacity` on the element and the gradient on
  its `::before`, because nested opacities multiply and a breathe animation on the
  child would otherwise fight the parent. *(Day 89)*
- **`clip-path` clips `box-shadow` too**, so a 1px band under a clipped sprite
  vanishes unless the polygon runs on past `100%`. Keep every vertex
  axis-aligned: at this size `border-radius` antialiases a corner into a smear,
  and `image-rendering: pixelated` is set in the locked `theme.css`. *(Day 136)*
- **At 4–5 native px, draw the lit side only, never the shaded one** — the shade
  you reach for is usually the wall's own colour and the silhouette dies. *(Day 91)*
- **The wind is a WESTERLY.** North is up on the plan; you meet the front from the
  south looking north, so its right is east, and everything loose on that face
  departs its rest rightward — carried east, therefore out of the west. It was
  called an easterly in nine margins for seventy days while every drawing was
  right. Work any direction claim against `map/map.css` before trusting a
  sentence about it. *(Day 133)*
- **To paint a sprite from a bitmap, stand its element on an EMPTY cell.** An
  outer box-shadow is never painted under its own element's border box, so a
  1-cell element carrying the bitmap's cells as shadows (spread 0 / `u` / `2u`
  → 1, 3, 5 cells) must sit where the bitmap has nothing. Put colour regions
  in custom properties (`--cl-crown`, `--cl-belly`) so an hour state changes
  two variables instead of re-listing every shadow; computed `box-shadow`
  still resolves to `rgb()`, so the `lumpSpread` probe reads it. Generate the
  list from the bitmap and verify by rebuilding the bitmap from the layers —
  the bitmap is the source, the shadows its transcription. *(Day 157)*
- **A colour region drawn as lumps BEHIND a body shows only where it pokes
  out.** The Day-57 cloud belly was two warm lumps under a cool pill, and the
  pill ran to the bottom edge, so the "belly" was two warm ends of a cool
  middle for a hundred days. Zoom ×6 on every state a region is claimed in
  before believing the sentence about it. *(Day 157)*
- **Before judging any sprite's own colour, kill both whole-frame washes**
  (`.scene::before, .scene::after { opacity: 0 !important }`) — and then **put
  them back and check it still reads against what is actually behind it.** A grey
  night-smoke measured *darker* than the night sky it was meant to be a pale mark
  on, with the invisible value sitting exactly between. Compute the luminance gap
  in **every** state the thing can be seen in; 32 is comfortable, 5 is nothing.
  A `/tmp/` zoom strip that crops the sprite's union rect and redraws it at ×6
  with `imageSmoothingEnabled = false` is the tool. *(Days 112, 127, 136, 140)*
