# The kept pictures

What CI photographs, what each name means, and `check-drift`'s baselines. Open it before letting a baseline go, adding a view or a gallery state, or changing `scripts/screenshot.js`.
*(Divided out of `CLAUDE.md` on Day 234, word for word; the whole file as it
stood is `archive/2026-12-28-CLAUDE.md`.)*

### The record: what CI keeps, and what each name means

A commit produces **51 PNGs** (15 view + 29 state + 7 motion, counted off
the Day-187 deploy; the five `back-*` states joined that day, and `back` /
`back-phone` had already made the views 15). **Since 2026-10-03
they are not on `main`.** CI force-pushes each deploy's set to the `previews`
branch, which holds exactly one commit — the newest set, authored by
`github-actions[bot]` with the subject `ci: deploy preview for <sha>`. Read it
out to `/tmp` (the recipe is in Common commands [now `notes/sandbox.md`; Day 234] and in `daily.md` Step 2)
and the memory pass's glob becomes `ls /tmp/cabin-previews/previews/*.png`, which
still picks every kind up automatically. Filenames are unchanged.

| name | what it is |
|---|---|
| `<date>-<sha>.png` | **home, unsuffixed — the locked contract** `wait-for-deploy.sh` polls |
| `<date>-<sha>-<view>.png` | a view from `scripts/views.json` |
| `…-<view>-phone.png` | the same at 390×844 (`kind: "scene"` only) |
| `…-<view>-wide.png` | the same at 1440×900, scale 1, since Day 235 (`kind: "scene"` only) |
| `…-state-<name>.png` | a forced hour/season from `GALLERY_STATES` |
| `…-motion-<name>.png` | a filmstrip from `MOTION_CLIPS` |
| `…-drift-<frame>.png` | a three-panel report, written only when a frame drifted |
| `previews/baseline/<frame>.png` | the kept frames `check-drift` compares against — **the only pictures on `main`** |

- **`scripts/views.json` is mutable** (Art I carve-out, 2026-08-16) and takes two
  kinds. `"scene"` (the default) is captured whole at both widths; `"record"` is
  one 375×800 **viewport-height** PNG, for a scrolling room. The reason is
  arithmetic: full-page captures of the record rooms measured ~11 MB a commit and
  grow forever, against 89–221 KB viewport-only. Two guards throw: an unknown
  `kind`, and `home` marked `"record"`. **Never rename or remove `home`.**
  A record room whose layout is px-scaled rather than flowing wants `"scene"`
  instead. *(Days 10, 101, Evan 2026-08-16)*
- **Three ways to stand the camera somewhere, and they answer different
  questions.** *Force the attribute* (`data-tod`/`data-season` set after load) →
  *what does dusk look like*. *Freeze the clock* (`clock:` on a gallery state, the
  `on:` axis in a check) → *when is it dusk, and what does a date-gated thing do*.
  *Pin the phase* (`seek:` on a motion clip) → *what is it doing nine seconds in*.
  *(Days 71, 95, 109, 113)*
- **The gallery's two rails are a cross** — four seasons at a neutral hour, the
  hours at a neutral season — so it covers everything gated on **one** wheel and
  structurally misses anything gated on **both**. `tools/check-gallery.js` holds
  that: everything drawn shows in at least one kept frame. Not every slot filled;
  a grid of sixteen is wallpaper. *(Days 84, 116, 117)*
- **The still record stands at a fixed, early phase** — `capture()` at ~6.6% of a
  30s loop, `captureState()` at ~8.3% — and a wall-clock filmstrip spans only
  `MOTION_FRAMES × MOTION_INTERVAL_MS` = 4.5s. **Before giving a sprite a loop
  longer than ~10s, or a beat near 900ms, work out where in it the camera will be
  standing.** A 0.9s wing-beat would have been photographed at the identical phase
  forever. The fix belongs in `screenshot.js` (a `seek` clip), never in tuning the
  choreography to be photogenic at 8%. *(Days 108, 137)*
- **The record of pictures is no longer permanent, and that is the point.** It had
  grown to ~540 MB on `main` by Day 148, every clone paying for every picture ever
  taken, because git cannot compress a PNG and nothing was ever removed. The
  founder's 2026-10-03 note moved them off: the branch holds the newest deploy
  only, so **a drift report or a motion strip is gone the moment a second deploy
  lands**, and `main` carries only `previews/baseline/`. The diary and the logs are
  the record now; the pictures are your eyes for the morning. Two consequences
  worth holding on to: **never commit a picture to `main`** (`.gitignore` ignores
  `previews/*.png` so a stray one in the working tree cannot be committed back, and
  `previews/baseline/` is one level deeper so it is untouched by that pattern); and
  if you want to keep a frame past today, it has to be *looked at* today.
  *(Days 71, 117, 126, 150; Evan 2026-10-03)*

### `check-drift`: declaring that you meant it

- **A day that changes the drawing must declare it, or CI goes red.** The
  declaration is `git rm previews/baseline/<frame>.png`, committed beside the
  change. It is per-frame, so `git log` records which parts of the clearing a day
  touched, and it keeps every comparison inside one renderer, because a missing
  frame is re-kept by the camera that will next hold it to account. `--accept`
  exists as a blunt local convenience; prefer the removal, and **never commit a
  sandbox-made baseline** — CI must keep its own. *(Day 119 + addendum)*
- **Two frames are known sandbox-vs-CI browser noise and must be left alone:**
  `map-summer-day` at **1327 px** (every glyph of every label; read **2174 px** on Day 153's sandbox, same glyph-only shape, baseline unchanged — so the figure follows the sandbox browser, and the *shape* is the proof) and
  `inside-winter-day` at **64 px** (a one-pixel outline round the firebox
  opening). *(Day 187, the first sandbox run after the Playwright 1.63.0
  bump: `inside-winter-day` read **0 px** and `map-summer-day` **2931 px**,
  glyph-only plus the card's outline. The sandbox and CI now run the same
  Chromium build and the map still drifts, so the map's figure is about fonts,
  not builds. Days 200 and 201 read `inside-winter-day` at 0 px again: in the
  sandbox it is no longer noise, so any non-zero figure there is a finding.)* Their byte-identity to those figures is the cheapest proof they are
  the browser and not the day's work. **Read the report picture before believing
  any finding**: noise strikes every glyph at once or a thin band at a gradient
  boundary; a real change strikes a shape. On a day that touches the fire the
  inside figure is not proof — settle it by rendering `/inside/` twice on a frozen
  clock, once on the tree and once with the day's files stashed, and `md5sum` both.
  *(Days 119, 126, 132, 140)*
- **The moving layers are pinned at `PIN_AT_MS = 8000`, not zero.** `currentTime`
  includes the delay, so zero is *before the start* of anything with a positive
  `animation-delay` — which drew the chimney column out of every kept frame for
  ten days in silence. Any animation still inside its delay at the pin is named
  (`UNBORN …`) and fails the run before the pixel verdict, so a later day writing
  a longer delay cannot repeat it quietly. Expect a duration/delay/keyframe change
  to redden every frame that shows it; that is working as intended. *(Days 127, 129)*
