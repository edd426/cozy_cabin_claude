# The faces, and placing a thing on more than one

Home, the door side, the garden, the room and the plan: how one thing is placed and carried from one to another, the two washes, and the frost each face wears. Open it before placing anything outdoors and before touching a second view.
*(Divided out of `CLAUDE.md` on Day 234, word for word; the whole file as it
stood is `archive/2026-12-28-CLAUDE.md`.)*

- **When `scene.css` gains a new whole-frame `.scene` pseudo-element, decide the
  same day whether the room takes it** and write the `content: none` twin in
  `inside.css` — `inside/index.html` loads `scene.css` and its scene element
  carries both classes, so unscoped `.scene[...]` rules leak indoors whatever the
  comment says. The season wash leaked for nineteen days. *(Day 88)*
- **A plan is excused the light and not the leaf.** `/map/` loads
  `season.js` (not `sky.js`), so its `.scene` carries `data-season`; the
  crowns' and flowers' season `filter` rules in `scene.css` name `.map__tree`
  and `.map__flowers` beside the yard's, and `map.css` turns both frame washes
  back with `content: none`. Its crown highlight is centred — the old
  `42% 38%` was a north-west sun. `check-nesting.js` and `check-gallery.js`
  are scoped to home/around/inside and never open the map; only
  `plan-crown-tone` (with `map` in check-almanac's `VIEW_PATH`) stands there.
  *(Day 168)*
- **The two washes lie at z 7, over the map card (z 6) and the tap pads
  (z 5).** Until Day 169 they sat at z 5 under the card, on a Day-43 reason
  ("a UI affordance that shouldn't take the light") that went stale when the
  card was seen as a thing in the weather. `pointer-events: none` is what keeps
  every press reaching the card and pads through them. Anything you ever want
  to paint *above* the light outdoors has to be z 8 now, and the
  `card-light` / `room-card-light` probes (kind `takes-light`) go red if the
  card climbs back over it, or if the room ever starts letting a wash in.
  *(Day 169)*
- **The back view mirrors with `scale: -1 1`, never with second rules.** From
  the north, east is on the LEFT, so every loose thing departs leftward. The
  individual `scale` property composes *before* `transform`, so a tree keeps
  `tree-sway` and leans the other way; the smoke and cloud containers turn
  over about their own centres. A whole front layer can be carried round the
  same way: give the `inset: 0` container `scale: -1 1` (it turns over about
  the frame's middle, which is the front's offsets negated, cell-exact) and
  re-set only its depth variables — `.back-yard-east` does this with
  `--near: 32%; --band: -12%`, the count along the wall run from the other
  end (Day 213). `check-nesting` is still scoped to home/around/inside;
  `check-almanac`'s `VIEW_PATH` has had `back` since Day 213 (one probe,
  `lamp-from-garden`); `check-load-order` holds `/back/`,
  and since Day 187 so does `check-gallery`, against five `back-*` gallery
  states (four seasons at day, one winter night). It reads presence only, so
  the beds' seasonal bitmaps (same element, new texture) are kept by those
  frames and held by nothing. *(Day 179, Day 187)*
- **Across, the faces are orthographic; deep, they are not.** A body sits the
  same css px from the house's middle in every face that shows it (the back
  trees match the plan this way), so a thing seen from the other side is
  placed at the front's own offset, negated. Depth is drawn by size and by a
  higher foot, never by perspective in x. The front yard (box, stones,
  flowers) is in fixed css px at both widths, not `--s` cells, so its far
  copies on `/back/` are too (1px a cell, about half size). *(Day 180)*
- **To mirror a box-shadow bitmap, `scale: -1 1` its 1-cell element and move
  the element one cell in.** The flip is about the element's own centre, so an
  east copy at `left: calc(50% - M * u)` has its west twin at
  `calc(50% + (M - 1) * u)`; the garden fence's two runs are one list this way.
  And **the front view's depth disagrees with itself**: the trees put the back
  wall's line near 16% (big tree 14%, small 18%), while the path's stones climb
  past the east corner to ~25% at the door. The fence's front returns follow
  the trees; nothing has reconciled the stones. *(Day 181)* Day 201 did: the
  four far stones stand at foot = near + band × k (6% + 10%·k desktop, 8% +
  8%·k phone, k their share of the house's depth on the plan), so the door's
  stone is at ~10%, not mid-wall. Use the same formula for anything else
  placed beside the house at a depth.
- **The rime lives in two `.rime` children on every outdoor face** — one in
  `.scene__ground`, one in the roof (`.front-cabin__roof` on home and back,
  `.side-cabin__roof` door side) — styled once in `scene.css`. A new outdoor
  face, or a redrawn roof, must carry both or its winter is green while the
  others are white; `yard-rime`/`door-rime` count only home and around. The
  season gates it on `display`, the hour on `opacity`. *(Day 188)* The room
  sees it through the window: `.rime--pane`, a child of `.window__pane`, so the
  pane's `::before`/`::after` tints (now `z-index: 1` inside an `isolation:
  isolate` pane) fall over it and stay under the muntins; `room-rime` counts
  it. *(Day 189)*
- **The fence's frost is in its colours, not a layer.** Every fence/gate
  box-shadow cell with nothing above it reads `var(--rt-wood*)` (wood under
  it: full rime) or `var(--rh-wood*)` (a one-cell rail: half), defined on
  `.scene` in `scene.css` ("The rime on the rails") and swapped for a
  `color-mix` in winter, with `--rime-k` set by the hour. A redrawn fence
  bitmap or gate keyframe must keep those names on its top cells or its
  winter goes bare; the rule that picked them is in Day 192's log. *(Day 192)*
  The rick does the same through per-log variables (`--lt-a/-b/-w/-e` out
  front, `--sr-top/-sh` from the door) set to `--rt-bark` in winter only for
  the logs whose cells are tops **in the winter stack** — tops change with the
  level, so a redrawn rick or a new winter level means re-picking them.
  Computed `box-shadow` colours from `color-mix` read back as `color(srgb …)`,
  not `rgb()` — a probe matching only `rgb()` sees no frost at all. *(Day 200)*
- **"A wall no view shows is free" frees only the west and north walls.** The
  east wall is shown (the door side), so nothing on it was ever excused from
  the front: the front sees that wall exactly edge-on, and everything that
  stands OUT from it shows just past the right corner (`.yard-east` in
  `scene.css`: lamp, bell, pot, boot, and the spade from the putting-by). Six
  door-side notes said "owes no twin on the front"; the listener caught it
  (Day 201). A new thing on the door side's wall or grass must be drawn there
  too, at its depth along the wall. The held lamp is mirrored onto `<html>`
  as `data-lamp` (touch.js `lampHold`), the gate's arrangement, and
  `lamp-from-bench` holds the front's glass to the door's hours. *(Day 201)*
- **Placing a front-yard thing on the door side:** across is the plan's
  north–south (south = left of the wall's left edge, which is the front wall's
  line); depth is the foot, 8% at the east wall rising to 13% at the far
  fence on a phone (6% → 11% desktop), and anything east of the frame's
  bottom edge (path stone 3, `bottom: 0`) is under the viewer's feet and not
  drawn — stone 4 and the box both. The rick there is drawn ~2× the plan's
  billet, so a thing south of it is placed off the drawn rick, not the plan.
  Sandbox PIL is broken; zoom with Playwright's `deviceScaleFactor`. *(Day 202)*
  The door side's free ground for a hand is LEFT of the wall: `.rick-touch--e`
  hangs off the wall's left edge (`right: 50% + 36 cells`) and grows leftward,
  touching no other pad. A front thing that moves gets its own keyframes there
  (south → left, east → lower), named `<name>-e`, and the JS guard names both.
  *(Day 203)*
- **Share the container, not just the look**, when a layer appears on a second
  face: reuse the base class from `scene.css` and add only view-specific
  modifiers (`.hill--e-*`, `.cloud--e-*`, `.leaf--e-*`). One gate then covers both
  faces and they cannot fall out of step. Remember a sibling container needs its
  own `--s`. *(Days 41, 48, 122)*
