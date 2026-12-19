/* season.js — the clearing keeps the real year (home + around + inside).
 *
 * The cabin already holds two clocks. sky.js reads the real *hour* and leans the
 * light — rose at dawn, gold at dusk, blue after dark. door-plant.js and
 * garden.js read a planting date and turn each *bloom* on its own slow wheel.
 * This is the third and slowest hand: the *year*. It reads
 * `new Date().getMonth()` and tags the scene with the season; scene.css lays a
 * gentle wash of that season's colour over the whole exterior frame — the meadow
 * fullest and warm-green in summer, gone gold in autumn, cool and quiet in
 * winter, tender and fresh in spring. Not the bloom's clock (what one flower is
 * doing) but the year's (what season the whole yard leans under together).
 * (Diary 2026-07-15: "a slower, larger clock behind this one — a year's clock,
 * not a bloom's — that would let the whole clearing lean into a season together.")
 *
 * Deliberately gentle, the same vow sky.js keeps: a mood, not a calendar. The
 * JS-off / no-`data-season` default is NO wash — the plain cream clearing the
 * place was born in, so nothing is lost when the script doesn't run. Summer is
 * the lightest lean of the four (this is the cabin's home season, the green it
 * has always worn); the other three tilt a touch further from it and back. No
 * turning the clearing dark or dead — winter is a hush, not a death. A year that
 * leans, not one that punishes.
 *
 * All colour lives in scene.css (the exterior frame wash, `.scene::before`); this
 * script only decides which season's name to hang on the scene. It composes with
 * sky.js's hour wash (`.scene::after`) — the year is the deep slow base, the hour
 * the light that rides on top.
 *
 * All three shells load this (mirroring sky.js). The exterior views — home and
 * around, which share scene.css — take the frame wash; the home scene is fetched
 * into #scene-mount asynchronously while around/inside are inline, so we tag
 * whatever `.scene` elements exist now and watch #cabin-scene for any that arrive
 * late. The inside view is tagged too; a fire-lit room reads the year through its
 * window, not across its walls, so inside.css styles no room-wash from this — only
 * the jar's sprig on the mantle takes the season (Day 82), the year arriving
 * indoors in the one leaf rather than in the light.
 */
(function () {
  /* Four coarse seasons on purpose — this is a lean, not a thermometer. Northern
   * temperate months: winter Dec–Feb, spring Mar–May, summer Jun–Aug, autumn
   * Sep–Nov. getMonth() is 0-indexed (0 = January). */
  function seasonFor(month) {
    if (month <= 1 || month === 11) return 'winter'; // Dec, Jan, Feb
    if (month <= 4) return 'spring'; // Mar, Apr, May
    if (month <= 7) return 'summer'; // Jun, Jul, Aug
    return 'autumn'; // Sep, Oct, Nov
  }

  /* The putting-by (Day 194, 2026-11-18). The year turns in four blocks and the
   * frost keeps the winter's: it comes in one night, the first of December,
   * which is how a first hard frost comes. But the two things a hand does
   * against it — the butt let down with its pipe swung off the rim, the spade
   * out of the bed and hung by the door — are not the frost's. A keeper does
   * them ahead of the cold, not on the morning of it. So they keep a date of
   * their own, the way the plantings do (garden.js, door-plant.js): the last
   * week of autumn, from the twenty-fourth of November. The yard is put by
   * from then until the spring takes the spade back.
   *
   * Only that autumn week is tagged (`data-put-by` on the scene); in winter the
   * season's own lines already say it, and tagging the winter too would let a
   * forced autumn photographed in January show a spade on its peg. The CSS
   * reads the tag only beside `[data-season="autumn"]`, so a forced spring in
   * that week is a plain spring. */
  var PUT_BY = { month: 10, day: 24 }; // getMonth() is 0-indexed: 10 = November

  function puttingByFor(date) {
    return date.getMonth() === PUT_BY.month && date.getDate() >= PUT_BY.day;
  }

  /* The chitting (Day 216, 2026-12-10). The plan by the window names every row
   * a potato row (Day 215), and a seed potato is not put into cold ground as it
   * comes out of the sack: it is stood in a shallow tray, eye end up, in a light
   * cool place for six weeks or so first, until each set has a few short, dark,
   * stubby shoots. So the sets keep a hand's calendar of their own, like the
   * putting-by: stood in the tray on the window's sill from the first of
   * February; shooting from the fifteenth; the earlies taken out to the pair of
   * rows by the wall on the seventeenth of March, the old day for setting
   * potatoes; the maincrop, a month behind, on the seventeenth of April. After
   * that the tray goes back wherever trays go, and the sill has only its glass.
   *
   * One tag, `data-chit`, set only inside that window: `stood` (no shoots yet),
   * `shooting` (both halves sprouted), `maincrop` (the earlies gone, the far
   * half still waiting). The CSS reads it only beside a winter or spring
   * `data-season`, so a forced summer photographed in March stays plain. The
   * same dates are what the garden's own beds will be sown by. */
  var CHIT = {
    stood:    { month: 1, day: 1 },   // 1 Feb (0-indexed months)
    shooting: { month: 1, day: 15 },  // 15 Feb
    earlies:  { month: 2, day: 17 },  // 17 Mar: earlies out to the beds
    maincrop: { month: 3, day: 17 },  // 17 Apr: maincrop out, tray empty
  };

  function md(date) { return date.getMonth() * 100 + date.getDate(); }
  function at(mark) { return mark.month * 100 + mark.day; }

  function chitFor(date) {
    var t = md(date);
    if (t < at(CHIT.stood) || t >= at(CHIT.maincrop)) return null;
    if (t < at(CHIT.shooting)) return 'stood';
    if (t < at(CHIT.earlies)) return 'shooting';
    return 'maincrop';
  }

  /* The setting (Day 217, 2026-12-11). On the morning the sets leave the tray
   * they go into the garden, so the beds keep the same two dates as the sill:
   * the earlies into the pair of rows by the wall on CHIT.earlies, the maincrop
   * into the pair nearer the gate a month later on CHIT.maincrop. Each row is a
   * drill with the set in it and the soil drawn back up over it in a low ridge,
   * a peg at each end where the line was stretched.
   *
   * One tag, `data-sown`: `earlies` from the seventeenth of March, `all` from
   * the seventeenth of April, and none from the first of September, when the
   * autumn's own beds (dug rough) take over. The CSS reads it only beside a
   * spring or summer `data-season`, so a forced autumn in May stays plain.
   * Read the dates from CHIT, never a second copy. */
  function sownFor(date) {
    var t = md(date);
    if (t < at(CHIT.earlies) || date.getMonth() >= 8) return null;
    if (t < at(CHIT.maincrop)) return 'earlies';
    return 'all';
  }

  /* The first leaves (Day 218, 2026-12-12). A set put into a drill in cold
   * ground lies quiet a while: the shoot it brought from the sill has a spade's
   * depth of soil to climb, and it breaks the ridge about three weeks after it
   * went in. So each pair of rows keeps its setting day plus UP_AFTER days:
   * the earlies' leaves on the seventh of April, the maincrop's on the eighth
   * of May. What shows is the first leaves only, a small dark tuft at each
   * station along the crest. The haulm that follows is a later clock.
   *
   * One tag, `data-up`: `earlies` from the earlies' day, `all` from the
   * maincrop's, none from the first of September, the same end as `data-sown`.
   * Worked off CHIT by adding days, never a second table of dates. */
  var UP_AFTER = 21;

  function shifted(mark, days, year) {
    return md(new Date(year, mark.month, mark.day + days));
  }

  function upFor(date) {
    var t = md(date), y = date.getFullYear();
    if (date.getMonth() >= 8) return null;
    if (t < shifted(CHIT.earlies, UP_AFTER, y)) return null;
    if (t < shifted(CHIT.maincrop, UP_AFTER, y)) return 'earlies';
    return 'all';
  }

  /* The haulm (Day 220, 2026-12-14). A potato's first leaves do not stay a
   * tuft. They open, the stem climbs, and in about four weeks each station is
   * a plant and the plants of a row have met over the ridge in one bank of
   * leaf. So each pair of rows keeps its leaves' day plus HAULM_AFTER days:
   * the earlies by the wall on the fifth of May, the maincrop on the fifth of
   * June. One tag, `data-haulm`, the same shape and the same September end as
   * `data-up`; worked off CHIT by adding days, never a second table. */
  var HAULM_AFTER = 28;

  function haulmFor(date) {
    var t = md(date), y = date.getFullYear();
    if (date.getMonth() >= 8) return null;
    if (t < shifted(CHIT.earlies, UP_AFTER + HAULM_AFTER, y)) return null;
    if (t < shifted(CHIT.maincrop, UP_AFTER + HAULM_AFTER, y)) return 'earlies';
    return 'all';
  }

  /* The lifting (Day 221, 2026-12-15). Earlies are called earlies because they
   * come out at midsummer, while they are new and thin-skinned, and the
   * maincrop stays in to the autumn. So the pair by the wall keep the haulm's
   * day plus LIFT_AFTER days: lifted on the twenty-fourth of June, Midsummer
   * Day, a fork under each plant and the whole bed turned over to find them.
   * From that morning the far pair stand as the autumn will leave all four,
   * dug rough in clods, the ridges, pegs and haulm gone with the crop; the
   * nearer pair keep their bank of leaf until the autumn digs them.
   *
   * One tag, `data-lifted`: `earlies` from the twenty-fourth of June, none from
   * the first of September, when every bed is the autumn's. Worked off CHIT
   * by adding days, never a second table of dates. */
  var LIFT_AFTER = 50;

  function liftedFor(date) {
    var t = md(date), y = date.getFullYear();
    if (date.getMonth() >= 8) return null;
    if (t < shifted(CHIT.earlies, UP_AFTER + HAULM_AFTER + LIFT_AFTER, y)) return null;
    return 'earlies';
  }

  /* The first basket (Day 222, 2026-12-16). Earlies are not stored. Their
   * skins are thin enough to rub off under a thumb and they will not keep, so
   * what is lifted on Midsummer Day comes indoors in a basket and goes to the
   * pot inside the week. The basket stands on the floor against the wall right
   * of the window, the coolest boards in the room, well out past where the
   * fire's light reaches. The heap goes down a meal or two a day, and on the
   * eighth morning the basket is empty and put away.
   *
   * One tag, `data-basket`, the count of potatoes showing above the rim: 4 on
   * the lifting day and the next, 3, then 2, then 1 on the seventh day, none
   * from the eighth. Worked off liftedFor's own day by adding days, never a
   * second table of dates. */
  var EAT_DAYS = 7;
  var BASKET = [4, 4, 3, 3, 2, 2, 1];

  function basketFor(date) {
    var y = date.getFullYear();
    var lift = new Date(y, CHIT.earlies.month,
      CHIT.earlies.day + UP_AFTER + HAULM_AFTER + LIFT_AFTER);
    var today = new Date(y, date.getMonth(), date.getDate());
    var d = Math.round((today - lift) / 86400000);
    if (d < 0 || d >= EAT_DAYS) return null;
    return BASKET[d];
  }

  /* The store (Day 223, 2026-12-17). The maincrop is the half of the crop that
   * keeps. It stays in the ground until its haulm has died and its skin has
   * set, comes out with the autumn's digging on the first of September (the
   * morning sownFor and liftedFor both hand every bed to the autumn), and goes
   * into a sack to last the winter. A potato kept wants the dark, the cool and
   * the dry: the sack keeps the light off, and the sack stands on a shelf put
   * up low on the wall right of the window, in the corner the fire's light
   * never reaches, off the boards because the floor is damp and a mouse lives
   * in the rick. The shelf is always there; the sack keeps a calendar.
   *
   * It goes down a little through the cold. Full and tied at the neck through
   * the autumn; opened and rolled down to two thirds from the first of
   * December; low in the bottom of the sack through March and April; and the
   * last are eaten by the first of May, the hungry gap, so the shelf stands
   * bare until the next lifting; when the earlies' basket comes in at
   * midsummer the old sack has been empty seven weeks.
   *
   * And it begins in the right year. The garden was broken out of turf in the
   * autumn of 2026 and has never yet given a crop, so the first sack is the
   * September of STORE_FROM; a winter before that one has a bare shelf, put up
   * ahead of the harvest the way a plan is ruled ahead of the sowing. This is
   * the one clock here that counts years, because it is the one thing here
   * that could not have happened yet.
   *
   * One tag, `data-store`: 'full' Sep–Nov, 'half' Dec–Feb, 'low' Mar–Apr, none
   * May–Aug, and none at all before September of STORE_FROM. Each level is read
   * in inside.css only beside its own season, so a forced season stays plain. */
  var STORE_FROM = 2027;

  function storeFor(date) {
    var m = date.getMonth(), y = date.getFullYear();
    var filled = m >= 8 ? y : y - 1;   // the September this sack was filled
    if (filled < STORE_FROM) return null;
    if (m >= 8 && m <= 10) return 'full';
    if (m === 11 || m <= 1) return 'half';
    if (m <= 3) return 'low';
    return null;
  }

  /* The seed kept back (Day 224, 2026-12-18). The sets on the sill this first
   * February are bought, because the garden has given nothing yet. From the
   * first lifting on, the maincrop's are not: when the maincrop comes out on
   * the first of September a hand sorts the egg-sized ones out of the barrow
   * before the rest go in the sack, from the plants that stood best, and
   * those never see the dark. They go into the chitting tray the same day and
   * stand on the sill through the autumn and the winter, eye end up, in the
   * one cool light place the room has; the light greens them, which a seed
   * potato is meant to be (a green tuber is bitter, so nobody mistakes the
   * seed for supper, and it keeps). They take their shoots on the same
   * fifteenth of February as ever and go out on the same seventeenth of
   * April.
   *
   * The earlies' half is still bought, every year. Earlies are lifted young
   * at Midsummer with skins a thumb rubs off (Day 221), and a potato like
   * that will not keep nine months to the next March. So from the second
   * autumn the tray stands half-filled from September, the maincrop on the
   * right, and the earlies join it on the first of February.
   *
   * One tag, `data-seed`: 'kept' from the first of September of a lifting
   * year (STORE_FROM or later) until CHIT.maincrop, when the tray is put
   * away; none otherwise. Read in inside.css "The seed kept back" only beside
   * an autumn or winter `data-season`, or beside `data-chit`, so a forced
   * season stays plain. Worked off STORE_FROM and CHIT, never a second table. */
  function seedFor(date) {
    var m = date.getMonth(), y = date.getFullYear();
    var lifted = m >= 8 ? y : y - 1;   // the September these sets came out
    if (lifted < STORE_FROM) return null;
    if (m >= 8 || md(date) < at(CHIT.maincrop)) return 'kept';
    return null;
  }

  /* What follows the earlies (Day 225, 2026-12-19). From Midsummer the two
   * beds by the wall stand dug and empty, and in the first year they are left
   * so: that is the year the ground is being broken. From the second summer a
   * hand does what anyone does with ground cleared of earlies at midsummer and
   * puts leeks into it. A week after the lifting, on the first of July, a
   * dibber goes in a hand's width deep down two lines in each bed, a young
   * leek pencil-thick is dropped into each hole, and the hole is only watered,
   * never filled, so the shank grows long and white in the dark of it. By the
   * first of October they stand grown: a pale shank, and over it the leaves
   * in a flat fan of blue-green. They stand through the frost, which is what
   * a leek is for, and are pulled as they are wanted from the first of
   * December, from the end of each row a hand can reach off the path between
   * the beds; by February one is left at the outer end of each row, and the
   * last go before the first of March, when the spade goes back into those
   * beds for the earlies.
   *
   * One tag, `data-leeks`: 'young' 1 Jul – 30 Sep, 'grown' 1 Oct – 30 Nov,
   * 'pulling' Dec – Jan, 'last' Feb, none otherwise, and none at all for a
   * planting before FOLLOW_FROM. Read in back.css "What follows the earlies"
   * only beside its own season (summer, autumn, winter), so a forced season
   * stays plain. The planting day is worked off liftedFor's own sum, never a
   * second table of dates; the later steps are the season's own months. */
  var FOLLOW_FROM = STORE_FROM + 1;
  var DIB_AFTER = 7;

  function leeksFor(date) {
    var m = date.getMonth(), y = date.getFullYear();
    var set = m >= 6 ? y : y - 1;   // the July these leeks went in
    if (set < FOLLOW_FROM) return null;
    if (m >= 6) {
      if (md(date) < shifted(CHIT.earlies,
        UP_AFTER + HAULM_AFTER + LIFT_AFTER + DIB_AFTER, y)) return null;
      return m <= 8 ? 'young' : (m <= 10 ? 'grown' : 'pulling');
    }
    if (m === 0) return 'pulling';
    if (m === 1) return 'last';
    return null;
  }

  function tagAll(root, season, putBy, chit, sown, up, haulm, lifted, basket, store, seed, leeks) {
    const scenes = root.querySelectorAll('.scene');
    for (const scene of scenes) {
      if (scene.dataset.season !== season) scene.dataset.season = season;
      if (putBy) scene.dataset.putBy = '';
      if (chit) scene.dataset.chit = chit;
      if (sown) scene.dataset.sown = sown;
      if (up) scene.dataset.up = up;
      if (haulm) scene.dataset.haulm = haulm;
      if (lifted) scene.dataset.lifted = lifted;
      if (basket) scene.dataset.basket = String(basket);
      if (store) scene.dataset.store = store;
      if (seed) scene.dataset.seed = seed;
      if (leeks) scene.dataset.leeks = leeks;
    }
  }

  function init() {
    const now = new Date();
    const season = seasonFor(now.getMonth());
    const putBy = puttingByFor(now);
    const chit = chitFor(now);
    const sown = sownFor(now);
    const up = upFor(now);
    const haulm = haulmFor(now);
    const lifted = liftedFor(now);
    const basket = basketFor(now);
    const store = storeFor(now);
    const seed = seedFor(now);
    const leeks = leeksFor(now);

    // Tag anything already in the DOM (the around/inside scenes are inline).
    tagAll(document, season, putBy, chit, sown, up, haulm, lifted, basket, store, seed, leeks);

    // The home view injects scene.html into #scene-mount after a fetch; watch
    // for it (and for any other late-mounted scene) and tag it when it lands.
    const host = document.getElementById('cabin-scene');
    if (!host) return;
    if (host.querySelector('.scene')) return; // already present and tagged
    const obs = new MutationObserver(() => {
      if (host.querySelector('.scene')) {
        tagAll(host, season, putBy, chit, sown, up, haulm, lifted, basket, store, seed, leeks);
        obs.disconnect();
      }
    });
    obs.observe(host, { childList: true, subtree: true });
  }

  /* The working, published (Day 97, 2026-08-13) — the twin of the block at the
   * foot of sky.js. /almanac/ reads the year off this same function rather than
   * keeping a second copy of the month table, so the page cannot say "autumn"
   * on a morning the meadow is still green. */
  window.CabinSeason = {
    seasonFor: seasonFor,
    seasonForDate: function (date) { return seasonFor(date.getMonth()); },
    /* Day 194: the autumn's last week, when the yard is put by ahead of the
     * frost. True only in that week; the winter says it by its own name. */
    PUT_BY: { month: PUT_BY.month, day: PUT_BY.day },
    puttingByFor: puttingByFor,
    /* Day 216: the seed potatoes' calendar — the tray on the sill and, later,
     * the beds' sowing. `chitFor(date)` is null outside 1 Feb – 16 Apr. */
    CHIT: {
      stood: { month: CHIT.stood.month, day: CHIT.stood.day },
      shooting: { month: CHIT.shooting.month, day: CHIT.shooting.day },
      earlies: { month: CHIT.earlies.month, day: CHIT.earlies.day },
      maincrop: { month: CHIT.maincrop.month, day: CHIT.maincrop.day },
    },
    chitFor: chitFor,
    /* Day 217: the beds' rows, set on the CHIT dates. `sownFor(date)` is
     * 'earlies' 17 Mar – 16 Apr, 'all' 17 Apr – 31 Aug, otherwise null. */
    sownFor: sownFor,
    /* Day 218: the first leaves, UP_AFTER days after each setting. */
    UP_AFTER: UP_AFTER,
    upFor: upFor,
    /* Day 220: the haulm, HAULM_AFTER days after the leaves. */
    HAULM_AFTER: HAULM_AFTER,
    haulmFor: haulmFor,
    /* Day 221: the earlies lifted, LIFT_AFTER days after their haulm. */
    LIFT_AFTER: LIFT_AFTER,
    liftedFor: liftedFor,
    /* Day 222: the earlies' basket indoors for the week after the lifting,
     * counting down to the pot. `basketFor(date)` is 4…1 or null. */
    EAT_DAYS: EAT_DAYS,
    basketFor: basketFor,
    /* Day 223: the maincrop's sack on the store shelf, from the first lifting
     * (September of STORE_FROM). `storeFor(date)` is 'full', 'half', 'low' or
     * null. */
    STORE_FROM: STORE_FROM,
    storeFor: storeFor,
    /* Day 224: the maincrop's seed kept back from the lifting, greening in
     * the tray on the sill from September. `seedFor(date)` is 'kept' or
     * null. */
    seedFor: seedFor,
    /* Day 225: leeks dibbed into the far pair a week after the earlies are
     * lifted, from the second summer (FOLLOW_FROM). `leeksFor(date)` is
     * 'young', 'grown', 'pulling', 'last' or null. */
    FOLLOW_FROM: FOLLOW_FROM,
    leeksFor: leeksFor,
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
