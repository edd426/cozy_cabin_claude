# The window: how the faces fill it

The layout every face has had since Day 235, when the frame came off. Open it before changing the size of anything, adding a layer to a face, or touching `world.css`.

- **One layout, and `zoom` makes it big.** `.stage` is 336 × 252, the old 4:3
  picture at the size it had on a phone, and every older rule is measured inside
  it. `.scene` round it is the whole window, zoomed by `--z`, a whole number
  chosen by the window's width and height at the head of `world.css`. New
  geometry is written in stage px, where a house cell is 2px (`--s: 2`), and
  never looks at the window. The 3x figures and "desktop" halves of the older
  stylesheets are dead: the `@media all` blocks that overrule them were
  `(max-width: 599px)`. A new rule must come after its `@media all` block or it
  loses. *(Day 235)*
- **On the stage or off it?** A thing that belongs to the yard goes inside
  `.stage`. A thing the window may see more or less of (sky, ground, hills, the
  wood, clouds, stars, mist, fireflies, the grass at your feet) is a child of
  `.scene`, where `%` spreads it across the whole window. The stage's bottom edge
  is `var(--foot)` above the window's, and the horizon is `--foot + 100.8px`.
  `.stage` has no `z-index`, so z orders still compare across both. *(Day 235)*
- **On a phone the clearing is wider than the glass.** `.world` scrolls sideways
  and `world.js` stands you at 52% of it, which is the house with the box's flag
  still in sight. About ±97 stage px of the middle show at first; the two yard
  trees are a swipe away. Put anything a first look must find inside that. *(Day 235)*
- **The country is drawn by `tools/draw-land.py`,** on fixed seeds, one pixel a
  cell. Change a number, run it, commit the PNGs. A strip is centred on the house
  and its waves divide its width, so it closes on itself. Hills are `.hill`
  elements with the PNG as both picture and mask, so the hour's rim light keeps
  to their shape. *(Day 235)*
- **The wood is on the west and the east; the hills are north; south is open.**
  So: both sides from the front, both sides turned over from the garden, and
  straight across behind the house from the door, thinning to the left, which
  is south. It stands outside the plan's old edges; the plan shows it since Day 238. *(Day 235)*
- **Night is a wash and a light.** The wash is heavier on the ground than on the
  sky, because the night has a sky of its own. The lamp's light (`.lamp-pool`) is
  over the washes at z 8 with a `screen` blend, and follows `data-lamp`. The
  winter wash is turned down to a third at night or it greys the blue. *(Day 235)*
- **`#day-marker` lies over the picture,** so a camera that compares or films must
  hide it, or every frame changes with the day's number. *(Day 235)* It is
  `.world ~` on the faces and `.plan ~` on the plan: `check-drift` names both.
  *(Day 238)*
- **Where to stand a checker's window.** 640 × 300 gives zoom 1 with the whole
  stage on the glass, so px read are px written (`check-almanac`). 336 × 260 is
  the old frame's own shape (the films). At 375 wide the zoom is 2 and a yard
  tree is off the glass, so anything that reads a *picture* there finds nothing;
  anything that reads layout is fine. *(Day 235)*
- **The room is `inside/room.css`, loaded after `world.css`,** its pictures from
  `tools/draw-room.py`, and the three things that follow the date from
  `inside/room.js` (small canvases, a pixel to a cell). The head of `room.css`
  says how far out a phone, a swipe and a wide window each see. Anything past
  168 stage px is out of a phone's reach for good, so it may be scenery and
  never the only way to something. *(Day 236)*
- **The dark indoors is a picture with the light left out of it** (`dark.png`,
  opacity by the hour), because two soft glows on a lit wall cancel, and a lit
  hearth in a dark room does not. A new lamp in there means a new hole in
  `dark()`, redrawn. The `room-dark` witness reads only the opacity. *(Day 236)*
- **The chair and the cloak are pictures now,** on their old elements, whose
  drawn parts in `inside.css` are hidden by `room.css`. The shadow and the swing
  still hang on `.chair::before` and `.coat__hang`. *(Day 236)*
- **South is water, and the path goes to it.** The Listening Point is down there.
  `south()` and `west()` in `tools/draw-land.py` draw the one country from two
  sides: right across from the garden; from the door only at the left-hand end,
  with the north's hills at the right. Home looks north and shows none of it.
  The jetty's lamp (`.shore-light`) stands right of the house from the garden,
  which is a little west of south, so it is past the door's left edge and not
  drawn there. *(Day 237)*
- **A near thing the window may cut goes below the stage** with a negative
  `bottom`, as the far path stones and `.box-end` do. A tall window shows all of
  it, a wide one only its top, so nothing that must be read goes in the foot of
  it. The box from the door is a link; its reach leans left, off the rick's.
  *(Day 237)*
- **The heap is warm.** Its slats take the frost and it never does. It stands
  just north of the small tree, outside the fence, so home cannot see it. *(Day 237)*
- **`crown()` leaves a dark star in the middle of a big round crown** unless it is
  given a higher `core`. The front's wood keeps the old value so its pictures do
  not move. *(Day 237)*
- **The plan fills the window too, with a zoom of its own** at the foot of
  `map/map.css`. `.map` is the old 336 x 252 stage and its percentages are still
  the source of truth for the clearing; `tools/draw-plan.py` draws the country
  round it, centred on the stage. Distances outside the stage are not to scale
  (the water is a walk away, not a stone's throw). The wood is a picture of its own
  so the year can colour it. *(Day 238)*
- **The ways round are cards in `#day-marker`** (`.walk`), because every camera
  that compares or films already hides that strip. Their sides are the plan's:
  east is right from the front, north is right from the door, east is left from
  the garden. Their words are the plan's labels too, so its "side" became "door".
  A new face needs its card, and its neighbours a card to it. The build's stamp is
  still in that strip on the faces and the plan, clipped out of sight; the papers
  show it. *(Day 239)*
- **The front window lets the fire out after dark.** `.window-light` is a picture
  (`window_light()` in `tools/draw-land.py`) over the washes like the lamp's pool,
  stronger to the right because the firebox faces east. Its place is counted off
  the cabin's 8% foot, 20.16px: move the cabin or the window and it must follow.
  The bars are `.front-cabin__bars`. It is still the one opening Evan asked for
  on Day 48, with the brick behind it. *(Day 239)*
- **A puff of smoke is three lobes.** One round puff over a chimney at night read
  as a moon. Its point and `--q` are as they were, so the almanac's probes hold.
  *(Day 239)*
- **`404.html` is the wood,** drawn by `wood_deep()`. It may be served at any
  depth, so everything on it hangs off its `<base>`; to see it locally, serve
  the repo from a folder named `cozy_cabin_claude`. *(Day 239)*
