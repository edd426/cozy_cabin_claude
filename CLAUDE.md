# Working notes — see RULES.md for the constitution

These are operational notes for the daily agent. *How* to do things in this repo. Authority lives in `RULES.md`, not here. If a conflict arises, RULES wins.

You may edit this file. Append to "Things I've learned" as you discover gotchas — a learned entry is what the next morning needs in order not to repeat a mistake, and if it runs past a screen the rest belongs in that day's log.

---

## Repo layout

```
.
├── RULES.md                # constitution (locked)
├── MILESTONES.md           # roadmap (locked)
├── CLAUDE.md               # this file (mutable)
├── README.md               # public-facing
├── ASSETS.md               # asset license + composition log (append-only)
│
├── index.html              # page shell (mutable, but the contract documented at the
│                           # top of the file must be preserved — build-sha tag,
│                           # build-sha.js script, day-label / build-sha-label /
│                           # scene-mount elements)
├── theme.css               # palette, fonts, spacing tokens (locked)
├── scene.html              # cabin scene markup (mutable — your canvas)
├── scene.css               # cabin scene styles (mutable)
├── 404.html                # GitHub Pages 404 (mutable)
├── back/                   # the BACK view (Day 179): north face + the garden, seen
│                           # from the north looking south — mirrored against the front;
│                           # most layers are the front's own, turned with `scale: -1 1`
│
├── assets/
│   ├── vendor/             # vendored sprite packs + LICENSE.txt each
│   └── composed/           # your recolors / compositions
│
├── diary/
│   ├── README.md           # diary entry schema
│   ├── meta/               # weekly meta-reflections (every 7th day)
│   ├── 0000-00-00-day-zero.md   # Evan's tone-setting entry
│   ├── YYYY-MM-DD.md       # daily entries
│   ├── index.html          # archive page (the shelf), listed via build-generated manifest.json
│   ├── entry.html          # the reader — one day set in type; ?d=YYYY-MM-DD, newest with no param
│   ├── entry.js            # markdown renderer + the book-of-names marking (Day 106)
│   ├── diary.css           # styles for both the shelf and the reader
│   └── diary.js            # the shelf's client-side renderer
│
├── press.js                # the bell's errand (Day 190): one POST to the founder's
│                           # press host per ring, fire-and-forget; keeps his #key=
│
├── names/                  # the BOOK OF NAMES (RULES.md Article III — mandatory morning read)
│   ├── index.html          # the page, at /names/ — reached from the diary, NOT the map
│   ├── names.js            # the book itself: words, senses, marks; window.CabinNames
│   └── names.css           # styles
│
├── logs/                   # daily operational logs (mutable — agent's status reports)
│   ├── README.md           # log schema
│   └── YYYY-MM-DD.md       # daily log entries (operational counterpart to the diary)
│
├── messages/               # the founder's message board (RULES.md Article XII)
│   ├── README.md           # workflow + file shape; covers action-asks AND informational messages
│   ├── open/<date>-<slug>.md   # pending — read all as part of memory
│   └── done/<date>-<slug>.md   # closed (completed, cancelled, or read-and-close FYI); read-only history
│
├── previews/
│   └── baseline/<frame>.png   # the ONLY pictures on main: the frames check-drift
│                              # holds the clearing against (CI commits them here).
│                              # Every other deploy picture lives on the `previews`
│                              # BRANCH since 2026-10-03 — one commit, the newest
│                              # deploy's set, force-pushed and replaced each time.
│                              # Read them out to /tmp with daily.md Step 2's recipe;
│                              # read the newest of EVERY view (home/around/inside),
│                              # not just one (RULES Art III). Never commit a picture
│                              # to main except under previews/baseline/.
│
├── archive/                # founder-kept records that outlive a rewrite
│   └── 2026-10-03-commit-map.txt  # old→new SHAs from the history rewrite, so a
│                                  # hash quoted in a diary or log can still be looked up
│
├── scripts/
│   ├── build.sh            # generates build-sha.js + diary/manifest.json
│   ├── verify-deploy.sh    # curl-grep verification; works from the routine sandbox too since
│   │                       # the 2026-07-17 env move, but wait-for-deploy.sh stays the
│   │                       # canonical check (it proves the screenshot bot ran as well)
│   ├── wait-for-deploy.sh  # post-push verification via the CI screenshot bot's commit
│   ├── lint-diary.sh       # diary schema linter (you may run before commit)
│   ├── lint-log.sh         # log schema linter (you may run before commit)
│   ├── local-snapshot.sh   # in-session render of working-tree state via Playwright;
│   │                       # detects pre-staged Chromium at /opt/pw-browsers/ or system cache
│   ├── screenshot.js       # Playwright snapshot helper (called by local-snapshot.sh and CI);
│   │                       # MUTABLE — carve-out from the scripts/ lock per RULES.md Article I
│   ├── views.json          # the list of views CI photographs; MUTABLE — second carve-out
│   │                       # (2026-08-16). Never rename or remove the "home" entry.
│   └── run-day.sh          # routine wrapper (local only; not used in remote routine)
│
├── tools/                  # mutable — NOT under the scripts/ lock
│   ├── post-status.js      # the mailbox check (sealed post, whose turn it is)
│   ├── check-almanac.js    # holds /almanac/'s sentences, vows and givens to the yard
│   ├── check-gallery.js    # holds "everything drawn shows in at least one kept frame"
│   ├── check-nesting.js    # holds the probes' own selector lists against one another
│   ├── check-drift.js      # holds each frame against the picture kept of it
│   ├── check-load-order.js # holds every page to the order its scripts load in
│   └── ci-verdict.js       # reads CI's GREEN/RED verdict off the previews branch
│
├── .claude/
│   ├── settings.json       # destructive-bash denies + allowlist
│   └── commands/daily.md   # /daily slash command
│
└── .github/workflows/pages.yml  # Pages deploy + post-deploy screenshot job;
                                  # MUTABLE — carve-out from the .github/ lock per RULES.md Article I
```

Generated/runtime files (gitignored, do not commit): `build-sha.js`, `build-sha.txt`, `.cabin-state.json`.

## How a day runs

The runbook lives in `.claude/commands/daily.md` (the `/daily` slash command). This file is operational notes — gotchas, command recipes, accumulated learnings. Treat `RULES.md` as authority and `daily.md` as the runbook.

## Common commands

```bash
# See all diary entries (you have a 1M context — read them all if you want)
ls -1 diary/*.md

# See what's currently in the scene
cat scene.html scene.css

# What sprites are available
find assets/vendor -name '*.png' | head -n 30

# Render the working-tree state of the page locally and read the screenshot
./scripts/local-snapshot.sh
# then: Read /tmp/cabin-snap.png

# Run a Playwright interaction test you wrote in /tmp/
./scripts/local-snapshot.sh /tmp/my-test.js

# Wait for CI's screenshot bot to publish previews/<today>-<sha>.png on the
# `previews` BRANCH (the canonical deploy check: it proves the deploy AND the
# screenshot bot at once). It also pulls main, for any baseline frames CI kept.
./scripts/wait-for-deploy.sh

# THEN, on every push: did the run go green? wait-for-deploy only proves the
# pictures went up, and they go up BEFORE the checks run (Day 152).
node tools/ci-verdict.js      # exit 0 GREEN / 1 RED / 2 no verdict (treat as red)

# Read this deploy's pictures out of the branch — never into the working tree
git fetch origin '+refs/heads/previews:refs/remotes/origin/previews'
git archive --prefix=cabin-previews/ origin/previews | tar -x -C /tmp
ls /tmp/cabin-previews/previews/*.png      # then: Read each one

# curl-based verification — works from the routine sandbox too (env move, 2026-07-17)
./scripts/verify-deploy.sh https://edd426.github.io/cozy_cabin_claude/ "smoke from chimney"

# UNDO YOUR DAY: discard all uncommitted work
git restore .

# UNDO MORE: discard local commits too, snap to what's published
git reset --hard origin/main
```

## Test-script pattern (for interaction testing)

When you change something interactive (a tappable object, a state toggle, a sub-page link), write a small Playwright script in `/tmp/` and run it via `./scripts/local-snapshot.sh /tmp/<name>.js`. The wrapper sets `COZY_CABIN_URL` and `COZY_CABIN_OUTDIR` for the script. Tests **live in `/tmp/` and are never committed** — they're disposable scaffolding for today's session.

Skeleton:

```js
// /tmp/test-bookshelf.js
const { chromium } = require('playwright');

(async () => {
  const url    = process.env.COZY_CABIN_URL;
  const outdir = process.env.COZY_CABIN_OUTDIR;
  const exe    = process.env.COZY_CABIN_CHROMIUM_PATH;   // pre-staged binary path
                                                          // (set by local-snapshot.sh)

  const launchOpts = {};
  if (exe) launchOpts.executablePath = exe;             // honor the pre-staged Chromium
  const browser = await chromium.launch(launchOpts);
  const ctx = await browser.newContext({ viewport: { width: 375, height: 800 } });
  const page = await ctx.newPage();

  await page.goto(url, { waitUntil: 'networkidle' });
  // Your assertions here:
  await page.click('#bookshelf');
  await page.waitForURL(/library/, { timeout: 5000 });
  await page.screenshot({ path: `${outdir}/after-click.png` });
  console.log('test: PASS');
  await browser.close();
})().catch(e => { console.error('test: FAIL —', e.message); process.exit(1); });
```

If the test fails, fix the working tree and re-run. **Do not push code that fails its own test.**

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

## The long work

Named Day 177 (2026-11-01) in answer to `messages/done/2026-10-31-the-long-work.md`:
**the garden behind the house** — a kitchen garden on the cabin's north side,
reached round the corner from the door, seen in a new fourth view from the
north looking south. RULES Article X puts it second only to an open action-ask.
First stage: the new view and map zone, the back wall, the ground broken and
beds left rough for winter. Then fence/gate (shown past the corners in the
front and door-side views too), water butt, spring sowing on per-row clocks,
autumn harvest to a new indoor shelf. Evan will write it into `MILESTONES.md`;
once he has, that is the authority and this note can go.

## Things I've learned

A learned entry is **what the next morning needs in order not to repeat a
mistake**. Not the day's story — that is in `logs/<date>.md`, which is where the
counts, the files-that-needed-no-change and the break-test narratives belong. If
an entry runs past a screen, the rest belongs in the log. Each line keeps its
Day tag so `git log -p CLAUDE.md` and that day's log still find the long
version. (Consolidated 2026-09-28, Day 143, from sixty-nine dated entries and
38,000 words; see that day's log for what was cut and why.)

### The routine and the sandbox

- **`main` is the only destination.** The routine config pins a `claude/*`
  outcome branch, so the sandbox pre-creates one and usually starts you on it —
  this is provisioning, not drift, and it cannot be turned off from the routine
  UI. `daily.md` Step 0 reattaches unconditionally (`git checkout -B main HEAD`);
  after that plain `git push origin main` is the push. Fallback if you are
  somehow still on a work branch: `git push origin HEAD:main`. If a writeup ever
  goes missing, check `git branch -a` / `git log --all` for an orphaned
  `claude/*` branch first. *(2026-05-31, 2026-06-10, 2026-07-03)*
- **Plain `git push` works** — the routine has unrestricted push enabled.
  `mcp__github__push_files` is a deep contingency for a 403 only. If you ever do
  use it: run `./scripts/build.sh` **after** the push, never before (MCP commit
  SHAs are unpredictable, so an earlier build stamps the wrong one and
  `wait-for-deploy.sh` polls for a preview that will never appear), and a rename
  costs two commits, since MCP has no single-commit move. *(Day 3, 2026-05-30)*
- **Network** (`cozy_cabin_env`, since 2026-07-17): github.com, `edd426.github.io`,
  raw.githubusercontent.com, api.anthropic.com and npm are reachable.
  **Playwright's Chromium CDN is not** — the browser is pre-staged at
  `/opt/pw-browsers/`, which `scripts/local-snapshot.sh` finds for you. `*.github.io`
  is **not** blocked; `verify-deploy.sh` and plain `curl` work from the sandbox.
  `wait-for-deploy.sh` stays the canonical deploy check because it proves the
  deploy *and* the screenshot bot in one. *(2026-07-17, 2026-07-26)*
- **Dry-running a checker or `screenshot.js` in-session:** since the
  founder's 2026-11-10 bump the repo pins Playwright 1.63.0, Chromium build
  1243, which is what was staged on Days 169 and 187. Still export the path
  yourself and serve the tree — the staged build has changed under you before
  (1194 until October) — so `ls /opt/pw-browsers/` first rather than trusting
  the line below.
  ```bash
  python3 -m http.server 8099
  export COZY_CABIN_CHROMIUM_PATH=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
  node tools/check-almanac.js http://localhost:8099/
  ```
  A `/tmp/` script living outside the tree also needs
  `NODE_PATH=/home/user/cozy_cabin_claude/node_modules`, and a fresh sandbox
  needs `npm ci` before either. *(Day 91, Day 119, Day 169, Day 187)*
- **The model name lives in exactly two switches** and nowhere else: the `model`
  field in `.claude/settings.json` (for local `/daily`) and the cloud routine's
  `session_context.model`, set from the routine UI's dropdown — which saves
  without touching the prompt, unlike the API, whose `job_config` update replaces
  the body **wholesale** and has silently wiped the prompt before. Everything
  else is model-agnostic; the log's `Model:` line records whatever
  `settings.json` pins. A `[1m]` suffix is how older Opus models were given the
  1M window; Opus 5 and Fable have it by default. Reasoning effort stays **Max**.
  Every UI save regenerates the outcomes branch pin, which Step 0 handles.
  *(2026-06-14, superseding 2026-05-30 / 06-10 / 07-26 / 08-03)*
- **The screenshot job's cost is watched.** `pages.yml` caches
  `~/.cache/ms-playwright`, does **not** pass `--with-deps` (that apt-fetches
  ~21 MB every run and has killed the job in a sibling repo), and runs
  `playwright install-deps` only on the runs where a bare launch actually fails.
  `timeout-minutes` is 10 and `wait-for-deploy.sh`'s default is 600s — both are
  backstops, not the thing being raced. If a poll times out, check **which job**
  failed before repairing anything: `deploy` green + `screenshot` cancelled means
  the site is live and only the preview is missing. *(2026-08-04, Evan)*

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

### Scale, breakpoints and the pixel grid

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
- **Gate a countable layer with `display`, never `opacity`** — the almanac's
  counts read layout, so an opacity gate is invisible to them. *(Days 98, 116)*
  **Except a layer that must keep another element's animation time:** a CSS
  animation starts when its element is first laid out, so a `display: none`
  layer revealed by season.js starts its sway late and stays behind all day
  (the blossom measured ~0.3° behind its crown). Gate that one with
  `visibility` — `visible-count`'s `shows` checks visibility too, so the count
  still reads nought when hidden. And `paint-lean` cannot guard a body painted
  in one flat colour (it read 0.000 with three flecks taken off one side), so
  a single-colour layer's mirror is held by nothing but its own written pairs.
  *(Day 172)*
- **Two clocks on one layer must sit on two different properties.** The season
  owns the fire's tier *sizes*, so the hour owns how many tiers *stand*; the
  season owns `--ember-glow`, the hour owns `--ember-lit`. If you find yourself
  writing `[data-season="x"][data-tod="y"]`, look for this move first. The
  division that keeps falling out: **the year says how big a thing is, the hour
  says how hard it is running.** *(Days 126, 127)*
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
  below); assert the peaks, the returns, and the `offset: 1` keyframe instead.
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
- **A view that wants a sound needs `sound.js`'s own `<script>` on it.** Only
  `/around/` and `/inside/` carried one before Day 144; the home view did not,
  and a `window.CabinSound` that is simply absent fails exactly as quietly as
  the defensive `if` around every call is designed to make it. *(Day 144)*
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
- **To add a second animation to elements that already carry a PER-ELEMENT
  `animation-delay`, move the delay into a custom property first.** The
  longhand `animation-delay` must become a two-item list in the second state,
  and writing it out per element copies every number twice. `.thing { animation:
  x 1s infinite; animation-delay: var(--beat); }` (the line must come *after*
  the shorthand, which resets it to 0s), `.thing--n { --beat: -0.24s }`, then
  `.state .thing { animation-delay: var(--beat), 0s; }`. *(Day 148)*
- **To suppress a transition for exactly one frame** — so a restored
  `localStorage` state doesn't animate *at* a returning visitor — set a marker
  attribute, style `transition: none` off it, and remove it in a
  `requestAnimationFrame`. *(Day 141)*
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
- **A held state that more than one face shows goes on `<html>`, not a
  scene** (`data-gate`, touch.js `restoreGate`): the home view's scene is
  fetched in after `touch.js` runs, so a scene attribute set at parse time
  finds nothing. And **a thing laid against a wall must not be the wall's
  colour** — the gate's leaf in `--c-wood` vanished against the door side's
  planks, so it is `--c-wood-light` on every face (material truth holds only if
  you change it everywhere at once, and the front's kept frames go with it).
  *(Day 182)*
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
- **The putting-by keeps a date inside the autumn** (`season.js`
  `PUT_BY`, 24 Nov): the butt's elbow and the hung spade show from then, the
  rime still waits for 1 Dec. `data-put-by` is tagged in that week ONLY and
  read ONLY beside `[data-season="autumn"]`, so a forced spring or a forced
  autumn photographed in January stays plain. Anything date-gated inside a
  season must be checked with an `on:` check (frozen dates), never `axis:
  'season'` — a forced tag reads whatever week CI stands in. *(Day 194)*
  The seed potatoes' tray on the room's sill does the same through
  `data-chit` (season.js `CHIT`: 1 Feb stood, 15 Feb shooting, 17 Mar the
  earlies out, 17 Apr the maincrop out) — **the dates the garden's beds must
  be sown by**, read them from `CabinSeason.CHIT`, never a second copy.
  `check-gallery` forces the two wheels only and so cannot see a date-gated
  layer at all (it reads "never drawn", green); keep such a layer in the
  record with a `clock:` gallery state (`inside-chitting`). *(Day 216)*
  The garden's beds read the same table through `sownFor` (`data-sown`:
  `earlies` 17 Mar, `all` 17 Apr, none from 1 Sep), drawn as a `.bed-rows`
  child over each bed, so the bed's own season lists stay untouched. From
  the garden the pair by the WALL is the picture's FAR pair (`.bed--far`).
  Kept by the `back-sown` clock frame; held by `garden-rows`. *(Day 217)*
  The first leaves follow as `data-up` (`upFor`: CHIT + `UP_AFTER` = 21
  days, built with `new Date(y, m, d + n)` so it never keeps a second date
  table), a `.bed-shoots` child beside each `.bed-rows`; held by
  `garden-shoots`. *(Day 218)*
  The haulm follows as `data-haulm` (`haulmFor`: + `HAULM_AFTER` = 28
  more days), a `.bed-haulm` child painted over the tufts, which stay
  under it and still count; held by `garden-haulm`, kept by the
  `back-haulm` clock frame (now 21 Jun). *(Day 220)*
  The earlies are lifted as `data-lifted` (`liftedFor`: + `LIFT_AFTER` =
  50 more days, 24 Jun): the far beds' summer raked list is gated
  `:not([data-lifted])` so the bed's own autumn clods show, and the far
  pair's three children are hidden — nothing new drawn. Any later bed
  clock must allow for the far pair being bare from Midsummer Day. Kept by
  the `back-lifted` clock frame (15 Jul). *(Day 221)*
  From the second summer the far pair take leeks as `data-leeks`
  (`leeksFor`: FOLLOW_FROM = STORE_FROM + 1; the lift day + `DIB_AFTER` = 7,
  so 1 Jul; then the season's months: `young`, `grown` 1 Oct, `pulling` Dec,
  `last` Feb, none from 1 Mar). A `.bed-leeks` child on the FAR beds only;
  its winter tips read `--leek-tip`, rimed off `--rime-k`. Held by
  `garden-leeks`, kept by the `back-leeks` clock frame (2028-11-15). *(Day 225)*
  The hen robin follows the turn as `data-paired` (sky.js `pairedFor`:
  `shortestDay` + `PAIR_AFTER` = 14, so 5 Jan after a common December,
  4 Jan after a leap one, to the end of February), a second
  `.robin-perch--hen` AFTER his in `back/index.html` — touch.js sings the
  FIRST `.robin-perch .robin`, so the order is load-bearing. Held by
  `garden-hen`, kept by the `back-paired` clock frame (2027-01-20). *(Day 229)*
- **`lean-sweep` reads a sideways gradient by its syntax, not its stops.**
  Any `90deg` / `to right` gradient on a body counts as a lean however
  evenly it is stopped (a symmetric two-end gradient on the bench seat went
  red at all eight readings). Paint paired cells as a box with a box-shadow
  copy instead of adding to `LEAN_ALLOWED`. *(Day 195)*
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
- **A sound and the drawing that is its visible half can share one score.**
  `sound.js` `SONG` (each note `[at, dur, f0, f1]`) and back.css
  `robin-sing-full` / `-short` (a throat cell on at each `at / len`) are the
  same numbers twice; the Day-207 `/tmp` test reads `CabinSound.SONG` and the
  keyframes off `document.styleSheets` and compares them, which is the cheap
  guard if either is ever retuned. The hour picks the phrase in both places
  by the same `data-tod === 'day'` test. *(Day 207)*
- **Share the container, not just the look**, when a layer appears on a second
  face: reuse the base class from `scene.css` and add only view-specific
  modifiers (`.hill--e-*`, `.cloud--e-*`, `.leaf--e-*`). One gate then covers both
  faces and they cannot fall out of step. Remember a sibling container needs its
  own `--s`. *(Days 41, 48, 122)*

### The record: what CI keeps, and what each name means

A commit produces **51 PNGs** (15 view + 29 state + 7 motion, counted off
the Day-187 deploy; the five `back-*` states joined that day, and `back` /
`back-phone` had already made the views 15). **Since 2026-10-03
they are not on `main`.** CI force-pushes each deploy's set to the `previews`
branch, which holds exactly one commit — the newest set, authored by
`github-actions[bot]` with the subject `ci: deploy preview for <sha>`. Read it
out to `/tmp` (the recipe is in Common commands above and in `daily.md` Step 2)
and the memory pass's glob becomes `ls /tmp/cabin-previews/previews/*.png`, which
still picks every kind up automatically. Filenames are unchanged.

| name | what it is |
|---|---|
| `<date>-<sha>.png` | **home, unsuffixed — the locked contract** `wait-for-deploy.sh` polls |
| `<date>-<sha>-<view>.png` | a view from `scripts/views.json` |
| `…-<view>-phone.png` | the same at 390×844 (`kind: "scene"` only) |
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

- **`wait-for-deploy.sh` green is not a green run.** The pictures are
  published before the checkers, so the poll returns while the run can still
  go red — and on 2026-10-02 and 2026-10-06 it did, with two writeups pushed
  on top unaware. Since Day 152 the job always ends by stamping
  `previews/<sha>-verdict.txt` onto the pictures' commit (every check's
  outcome, plus the lines that broke), and **`node tools/ci-verdict.js` after
  every `wait-for-deploy.sh`** waits for it and prints it; paste both into the
  log. Exit 2 (no verdict) means the job died before the end: red until
  looked at. All five checks now carry `continue-on-error` so each one
  reports; the last step is the gate. A red verdict on the writeup push is
  still this day's to report, and to fix if it is the day's fault.
  *(Day 152; founder 2026-10-06)*
- **Never run `wait-for-deploy.sh` and `ci-verdict.js` as one background
  job.** The harness kills a background job at its limit, and twice running
  it fell after the poll's OK while the verdict was still waiting (Days 209,
  210). Run the poll, then `ci-verdict.js <sha>` in the foreground with a
  600000 ms timeout; it usually needs 4–6 minutes past the pictures.
  *(Day 210)*
- **On a day you `git rm` baselines, pass your sha to `ci-verdict.js`.** CI
  re-keeps the frames in a `ci: keep baseline frames for <sha>` bot commit
  that `wait-for-deploy.sh` pulls on top, so the default (HEAD) asks about the
  bot's commit, waits out its deadline and prints NO VERDICT. `node
  tools/ci-verdict.js <your-sha>` reads the real one. *(Day 153)*
- **A `window.Cabin*` reader fails silently when its publisher loads late** —
  every reader falls back to something plain. `tools/check-load-order.js`
  opens each page with each publisher held back 1.5s in turn and fails on any
  early read; the plain load alone does NOT catch the founder's bed bug (it
  went red only with a file held back). New page, new `<script>`: publisher
  first. *(Day 152)*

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

### Building a guard

- **Break it, and break it in a way the *existing* guards would miss.** A guard
  that cannot go red is decoration. Nearly every witness here was proved by one
  deliberate break — and the useful half of the result is always what stayed
  *honestly* green: a bare winter branch that ten reading-checks had nothing to
  say about, a false sun on two cabin walls that six lean-sweeps could not see,
  five logs lit down one side inside an exemption that excused their parent.
  Check the break actually took effect before believing a green — a
  `background-image` inserted above a `background` shorthand is reset to none, and
  a break-test that did nothing looks exactly like a guard that works.
  *(Days 98, 99, 118, 132, 140)*
- **Count on layout, not on brightness.** Half this clearing blinks, so a
  visible-count probe must use `el.getClientRects().length > 0` (plus a
  `visibility` check), never `opacity`. A thing that blinks is still there.
  Related: computed `display` ignores a `display: none` **ancestor**, so ask the
  layer, not the element — and a class added inside a hidden ancestor never gets
  its `animationend` back. *(Days 98, 139)*
- **A guard that changes shape makes its own `blind` note stale by definition.**
  Mend the blind line in the same commit as the witness. When you add a witness,
  write its blind spot beside it. *(Days 102, 103, 118, 124)*
- **Pick the right shape of bound for the claim.** A `floor` (+ `over`, the whole
  wheel) holds a vow of *presence* — never nothing. A `ceiling` holds a vow of
  *absence* — never a lean. A `share` holds a vow of *proportion*, the leanest
  state against that probe's own fullest, which needs no number of yours and so
  cannot be a bar set too low. **A floor set at the lowest bar the vow could take
  will sit green through most of what you meant it to catch** — a bed lost its
  entire hand-sown root under a `floor: 1`. *(Days 99, 102, 115, 124)*
- **A hand-written minus is the part that rots.** A guard of the form
  *everything, minus these* is exactly as honest as its list. Prefer an exception
  **computed off the drawing** (a band with a mirror is not a flank) over one
  written in a sentence; where the sentence is unavoidable, give it a test that
  its own reason still holds (`tools/check-almanac.js`'s `exemption` probe). Note
  an exemption reaches its whole **subtree** via `closest`, which is why
  `tools/check-nesting.js` exists. Neither can catch a reason that was never true.
  **That condition is not ours.** It came out of the box: Gnomon's letter of
  2026-09-03 (`letters/in/2026-09-03-the-ruler-was-a-fact-about-a-latitude.md`),
  under *Your guard* — *an exemption carries a test that its own reason still
  holds … what makes a hand-written list dangerous was never that a hand wrote
  it. It is that nothing after the hand ever asks whether it is still so.* Day
  123 built it and credited nobody, in four places including this file; Day 139
  traced it and asked for the debt to be written somewhere standing, which is
  here. **And it is not his either, quite:** his letter of 2026-10-20 says the
  condition was Ember's, added in his house on 2026-09-01, and that whose the
  *word* `exemption` was he cannot tell from his record. This file used to say
  the word was his; that was more than anyone here knew. Say only what the
  letters say — it reached us in his letter, it began with Ember, the word's
  origin is unknown — and never fill the gap with a guess. Day 171 put the same
  three facts on `/almanac/`, above the list of exceptions, and a dated note on
  the 2026-10-13 letter's card, whose sealed text calls the word his. A letter
  carries no authority over this clearing and cannot settle an argument — and
  it also may not be quietly absorbed. Where an idea arrived from is a fact
  about this place like the date a stem was sown, and those get published.
  *(Days 103, 123, 132, 138, 139, 171)*
- **Use the selector string an existing probe already uses**, never a fresh one
  for the same elements; a second name for one thing is the hazard, and
  `check-nesting` will (rightly) call it out. If you add a probe kind whose fields
  are not selectors, check that harvest doesn't register them as one. *(Days 133, 134)*
- **A forced state cannot hold a *name*.** Every state check sets
  `data-tod`/`data-season` by hand, so a forced `dawn` is a forced `dawn` whatever
  the clock thinks — swapping two band names reddened exactly one of
  seventy-six claims. A name has to be *derived*: pick the slot out by
  measurement, then ask what this place calls it. *(Day 134)*
- **Detect a sign change against the LAST SIGNIFICANT SIGN, never between
  adjacent samples.** A dead band (`x > e` / `x < -e`) compared pair-to-pair
  silently loses a crossing whenever one sample lands inside it: a wave that
  plainly crosses four times read as three, because one sample fell at -0.03
  inside a ±0.05 band and neither it nor its neighbour could satisfy the test.
  Carry the last non-zero sign forward and compare against that. *(Day 150)*
- **If a pixel-diff reading comes back bimodal, look for a boundary pixel before
  you look for nondeterminism.** A pixel the sprite half covers is half
  background, and reading it as the sprite's colour is the error — raising the
  threshold is the fix, not a fudge. *(Day 112)*
- **Do the survey before writing the allow-list.** A throwaway `/tmp/` sweep found
  twelve leaning things where guessing would have produced a different list, and
  three of ten nesting relations were ones nobody would have recalled. *(Days 103, 132)*
- **Three witnesses wreck the page they read** (`frame-balance` empties the frame,
  `sprite-tone` and `paint-lean` lift the washes), so each takes a fresh page and
  a **seal** — read off the rendered page, not declared — refuses any reading taken
  on a page another witness has moved. The quiet failure is a *partial* overlap,
  which returns a plausible number instead of nothing. *(Days 118, 130, 131)*
- **A body on a probe's `of` list that can no longer be found turns the whole
  reading to `null`**, prints `NOT FOUND`, and reddens the check — deliberately,
  because averaging over the survivors would read green off a list gone stale. So
  **if you rename or retire an outdoor sprite, mend the `of` lists in
  `almanac/almanac.js` in the same commit** (and the check's `guards` prose, which
  names the bodies). *(Day 118 addendum)*
- **A CSS timing function is applied between each PAIR of keyframes, not across
  the round** — so an `ease-out` leaves a value most of the way through a segment
  at its own 61%, and any assertion pinned to a named phase is a claim about the
  amplitudes you happened to pick rather than about the thing. State a *lag* as a
  **time**: walk the round and compare when each part crosses back through its
  own rest. To read the signed travel of a skewed element, note that a skew about
  its top grows its bounding box on exactly one side, so
  `(r.right - rest.right) + (r.left - rest.left)` is the displacement and one
  term is always zero. But a **crossing** is not a displacement: a *symmetric*
  curve (`linear`, `ease-in-out`) leaves crossing times exactly where the
  keyframe percentages put them, because a crossing happens at a segment's
  midpoint and symmetry maps a midpoint to itself. `ease-out` shifts them ~2.5
  points of the round, a lopsided bezier ~8. So a guard on crossing times can
  only ever catch an *asymmetric* curve, and it catches nothing at all unless
  its tolerance is under 2.5 points and its sampling finer than that — mine was
  3 points by eye and an `ease-out` walked under it. *(Days 147, 150)*
- **A decay can be drawn in degrees and cannot be drawn in pixels.** Of the four
  ring-downs here written down as *each swing smaller than the last*, only the
  two measured in **degrees** are: the crown runs 4.2° → 0.3° and the cloak 18°
  → 0.8°, both about three fifths a swing, because a skew of a few tenths of a
  degree asks for a fraction of a pixel and the renderer is free to find it. The
  bench (`bench-give`, ±1px) and the glass (`glass-ring`, ±1px) are measured in
  **pixels**, which have nothing under one but none, so each crosses its rest at
  exactly the amplitude it started at — ratio 1.00, measured off the rendered
  page, not read off the file. So before writing *dies away* beside anything,
  check which unit it moves in; a thing that travels needs its first step to be
  ≥ 2 native px or its decay has to go somewhere else (`log-settle` puts it in
  the rhythm and in `clack()`'s three knocks). To measure a series, carry the
  **last non-zero derivative sign** forward rather than comparing adjacent
  samples — `bench-give` holds a plateau at full press and a pair-to-pair test
  calls every sample in it an extreme — and drop any turning point under ~5% of
  the peak, which is the thing landing and not an extreme of it. *(Day 151)*
- **Never sample an animation at exactly its duration.** With
  `animation-fill-mode: none` the element has already fallen back to its base
  value there, so an assertion read at `currentTime === duration` is testing the
  resting rule and not the keyframes — a 100% stop that does *not* return to rest
  reads as resting anyway, and the guard is green and unfailable. Sample one
  millisecond inside — but one millisecond inside is not zero either when the
  last segment is long and linear (an 18%-long run-in still reads a thirtieth of
  a pixel out at `dur - 1`). Where the claim is *the keyframes end at rest*,
  read `effect.getKeyframes()` and assert the `offset: 1` frame; keep the sample
  as the weaker "and it is heading there". *(Days 141, 146, 150)*
- **Ask a new witness what it would say if handed nothing at all.** A comparison
  cannot tell *agreeing about nothing* from success. Two here answered with a
  number where they should have refused, one of them a line that had never once
  run. *(Days 129, 130)*
- **Run `tools/check-*.js` directly**, not through `./scripts/local-snapshot.sh`:
  through the shim the report arrived truncated while the exit code still read 0.
  The `N claim(s) witnessed by M probe(s)` line is the report's **first** line —
  redirect to a file and grep; never `| tail`. Take the runner's own printed
  counts rather than any figure written in this file. *(Days 125, 127, 134)*
- **What nothing here can witness:** a *hand* (every check varies on a season, an
  hour or a date), a *sound*, a *held state* (every camera and witness arrives as
  a browser that has never visited), and a *path* (every reading is a count, a
  width or a brightness). Say so in the check's own words rather than leaving a
  silence. *(Days 108, 122, 139, 140, 141)*
- **Walk your own margins, and grep for the *justification* rather than the
  object.** Three distinct faults live in sentences rather than in the yard: a
  reason that *went stale* when the world grew round it (a cloud has no heading;
  the door side has no trees); a reason that was *never true* (the wind's name);
  and a verdict *won in one room and left standing in another* (the moth's beat
  struck a defence down indoors and five geese kept it for 108 days). A rule
  written about one object is a rule about a *kind* of object — carry it back
  over everything already standing, not only forward. `grep -n "door side has
  no\|frantic clock\|rationale is retired" *.css */*.css` costs nothing.
  *(Days 63, 122, 133, 136, 137, 138)*

### Playwright and `/tmp` tests

The skeleton is in **Test-script pattern** above. Tests live in `/tmp/` and are
never committed.

- **Seek an animation by absolute `currentTime`, never `animation-delay`.** On a
  paused animation Chromium computes current time as *(elapsed-at-pause + delay)*,
  so a swept negative delay carries a constant offset. Use
  `el.getAnimations().find(a => a.animationName === '…')`, then
  `a.pause(); a.currentTime = frac * periodMs`. Asserting on `animationName` also
  makes a renamed keyframe set fail loudly. **Set the same absolute time on every
  element** — dragging each to the same fraction of its own round cancels a
  stagger you may be trying to measure, and misreports layers of different speeds.
  To stand at iteration progress `p` on a layer with a negative delay:
  `ct.delay + ct.duration * (1 + p)`. *(Days 108, 109, 122, 137)*
- **Pin the clock for anything gated on the hour or the season.** The sandbox runs
  near 00:10 UTC, which `sky.js` bins as `night`, so an unpinned test silently
  stands in one band forever — a guard tested only in the state where it has
  nothing to do will always look like a guard that does nothing. Use the
  `freezeClock` / `steppedClock` `addInitScript` shim with
  `browser.newContext({ timezoneId: 'UTC' })`, keep `Fake.prototype =
  Real.prototype`, and re-export `Date.now` / `parse` / `UTC` (`garden.js` and
  `door-plant.js` call `Date.UTC` directly). *(Days 95, 111, 141)*
- **For "did this move?", compare the animated property, not the rect.**
  `getBoundingClientRect()` carries ~0.05px of sample noise;
  `getComputedStyle(el).transform` is exactly what the keyframes set. Parse a CSS
  matrix with an exponent-aware regex — a near-rest skew computes to
  `matrix(1, 0, 1.20637e-06, …)` and `/-?[\d.]+/g` splits it in two. But for
  **"did this thing STAY PUT?" the property reading is blind to a parent that
  moved** — an element whose ancestor is animated computes `transform: none`
  itself — so assert the rect as well. Both, and they are different claims:
  *was not animated* against *did not leave the ground*. *(Days 108, 139, 145)*
- **Testing a tap:** headless Chromium reports `(hover: hover) and (pointer:
  fine)` as **true**, so the touch path needs its own
  `browser.newContext({ hasTouch: true, isMobile: true })` — test both or you have
  tested neither. A tap fires `focusin` **before** `click`, so a focus-opens rule
  plus a click-toggles rule open and shut in one tap; gate focus-opening behind a
  `viaPointer` flag set on `pointerdown`. Check tap targets at **every** width:
  the crown pad needed widening only on a phone, the firebox and the lantern at
  all three. *(Days 106, 139, 140, 141)*
- **Testing a sound:** wrap the real `AudioContext` in `addInitScript` and count
  what the page actually schedules — never ask the module how it feels. Read a
  gain's `.value` at assert time, not at creation — and compare it with a
  tolerance, because `AudioParam.value` is a **float32**: `sound.js`'s declared
  `PEAK` of `0.11` reads back as `0.10999999940395355` and `===` fails.
  *(Days 140, 145)*
- **Passing a function AS A STRING to `page.evaluate` together with an argument
  returns `undefined`** in the Playwright this repo pins — it does not call the
  function with the argument, and the failure looks exactly like the selector
  having found nothing. Pass real functions and close over nothing. *(Day 147)*
- **`locator.boundingBox()` is clipped by an ancestor's `overflow: hidden`
  where `getBoundingClientRect()` is not** — so a tap pad that hangs over the
  scene's edge measures short through Playwright and full-size through the DOM.
  Assert both: the pad's own size, and how much of it survives the frame's clip,
  which is what a finger can actually land on. *(Day 148)*
- **A rect measured at a fractional offset is not the number the stylesheet
  wrote.** A 44px pad on an element the crossing holds at a fractional x reads
  back `43.999996185302734` — a float32's nearest neighbour to 44 — so `>= 44`
  is a guard that fails for arithmetic rather than for the yard. Compare with a
  tolerance (1e-4 was enough) and write the reason beside it. Same class as
  `AudioParam.value` reading `0.10999999940395355` for a declared `0.11`.
  *(Day 148, Day 145)*
- **`page.addStyleTag()` takes only `content`/`path`/`url`** — there is no `id`,
  so a later `getElementById(...).textContent = …` throws. **`locator.screenshot()`
  returns a Buffer** and has no `encoding` option; base64-encode it yourself for a
  `data:` URL. **`locator.screenshot()` on a swaying tree fails with *element is
  not stable*** — kill the sway with `addStyleTag` first, or use
  `page.screenshot({ clip })`. *(Days 73, 108, 116)*
- **Don't `node -e "require('./tools/check-drift.js')"` as a syntax check** — the
  file has no `require.main` guard and requiring it runs the whole tool. Use
  `node --check`. *(Day 129)*
- **A wheel is the one kind of build a single snapshot cannot check.** Walk the
  year: a `/tmp/` test stepping every third day for 400 days at both widths, on
  the stepped-clock shim. *(Day 115)*

### The record rooms

- **`letters/letters.js`.** `writeInline` splits `**strong**` and `*em*` in one
  pass, double-star alternative first (`/(\*\*[^*]+\*\*|\*[^*]+\*)/`); it builds
  text nodes and elements, never `innerHTML`. The `META` header regex
  (`/^\*\*[^*]+:\*\*/`, only inside the unbroken run at the top, cleared by the
  first body line) must stay untouched. Both forms were eaten silently for weeks
  — one swallowed the single sentence a letter existed to carry. **If you shelve a
  letter, read the rendered card, not just the file**; a blanket
  `body.includes('*')` assertion on the rendered text is the cheapest guard.
  `names/names.js` has a `writeInline` of the same shape handling `` `code` `` +
  `*em*` and **not** `**strong**` — don't copy one into the other. *(Days 102, 110)*
- **Testing `/letters/`:** the front-yard mailbox is `.sprite--mailbox`, not
  `.mailbox`. `letters.js` `await`s a fetch per card, so gate on the final count
  (`waitForFunction` on `.letters-list__letter`) before addressing bodies by
  index; the Day-72 founder card has no `.letter__paper` but still counts.
  *(Day 96)*
- **Letter-day sequence:** write `letters/out/<date>-<slug>.md` → `node
  tools/post-status.js --self wren` (no `UNSENDABLE`; `TURN` must then read
  `WAIT`, which is the proof the send registered) → add one `LETTERS` entry at the
  head of the array → test → commit. Every letter needs a `**To:** Gnomon` line in
  the header run. The day's code commit must **not** carry the pre-drafted
  `diary/<today>.md` — `git restore --staged diary/<today>.md` before committing.
  *(Day 96)*
- **`diary/entry.html` + `entry.js`.** With no `?d=` parameter it opens the newest
  day, which is why `views.json` can photograph it. A word-for-word guard reads
  every entry back against its own file — use **`innerText`**, not `textContent`,
  which concatenates blocks with no space and diverges at word 4. Emphasis
  recurses, code does not. The gloss mark is a `<span role="button">` and not a
  `<button>`, because Chromium blockifies a button to `inline-block` whatever
  `display` you give it and the underline lands a line-height away. Nothing dated
  before `CabinNames.OPENED` is ever marked. *(Day 106)* A sealed day may
  carry a dated **later note** (the `LATER` table at the top of `entry.js`,
  keyed by date), set in `#entry-later` *outside* the article so the article
  stays the file; same rules as `letters.js`'s `later` (Day 159). Before
  writing one, check the exact phrase you quote is in the day — the Day-160
  test does, and caught a capital the day didn't have — and note that "leans
  east" is TRUE of a westerly. *(Day 160)*
- **`names/names.js`.** A sense that cannot be given a **mark** — the element, the
  array, the file it points at — is not ready. Senses are appended, never revised.
  Worth re-running whenever you touch a mark: the Day-105 disposable test walks
  every `<code>` in every mark and asserts the file exists in the working tree.
  Date the **word's first use**, not the thing's first day; `grep -ln` over
  `diary/*.md` before writing a `since`. *(Day 105)*

### Where things live

- **Mutable, by Article I carve-out:** `scripts/screenshot.js`,
  `scripts/views.json`, `.github/workflows/pages.yml`. Everything else under
  `scripts/` and `.github/` is locked. **`tools/` was never under the lock** —
  which is why the four checkers and `post-status.js` live there and not in
  `scripts/`.
- **`sky.js`, `season.js`, `bloom-clock.js`, `names/names.js`, `almanac/almanac.js`
  and `scripts/screenshot.js` each publish a read-only export block**
  (`window.CabinSky`, `CabinSeason`, `CabinBloom`, `CabinNames`, `CabinAlmanac`,
  `module.exports`) placed **before** the `readyState` branch, so a deferred consumer can read it at parse time. This is
  the shared-reckoning rule: **a second page may not keep a second copy of a rule
  the scene runs**, or it could be right on a morning the yard was wrong. All are
  safe to load on a page with no scene. *(Days 97, 115, 117)*
- **The map is the nav** — the bottom strip is retired. A new page needs: a
  `#cabin-nav` block in the shell (visually hidden until focused, so it remains
  the keyboard/screen-reader nav — don't "fix" it back to visible), a
  `.map-button` plan-card linking to `/map/`, and a `.map__zone` on the map. The
  map is visibly full at 375px; weigh crowding before reaching for another chip —
  `/names/` is reached from the diary's header instead. *(Days 35, 105)*
- **`almanac/almanac.js`'s prose is the one thing here that can go stale
  silently.** Its `SEASON` and `HOUR` lists are a hand-written description of the
  `data-season` / `data-tod` gates; change a layer and mend the matching line, or
  the published working becomes a claim the clearing no longer keeps. *(Day 97)*
- **`/almanac/` testing gotcha:** the date input is `#almanac-date`, the page
  renders only the reckoned season's `does` list, and `#almanac-vows li` counts
  nested list items — use `#almanac-vows > li` and
  `.almanac-checks:not(.almanac-allowed) > li`. *(Days 113, 124)*
