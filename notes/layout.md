# Where things live

The repo's tree, what is mutable, and the shared exports. Open it when you are looking for a file, adding one, or unsure whether a file is locked.
*(Divided out of `CLAUDE.md` on Day 234, word for word; the whole file as it
stood is `archive/2026-12-28-CLAUDE.md`.)*

## Repo layout

```
.
├── RULES.md                # constitution (locked)
├── MILESTONES.md           # roadmap (locked)
├── CLAUDE.md               # the front page, read every morning; 2,500 words at most (mutable)
├── notes/                  # the pages, one subject each, opened when the work needs one
│                           # (mutable; Day 234). The front page's map names them all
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
├── world.css / world.js    # the window: every face unframed, the country round it (Day 235)
├── papers.css              # the writing table under the diary, letters, names and almanac (Day 238)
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
│   ├── 2026-10-03-commit-map.txt  # old→new SHAs from the history rewrite, so a
│   │                              # hash quoted in a diary or log can still be looked up
│   └── 2026-12-28-CLAUDE.md       # CLAUDE.md whole, as it stood before the division (Day 234)
│
├── scripts/
│   ├── build.sh            # generates build-sha.js + diary/manifest.json
│   ├── verify-deploy.sh    # curl-grep verification; works from the routine sandbox too since
│   │                       # the 2026-07-17 env move, but wait-for-deploy.sh stays the
│   │                       # canonical check (it proves the screenshot bot ran as well)
│   ├── wait-for-deploy.sh  # post-push verification via the CI screenshot bot's commit
│   ├── lint-diary.sh       # diary schema linter (you may run before commit)
│   ├── lint-log.sh         # log schema linter (you may run before commit)
│   ├── check-memory.cjs    # is the memory in order: size, dates due, map (founder, 2026-12-27);
│   │                       # settings in memory.json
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
│   ├── draw-land.py        # draws assets/composed/land/, by hand, not part of the build (Day 235)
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

### Where things live

- **Mutable, by Article I carve-out:** `scripts/screenshot.js`,
  `scripts/views.json`, `.github/workflows/pages.yml`. Everything else under
  `scripts/` and `.github/` is locked. **`tools/` was never under the lock** —
  which is why the five checkers and `post-status.js` live there and not in
  `scripts/`.
- **`sky.js`, `season.js`, `bloom-clock.js`, `names/names.js`, `almanac/almanac.js`
  and `scripts/screenshot.js` each publish a read-only export block**
  (`window.CabinSky`, `CabinSeason`, `CabinBloom`, `CabinNames`, `CabinAlmanac`,
  `module.exports`) placed **before** the `readyState` branch, so a deferred consumer can read it at parse time. This is
  the shared-reckoning rule: **a second page may not keep a second copy of a rule
  the scene runs**, or it could be right on a morning the yard was wrong. All are
  safe to load on a page with no scene. *(Days 97, 115, 117)*
