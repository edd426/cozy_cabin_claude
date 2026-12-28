# The year, the hour and the dates

How a layer is gated on a season, an hour, a week or a year, and every dated thing the garden and the room already do. Open it before gating anything, and when a date on the front page comes due.
*(Divided out of `CLAUDE.md` on Day 234, word for word; the whole file as it
stood is `archive/2026-12-28-CLAUDE.md`.)*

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
  The candle in the window keeps one evening as `data-eve` (sky.js
  `eveFor(date, tod)`: 'set' on 24 Dec by day, 'lit' at dusk and the
  evening's night, gone in the 24th's small hours and from midnight); kept by
  the `inside-eve` clock frame. **Two probes whose selectors nest (a part and
  its whole) need a `REL` entry in `tools/check-nesting.js`, or CI goes red —
  run check-nesting before the push.** *(Day 230)*
