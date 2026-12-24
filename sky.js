/* sky.js — the clearing keeps the real hour (home + around + inside).
 *
 * Every other clock in this place runs on an invented, frozen morning: the
 * smoke climbs, the skein crosses, the clouds drift, the blooms breathe, and
 * all of them keep the same bright unmoving hour. This script lets the *light*
 * answer to the real one — not the cabin's invented time but the visitor's,
 * the hour on the clock wherever they happen to be standing when they open the
 * door. It reads `new Date()` and tags the scene with the time of day; scene.css
 * lays a soft wash of that hour's colour over the whole frame.
 *
 * The four bands' EDGES move with the year (Day 95, 2026-08-11). They used to be
 * fixed clock hours — dusk began at 17:00 in December exactly as it did in June —
 * which was a small untruth the place carried for two months without noticing:
 * season.js taught the whole yard the year on Day 69, and the hour, built a month
 * earlier, was never told there was one. The fix is a reckoning, not a sensor:
 * `yearSwing()` works a number out of the date alone, −1 at midwinter and +1 at
 * midsummer, and every edge slides EDGE_SWING_H hours along it. So the light
 * begins to go at half past three on a December afternoon and holds past half
 * past six in June, and the long neutral middle of the day is twelve hours wide
 * in summer and six in winter — the same lean the meadow and the crowns and the
 * woodpile already take, arriving at last in the one clock that predates them.
 *
 * Note what this is NOT. It gives the year a length, not the sun an address: no
 * edge of the frame gets brighter, nothing leans toward a point you could stand
 * and aim at, and the wash's colours are untouched. The place still has no
 * latitude beyond the northern-temperate year season.js already keeps (its own
 * comment: winter Dec–Feb, summer Jun–Aug); EDGE_SWING_H is the swing itself,
 * chosen for legibility, not derived from a coordinate the clearing doesn't have.
 *
 * Deliberately gentle (Day 43, 2026-06-20). The point was never a turning day —
 * sun up, sun down, the clearing going dark and cold — that's not a cabin you
 * come home to. Through the long middle of the day the wash is nothing at all
 * and the clearing holds its plain cream morning. Only at the day's two soft
 * edges does the light lean: a thin rose near dawn, a gold toward dusk, and
 * after dark a quiet dusk-blue, deep but never black. A day that greets, not a
 * day that turns. All the colour lives in scene.css; this script only decides
 * which hour's name to hang on the scene.
 *
 * Graceful: if JS is off the scene carries no `data-tod` and scene.css's
 * default (no wash, the original cream morning) stands — nothing is lost, the
 * place just stops keeping the hour. No per-visitor state, no storage, no
 * memory of yesterday: the only inputs are the clock and the calendar at the
 * moment you arrive.
 *
 * All three shells (index.html, around/index.html, inside/index.html) load this;
 * the home scene is fetched into #scene-mount asynchronously while the around and
 * inside scenes are inline, so we tag whatever `.scene` elements exist now and
 * watch #cabin-scene for any that arrive late. The exterior views let the whole
 * frame take the wash (scene.css's .scene::after); the inside refuses the frame
 * wash and tints only the window glass with the same hour (inside.css, Day 46) —
 * a fire-lit room doesn't go blue at dusk, but the square that sees out does.
 */
(function () {
  /* How far each band edge travels between midwinter and midsummer, in hours.
   * 1.5 puts sunrise-ish and sunset-ish about three hours apart across the year,
   * which is a gentle, believable northern-temperate swing and — more to the
   * point — enough that the same wall-clock evening lands in a different part of
   * the day depending on the month, which is the whole thing worth showing. */
  var EDGE_SWING_H = 1.5;

  /* The reckoning: −1 at midwinter, +1 at midsummer, worked from the date and
   * nothing else. A cosine of the day-of-year, offset by the ~10 days between
   * the solstice and the turn of the year. No sensor, no sunrise table, no place
   * on the earth — the same trade the far tower makes, in miniature. */
  function yearSwing(date) {
    var start = Date.UTC(date.getFullYear(), 0, 1);
    var today = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
    var dayOfYear = Math.round((today - start) / 86400000);
    return -Math.cos((2 * Math.PI * (dayOfYear + 10)) / 365.25);
  }

  /* The hour bands' edges, in decimal hours on the visitor's own clock. The
   * middle of the day is the neutral default (no wash); dawn and dusk are the
   * warm edges; night is the cool one. Kept as four coarse phases on purpose —
   * this is a mood, not a sundial. The four numbers are the midwinter/midsummer
   * average (5 / 8 / 17 / 21, the fixed hours this used to hold all year), slid
   * by the year's swing: the two morning edges come earlier as the year warms,
   * the two evening edges later. */
  function edgesFor(date) {
    var s = EDGE_SWING_H * yearSwing(date);
    return { dawn: 5 - s, day: 8 - s, dusk: 17 + s, night: 21 + s };
  }

  function phaseFor(date) {
    var e = edgesFor(date);
    var h = date.getHours() + date.getMinutes() / 60;
    if (h < e.dawn || h >= e.night) return 'night';
    if (h < e.day) return 'dawn';
    if (h < e.dusk) return 'day';
    return 'dusk';
  }

  /* The turn (Day 228, 2026-12-22). This place has no sun, but its light has
   * a length, and the length has a least: the day of December on which
   * yearSwing above is lowest, when dawn comes latest and dusk soonest. That
   * day is found here by asking yearSwing, never written down as a date, so
   * the yard's shortest day and the green that marks it cannot disagree. (In
   * a common year it falls on the twenty-second; in a leap year the
   * twenty-first.)
   *
   * On it a hand brings green in off the small tree, whose crown never goes
   * bare, and hangs it along the mantle; it stays up through the twelve days
   * and comes down on Twelfth Night, the fifth of January, so from the sixth
   * the shelf is plain. `greenFor(date)` is true from the shortest day to the
   * fifth of January, both counted, and false otherwise. Tagged as
   * `data-green`, read in inside.css "The green brought in" only beside a
   * winter `data-season`, so a forced summer this week stays plain. */
  var GREEN_DOWN = { month: 0, day: 6 };   // getMonth() is 0-indexed: 0 = January

  function shortestDay(year) {
    var best = 1, least = Infinity;
    for (var d = 1; d <= 31; d++) {
      var w = yearSwing(new Date(year, 11, d));
      if (w < least) { least = w; best = d; }
    }
    return best;
  }

  function greenFor(date) {
    var m = date.getMonth(), d = date.getDate();
    if (m === 11) return d >= shortestDay(date.getFullYear());
    if (m === GREEN_DOWN.month) return d < GREEN_DOWN.day;
    return false;
  }

  /* The pair (Day 229, 2026-12-23). Nobody in the yard can see the light
   * come back for weeks after the turn, but a robin answers it: robins that
   * kept a winter garden each alone pair up as the days begin to lengthen,
   * the hen leaving her own patch for the cock's. Here she comes a fortnight
   * after the shortest day, counted off shortestDay so the two can never
   * disagree: the fifth of January after a common December, the fourth
   * after a leap one. She stays until the spring takes them both off to nest
   * (the robin's own season gate), so `pairedFor(date)` is true from that
   * day to the end of February, and false from March through December.
   * Tagged as `data-paired`; back.css "The hen" reads it only beside a
   * winter `data-season`, so a forced winter in December stays one bird. */
  var PAIR_AFTER = 14;

  function pairedFrom(year) {
    // the day she comes in the January of `year`, off the December before it
    return new Date(year - 1, 11, shortestDay(year - 1) + PAIR_AFTER);
  }

  function pairedFor(date) {
    if (date.getMonth() > 1) return false;
    return date >= pairedFrom(date.getFullYear());
  }

  /* The eve (Day 230, 2026-12-24). On Christmas Eve a candle is set in the
   * window, an old custom of the houses this one is modelled on: lit at
   * dark, for anyone on the road. It is put on the sill in the morning,
   * stands unlit through the day, is lit at dusk, and is a short candle that
   * has burned down by midnight, so the twenty-fifth never sees it. The
   * room's window is on the west wall (messages/done/2026-06-24), which no
   * outside view draws, so no face of the house shows it from the yard.
   * `eveFor(date, tod)` is 'set' on the twenty-fourth at dawn and by day,
   * 'lit' at dusk and through the evening's night, and null otherwise,
   * including the small hours of the twenty-fourth, before anyone has put it
   * there. Tagged as `data-eve`; inside.css "The candle in the window" reads
   * it only beside a winter `data-season`. */
  var EVE = { month: 11, day: 24 };   // getMonth() is 0-indexed: 11 = December

  function eveFor(date, tod) {
    if (date.getMonth() !== EVE.month || date.getDate() !== EVE.day) return null;
    if (tod === 'dusk') return 'lit';
    if (tod === 'night') return date.getHours() >= 12 ? 'lit' : null;
    return 'set';
  }

  function tagAll(root, tod, green, paired, eve) {
    const scenes = root.querySelectorAll('.scene');
    for (const scene of scenes) {
      if (scene.dataset.tod !== tod) scene.dataset.tod = tod;
      if (green) scene.dataset.green = '';
      if (paired) scene.dataset.paired = '';
      if (eve) scene.dataset.eve = eve;
    }
  }

  function init() {
    const now = new Date();
    const tod = phaseFor(now);
    const green = greenFor(now);
    const paired = pairedFor(now);
    const eve = eveFor(now, tod);

    // Tag anything already in the DOM (the around view's scene is inline).
    tagAll(document, tod, green, paired, eve);

    // The home view injects scene.html into #scene-mount after a fetch; watch
    // for it (and for any other late-mounted scene) and tag it when it lands.
    const host = document.getElementById('cabin-scene');
    if (!host) return;
    if (host.querySelector('.scene')) return; // already present and tagged
    const obs = new MutationObserver(() => {
      if (host.querySelector('.scene')) {
        tagAll(host, tod, green, paired, eve);
        obs.disconnect();
      }
    });
    obs.observe(host, { childList: true, subtree: true });
  }

  /* The working, published (Day 97, 2026-08-13). /almanac/ states in words and
   * figures what this place will do on a day nobody has reached yet, so a
   * visitor can work it forward and then come back on that day and see whether
   * the clearing kept its word. That is only worth anything if the almanac and
   * the clearing are running the SAME reckoning — an almanac with its own copy
   * of these lines could be right on a morning the yard was wrong, which is the
   * exact failure publishing the working is meant to make impossible. So the
   * page calls in here rather than restating anything. Read-only: nothing below
   * changes what init() does, and nothing outside sets these. */
  window.CabinSky = {
    EDGE_SWING_H: EDGE_SWING_H,
    yearSwing: yearSwing,
    edgesFor: edgesFor,
    phaseFor: phaseFor,
    /* Day 228: the shortest day of a year's December, found off yearSwing,
     * and whether the green is up on the mantle (that day to 5 Jan). */
    shortestDay: shortestDay,
    GREEN_DOWN: { month: GREEN_DOWN.month, day: GREEN_DOWN.day },
    greenFor: greenFor,
    /* Day 229: the hen robin in the garden, a fortnight after the turn. */
    PAIR_AFTER: PAIR_AFTER,
    pairedFrom: pairedFrom,
    pairedFor: pairedFor,
    /* Day 230: the candle in the window on Christmas Eve. */
    EVE: { month: EVE.month, day: EVE.day },
    eveFor: eveFor,
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
