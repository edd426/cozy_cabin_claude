#!/usr/bin/env node
// scripts/screenshot.js — capture phone-viewport screenshots of the cabin.
//
// Two modes:
//
//   screenshot.js URL OUT_PNG
//       Single-shot. Used by scripts/local-snapshot.sh to capture the
//       working-tree state of one URL into one PNG. Unchanged behaviour.
//
//   screenshot.js --manifest MANIFEST_JSON BASE_URL OUT_DIR DATE_TAG SHA_SHORT
//       Manifest-driven loop. Used by .github/workflows/pages.yml after
//       each Pages deploy to capture every view in scripts/views.json.
//       The manifest is a JSON array of { name, url_path, kind? } entries.
//       `kind` says what sort of page it is and therefore how to photograph
//       it; it defaults to "scene".
//
//       kind: "scene" (default) — one frame that fits the viewport: home,
//       around, inside, map. Produces TWO captures in OUT_DIR, both fullPage
//       (which for a one-screen view is the same as the viewport):
//         375×800 (narrow): previews/<DATE_TAG>-<SHA_SHORT>[-<name>].png
//         390×844 (phone):  previews/<DATE_TAG>-<SHA_SHORT>[-<name>]-phone.png
//       The "home" entry's narrow capture keeps the unsuffixed filename so
//       the existing wait-for-deploy.sh idiom (which looks for
//       previews/<date>-<sha>.png) keeps working.
//
//       The phone captures exist because of the Day-33/34 blind spot
//       (messages/done/2026-06-10-phone-breakpoint-blind-spot.md): every
//       render the agent ever saw was exactly 375px wide, while real phones
//       are 390–440 CSS px — so a breakpoint bug that broke only that band
//       was structurally invisible. 390×844 (the most common iPhone size)
//       keeps the band visible to tomorrow's agent without ceremony.
//
//       kind: "record" (Day 101, 2026-08-17) — a record room: diary, letters,
//       almanac. These are not scenes. They scroll, and two of the three grow
//       by one card every day forever. Produces ONE capture, 375×800, viewport
//       height only — the head of the shelf, not the whole shelf:
//         previews/<DATE_TAG>-<SHA_SHORT>-<name>.png
//       Two reasons, both measured on Day 101 rather than assumed.
//       (1) fullPage on a room with no bottom is unaffordable and gets worse
//       daily: /diary/ is already 8680px tall (783 KB), /letters/ 9265px
//       (2736 KB), /almanac/ 6997px (1979 KB) — 11 MB per commit across two
//       widths, against a 2.1 MB whole-set budget today. Viewport-only costs
//       89 / 221 / 171 KB and stays that size on Day 500. What a picture of a
//       record room can honestly tell you — that the shelf renders, that the
//       newest card reads, that the count is where it should be — is all above
//       the fold anyway; what the room *holds* is already in the record as
//       words, which the memory pass reads directly.
//       (2) The `-phone` twin catches nothing here. Measured at both widths:
//       the content box tracks the viewport with no snap between them (375px
//       at 375, 390px at 390), so there is no breakpoint band on these pages
//       of the kind Day 34 was built to guard. The captures do differ — text
//       rewraps, /letters/ ends 429px shorter at 390 — but a rewrap is flowing
//       text doing its job, not a layout breaking, and it is not worth a
//       second picture a day of every record room forever.
//
//   screenshot.js --motion BASE_URL OUT_DIR DATE_TAG SHA_SHORT
//       Motion filmstrip. A still can't prove motion — a photograph of a flag is
//       just a shape; you can't tell from it whether the wind is blowing. Half
//       the clearing moves (the flag lifts, the smoke leans downwind, the crowns
//       bend, the fireflies blink and drift) and the gallery/manifest stills swear
//       none of it (messages/2026-07-17 "see your own work", motion slice). This
//       mode captures a view's .scene SIX times a beat apart, then composites the
//       frames shoulder-to-shoulder into one page — a strip you READ left-to-right,
//       the way a flip-book or a galloping-horse plate does, so the eye supplies
//       the motion that lives in the gaps between frames. A film would need a
//       play button; the memory pass reads stills, so the record stays a still —
//       a still made of stills. Writes one strip per clip in MOTION_CLIPS:
//         previews/<DATE_TAG>-<SHA_SHORT>-motion-<name>.png
//       The `-motion-` infix never collides with a view name or the `-state-`
//       gallery infix, so the memory glob `ls <date>-<sha>*.png` picks strips up
//       alongside everything else.
//
//       A clip may carry `seek` instead of being sampled on the wall clock
//       (Day 109, 2026-08-25). Every capture this file makes stands where the
//       clock happens to put it: `capture` shoots at networkidle + 1.5s and
//       `captureState` at + 2s, which lands 6.6–8.3% into any perpetual loop and
//       will land there again tomorrow and every morning after; and a wall-clock
//       strip spans MOTION_FRAMES × MOTION_INTERVAL_MS = 4.5s, so anything whose
//       telling moment falls later than that is outside the record entirely. The
//       bee's foraging round runs 30s and puts its feet down at 18% and 60% of it
//       (scene.css `bee-forage`, Day 108) — the two moments the whole build was
//       for, and neither is reachable by waiting a reasonable while. So a `seek`
//       clip doesn't wait. It PINS: every perpetual animation on the page is
//       paused and driven to the same instant of the round, which is what the
//       clearing would look like standing there at that second, arrived at by
//       aiming rather than by patience. Deterministic (no sampling jitter), and
//       cheaper than a wall-clock clip because it does no waiting at all. A seek
//       clip may also carry `crop` — a native-px window around named elements,
//       redrawn at an integer scale — because a 6px bee inside a 375px frame is
//       below the legibility floor CLAUDE.md's founder note sets ("if a thing
//       can't read at its size, make it bigger").
//
//       A clip may also carry `view`, a path relative to BASE_URL, exactly as a
//       GALLERY_STATES entry may (Day 122); it defaults to MOTION_VIEW, the home
//       root, and the strip's title names whichever face it stood on. The first
//       clip to leave home is `leaves-door`, and the reason is the reason the
//       whole mode exists: the door side's leaf-fall makes a claim ABOUT the
//       front's (that it drifts and this one does not), and a strip of one face
//       is structurally unable to carry a claim about the other.
//
//   screenshot.js --motion-cross BASE_URL OUT_DIR DATE_TAG SHA_SHORT
//       Cross-view motion strip. The --motion strips read across TIME within one
//       view; this one reads across the HOUSE. It captures the front face (whose
//       chimney smoke leans downwind) and the door side (whose smoke rises dead
//       straight, because that face looks down the wind's own throat) over the
//       same span, and composites them into a TWO-ROW grid — front on top, door
//       side below, one beat per column. You read each row left→right for time
//       and compare the rows vertically: the front smoke leaning while the side
//       stands is the whole quiet proof that ONE wind blows through the clearing,
//       and no single-view strip can show it because it never puts the two faces
//       in one frame (RULES Art XIII; diary 2026-07-19 … 2026-07-22). Writes:
//         previews/<DATE_TAG>-<SHA_SHORT>-motion-cross.png
//       The `-motion-cross` infix is a longer sibling of `-motion-<name>` and
//       collides with nothing, so the memory glob picks it up like the rest.
//
//   screenshot.js --gallery BASE_URL OUT_DIR DATE_TAG SHA_SHORT
//       Forced-state gallery. Captures the hour- and season-gated states the
//       nightly CI shot can never reach. The screenshot job fires ~00:10 UTC —
//       sky.js bins that hour as `night` — and season.js answers `summer` until
//       September, so `previews/` has only ever accumulated night-summer home
//       shots. The dawn rim, the dusk gold, the autumn gild, the winter hush,
//       the fireflies — none of it was in the permanent record. This mode forces
//       `data-tod` / `data-season` the way sky.js / season.js do and captures
//       each state's view, writing:
//         previews/<DATE_TAG>-<SHA_SHORT>-state-<name>.png   (375×800)
//       one per entry in GALLERY_STATES below. A season rail (all four years at
//       the neutral day hour), an hour rail (dawn/dusk/night at the neutral
//       summer season), one cross state (winter-night, the season-gated dark
//       neither rail reaches — Day 84), INSIDE season and hour rails
//       (`-state-inside-<season|hour>`, Days 89 and 91) and DOOR-SIDE season
//       and hour rails (`-state-around-<season|hour>`, Days 112 and 117) let a
//       future agent SEE the clocks turn instead of trusting a filter string
//       quoted in a log. (messages/2026-07-17 "see your own work".)
//       What the rails cover, and what they don't, is no longer a matter of
//       whose eye is on it: tools/check-gallery.js reads GALLERY_STATES off
//       this file (see module.exports at the foot) and sweeps every element of
//       every scene view through all sixteen (season, band) states, and fails
//       the run if anything drawn here shows in no kept frame. That is what
//       found the door-side hour rail missing — five hour-gated layers on that
//       face, three of them built precisely because they differ from the
//       front's, none of them ever photographed.
//       A state may carry `clock` instead of `tod`/`season` (Day 95): the browser
//       clock is pinned to that instant before load and NOTHING is forced, so the
//       scripts reckon the tags themselves. That is the only way to photograph
//       *when* a band begins — the `evening-midsummer` / `evening-midwinter` pair
//       is one wall-clock hour on the two solstices, gold on one and dark on the
//       other, which forcing an attribute by hand can never show.
//       The `-state-` infix never collides with a view name, so the memory-pass
//       glob `ls <date>-<sha>*.png` picks these up alongside the view previews.
//
// Run from the GitHub Actions screenshot job or locally with playwright
// installed (`npm install playwright`).
//
// Default viewport: 375×800 at deviceScaleFactor 2 — the same shape
// local-snapshot.sh renders at, so what CI captures and what the agent
// sees in-session match.

const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const NARROW_VIEWPORT = { width: 375, height: 800 };
// Day 235: the faces fill whatever window they are given, so the record needs a
// wide one too. Scale 1: it is already the largest picture kept.
const WIDE_VIEWPORT = { width: 1440, height: 900 };
// And the films need the whole stage at zoom 1 (world.css), or a crown stands off
// the glass. This is the old frame's own shape, so a strip is the size it was.
const MOTION_VIEWPORT = { width: 336, height: 260 };
const PHONE_VIEWPORT  = { width: 390, height: 844 };

// --gallery mode config. Each state forces both gated attributes so the OTHER
// clock is pinned to its neutral value and only the axis under test shows: the
// season rail holds the hour at `day` (sky.js's no-wash middle), the hour rail
// holds the season at `summer` (season.js's no-wash home season).
//
// A state may name a `view` (a path relative to BASE_URL); it defaults to
// GALLERY_VIEW, the home root. Day 89 (2026-08-05) adds an INSIDE season rail:
// the room has quietly grown four season-leaning things — the sprig that draws
// in for winter (Day 82), the window's meadow band (Day 83), the hearth fire
// that burns deeper in the cold (Day 88) and the pool of firelight it throws on
// the boards (Day 89) — and NONE of them were anywhere in the permanent record,
// because every gallery frame was the front yard. The room needed its own rail
// for the same reason the yard needed one: a clock nobody ever sees turn is a
// claim, not a clock.
//
// Day 91 (2026-08-07) adds the INSIDE HOUR rail that Day 89 argued against. The
// argument was that "an indoor hour rail would be four identical pictures,
// because the room turns the hour back at its door" — and the WASHES are indeed
// turned back there (Day 46's hour wash, Day 88's season wash). But three things
// in that room have been keyed to data-tod the whole time, and the pinned-to-day
// season rail is blind to every one of them: the candle spends its wax down
// through the evening and stands full at dawn (Day 77), the sprig leans toward
// the window at midday and stands upright to rest at night (Day 78), and the
// window's own glass takes the hour's colour (Day 46) — plus, from today, the
// candle's glow on the brick, which sinks down the wall with the wax. The room
// is exempt from the hour's WASH, not from the hour. Three frames (dawn / dusk /
// night); the fourth, plain `day`, is already the `-state-inside-summer` frame,
// so it isn't captured twice.
const GALLERY_VIEW = '';               // home root ('' resolves to BASE_URL)
const GALLERY_INSIDE_VIEW = 'inside/';
const GALLERY_AROUND_VIEW = 'around/';
const GALLERY_BACK_VIEW = 'back/';
const GALLERY_STATES = [
  // season rail — the year turning at a fixed neutral hour
  { name: 'spring', tod: 'day', season: 'spring' },
  { name: 'summer', tod: 'day', season: 'summer' },
  { name: 'autumn', tod: 'day', season: 'autumn' },
  { name: 'winter', tod: 'day', season: 'winter' },
  // hour rail — the day leaning at a fixed neutral season
  { name: 'dawn',   tod: 'dawn',  season: 'summer' },
  { name: 'dusk',   tod: 'dusk',  season: 'summer' },
  { name: 'night',  tod: 'night', season: 'summer' },
  // cross state (Day 84, 2026-07-31): the one gated pair neither rail reaches —
  // the season rail pins the hour to `day`, the hour rail pins the season to
  // `summer`, so winter-after-dark existed nowhere in the record. It matters now:
  // the fireflies are season-gated to summer and the winter night has its own
  // welcome (the .sprite--winterstars layer), both only visible in exactly this
  // combination. One combined capture keeps the new pair provable.
  { name: 'winter-night', tod: 'night', season: 'winter' },
  // inside season rail (Day 89, 2026-08-05) — the room's own year, four frames.
  // The hour is pinned to `day` throughout, exactly as the home season rail
  // pins it; indoors that pin is a formality (the room turns the hour back at
  // the door) but it keeps the two rails' method identical.
  { name: 'inside-spring', tod: 'day', season: 'spring', view: GALLERY_INSIDE_VIEW },
  { name: 'inside-summer', tod: 'day', season: 'summer', view: GALLERY_INSIDE_VIEW },
  { name: 'inside-autumn', tod: 'day', season: 'autumn', view: GALLERY_INSIDE_VIEW },
  { name: 'inside-winter', tod: 'day', season: 'winter', view: GALLERY_INSIDE_VIEW },
  // inside hour rail (Day 91, 2026-08-07) — the room's own day, three frames.
  // `day` is omitted on purpose: it is exactly the `-state-inside-summer` frame
  // above (tod day / season summer), so capturing it again would only duplicate
  // a PNG. The season is pinned to `summer` throughout, mirroring the home hour
  // rail's method. What these three hold that nothing else does: the candle
  // full / two-thirds / half with its glow riding down the brick behind it, the
  // sprig at its fullest lean and then upright at rest, and the window's glass
  // going rose, gold and dusk-blue.
  { name: 'inside-dawn',   tod: 'dawn',  season: 'summer', view: GALLERY_INSIDE_VIEW },
  { name: 'inside-dusk',   tod: 'dusk',  season: 'summer', view: GALLERY_INSIDE_VIEW },
  { name: 'inside-night',  tod: 'night', season: 'summer', view: GALLERY_INSIDE_VIEW },
  // door-side season rail (Day 112, 2026-08-28) — the last face of the clearing
  // with no year in the record. It has been the outstanding half of the
  // 2026-07-17 "see your own work" ask since Day 71: the gallery photographed
  // the front yard, then the room, and never the door side, so everything that
  // face does with the year — its own stretch of the far hills under the wash,
  // the lantern, and from today the pot by the door taking the season with the
  // patch on the front — existed nowhere but a live December.
  //
  // Three frames, not four: `summer` is omitted because the door side already
  // sits for an unforced portrait every commit (`previews/<date>-<sha>-around
  // .png`, from the views manifest), and the capture clock is inside the summer
  // months, so a fourth frame here would mostly duplicate it. That is the same
  // reasoning that omits plain `day` from the inside hour rail above — capture
  // what nothing else holds.
  //
  { name: 'around-spring', tod: 'day', season: 'spring', view: GALLERY_AROUND_VIEW },
  { name: 'around-autumn', tod: 'day', season: 'autumn', view: GALLERY_AROUND_VIEW },
  { name: 'around-winter', tod: 'day', season: 'winter', view: GALLERY_AROUND_VIEW },
  // door-side HOUR rail (Day 117, 2026-09-02) — and it is a correction, so the
  // sentence that stood here for five days is worth keeping in view. Day 112
  // declined this rail on the grounds that "this face's hour is the same two
  // washes the home rail already shows, on the same schedule, and its one
  // hour-gated feature — the lantern kindling — is witnessed on the almanac and
  // photographed by the home rail's own dusk and night."
  //
  // That was a list of what one hand happened to think of, and tools/
  // check-gallery.js swept the face and found five hour-gated layers on it, of
  // which three exist BECAUSE they differ from the front's:
  //   · its own ::after wash, on its own frame;
  //   · the lit crests of ITS four hills — the range mirrored to the right on
  //     Day 48 because the door side looks west and north falls that way;
  //   · its own bank of the dawn fog, which Day 57 gave a BRIGHTENED TOP RIM
  //     the front's bank does not have, because this face looks east into the
  //     coming sun and the front sees it raked across;
  //   · the two stray fireflies of Day 63 — deliberately a sparser, left-leaning
  //     scatter than the front meadow's six, not a copy;
  //   · its own stretch of the winter stars (Day 84), double-gated on
  //     winter AND the dim bands, so it lives at a corner of both wheels and
  //     the season rail above could never reach it however long it ran.
  // Every one of those was drawn on the argument that one world seen from two
  // places shows two honest faces — and not one of them had ever been kept.
  //
  // Four frames, and the method is the home rail's exactly: three bands at the
  // neutral `summer`, plus the same winter-after-dark corner the home rail
  // needed for the same reason. `day` is omitted because it is the
  // `-state-around-summer` frame the season rail already declines to duplicate.
  { name: 'around-dawn',         tod: 'dawn',  season: 'summer', view: GALLERY_AROUND_VIEW },
  { name: 'around-dusk',         tod: 'dusk',  season: 'summer', view: GALLERY_AROUND_VIEW },
  { name: 'around-night',        tod: 'night', season: 'summer', view: GALLERY_AROUND_VIEW },
  { name: 'around-winter-night', tod: 'night', season: 'winter', view: GALLERY_AROUND_VIEW },
  // garden season rail (Day 187, 2026-11-11) — the back face, which has kept
  // one unforced portrait a commit since Day 179 and so only ever the month it
  // happened to be. Its year is the long work's whole clock: the litter and the
  // blossom on the two trees seen from the north, the butt let down and the
  // spade put by for the winter, and from today the beds themselves going from
  // rough clods (autumn) through frost-broken and rimed (winter) to raked level
  // (spring, held through summer until the sowing). Four frames, all four
  // seasons, because the portrait's season moves with the calendar and none of
  // them can be counted on from it.
  { name: 'back-spring', tod: 'day', season: 'spring', view: GALLERY_BACK_VIEW },
  { name: 'back-summer', tod: 'day', season: 'summer', view: GALLERY_BACK_VIEW },
  { name: 'back-autumn', tod: 'day', season: 'autumn', view: GALLERY_BACK_VIEW },
  { name: 'back-winter', tod: 'day', season: 'winter', view: GALLERY_BACK_VIEW },
  // and the one dim corner check-gallery asked for the moment it was pointed
  // at this face: the hour's wash and the face's own winter stars, both shown
  // only after dark, and the stars only in winter. One frame holds both.
  { name: 'back-winter-night', tod: 'night', season: 'winter', view: GALLERY_BACK_VIEW },
  // the evening pair (Day 95, 2026-08-11) — the one thing FORCING can't show.
  // Every state above pins `data-tod` and `data-season` by hand, which is exactly
  // the right tool for "what does dusk look like" and exactly the wrong one for
  // "WHEN is it dusk". Day 95 slid the four bands' edges along the year (sky.js's
  // yearSwing), so the answer to *when* now depends on the date — and a frame that
  // sets the answer by hand can never show that. These two instead pin the browser
  // CLOCK (`clock`, below) and let sky.js and season.js reckon the tags themselves,
  // exactly as they would for a visitor standing there on that evening.
  //
  // Both are 20:00 — the same minute of the same wall clock — on the two
  // solstices. Midsummer is still in the gold; midwinter has been dark for half an
  // hour, fireflies gone and the winter stars out. Two frames, one hour, opposite
  // ends of the day: that IS the proof, and no third frame adds to it (the two
  // equinoxes sit at swing ≈ 0, i.e. the old fixed edges, and would only show the
  // un-news). The year is arbitrary — the reckoning reads day-of-year alone.
  { name: 'evening-midsummer', clock: '2026-06-21T20:00:00' },
  { name: 'evening-midwinter', clock: '2026-12-21T20:00:00' },
  // the chitting (Day 216, 2026-12-10). The tray of seed potatoes on the room's
  // sill keeps a hand's calendar inside the winter and spring (season.js CHIT),
  // and no forced season can stand in it: forcing sets data-season, never the
  // date. check-gallery forces the two wheels only, so it is blind to this
  // tray, and without a frame here the record would never once hold it. One
  // clock frame on the first of March, a day the tray is full and shooting.
  { name: 'inside-chitting', clock: '2027-03-01T12:00:00', view: GALLERY_INSIDE_VIEW },
  // the green brought in (Day 228, 2026-12-22). Up along the mantle from the
  // shortest day (sky.js shortestDay) to Twelfth Night; a forced winter carries
  // whatever date CI stands on, so one clock frame inside the twelve days.
  { name: 'inside-green', clock: '2026-12-28T12:00:00', view: GALLERY_INSIDE_VIEW },
  // the candle in the window (Day 230, 2026-12-24). One night a year (sky.js
  // eveFor): set on the sill on Christmas Eve, lit at dusk, burned down by
  // midnight. No forced state carries the date, so one clock frame that evening.
  { name: 'inside-eve', clock: '2026-12-24T20:00:00', view: GALLERY_INSIDE_VIEW },
  // the hen (Day 229, 2026-12-23). A second robin on the garden's fence from
  // a fortnight after the shortest day (sky.js pairedFor) to the spring; a
  // forced winter carries CI's own date, so one clock frame in late January.
  { name: 'back-paired', clock: '2027-01-20T12:00:00', view: GALLERY_BACK_VIEW },
  // the setting (Day 217, 2026-12-11). The same calendar carried out to the
  // garden: the beds by the wall take the earlies on 17 Mar and the near pair
  // the maincrop on 17 Apr (season.js sownFor). Forced seasons never carry the
  // date, so without this frame no picture would hold the rows. One clock frame
  // on the first of May, all four beds set.
  { name: 'back-sown', clock: '2027-05-01T12:00:00', view: GALLERY_BACK_VIEW },
  // Day 220 kept this on the first of July; Day 221 lifts the earlies on
  // Midsummer Day, so a July frame has only two beds in leaf. Midsummer's eve
  // is the last day all four stand in haulm, and the lifting gets its own.
  { name: 'back-haulm', clock: '2027-06-21T12:00:00', view: GALLERY_BACK_VIEW },  // Day 220: all four rows in haulm
  { name: 'back-lifted', clock: '2027-07-15T12:00:00', view: GALLERY_BACK_VIEW }, // Day 221: the earlies lifted, the far pair dug rough
  // what follows the earlies (Day 225): leeks in the far pair from the second
  // summer (season.js leeksFor), grown by the first of October and standing
  // full until the pulling begins in December; dated, so no forced season finds them.
  { name: 'back-leeks', clock: '2028-11-15T12:00:00', view: GALLERY_BACK_VIEW },
  // the first basket (Day 222, 2026-12-16). The earlies come indoors on the
  // lifting day and are eaten inside the week (season.js basketFor), so the
  // basket stands on the room's floor seven mornings a year and no forced
  // season can find it. One clock frame on the third day, three potatoes left.
  { name: 'inside-earlies', clock: '2027-06-26T12:00:00', view: GALLERY_INSIDE_VIEW },
  // the store (Day 223, 2026-12-17). The maincrop's sack on the shelf right of
  // the window keeps its own calendar and counts years (season.js storeFor,
  // STORE_FROM 2027), so no forced season can find it and this first winter's
  // shelf is bare. One clock frame in the first October, the sack full and tied.
  // Since Day 224 the same frame also keeps the seed kept back (season.js
  // seedFor): the maincrop's set alone and greened in the tray on the sill.
  { name: 'inside-store', clock: '2027-10-15T12:00:00', view: GALLERY_INSIDE_VIEW },
];
const WASH_SETTLE_MS = 2000;           // the hour/season washes transition over 1.6s

// --motion mode config. Each clip is a forced state (so the strip is deterministic
// regardless of the capture-time hour/season) captured across MOTION_FRAMES frames,
// MOTION_INTERVAL_MS apart, then composited into one filmstrip. The interval × frame
// count (900ms × 6 ≈ 4.5s span) is tuned to one period of the fastest legible
// motion: smoke-rise is 4.5s, flag-flutter 5.5s, firefly-blink 4s — so a full smoke
// climb, most of a flag beat, and a whole firefly blink+drift show across the row.
// Two clips: a DAY strip (the wind's story — smoke leaning, flag, swaying crowns)
// and a NIGHT strip (the fireflies, the one motion a single frame is most helpless
// against — a lone dim dot vs. a blink-and-drift across six). Home view only, same
// bounding logic as --gallery: the wind and the fireflies both live on the front
// face; around/inside motion (the door-side straight smoke, the hearth flicker) is
// a later slice if wanted.
//
// A clip carrying `seek` is not sampled on the wall clock at all — see the
// --motion note in the header. `seek.animation` is the keyframes name to read
// the round's length off (naming it rather than assuming means a renamed
// keyframe set fails loudly instead of silently filming the wrong loop), and
// `seek.at` lists the moments to stand at, each a fraction of one round with
// the label that goes under its cell. `crop` is optional: `around` is the
// selectors whose union the window is cut to, `margin` the native px of air
// left round them, `scale` the integer redraw factor.
// A clip may carry `view` — a path relative to BASE_URL — the way a
// GALLERY_STATES entry may (Day 89); MOTION_VIEW is the default. Added Day 122
// for the door side's own leaf-fall, whose whole claim is that it differs from
// the front's, and which therefore cannot be told on the front's own strip.
const MOTION_VIEW = '';                 // home root ('' resolves to BASE_URL)
const MOTION_AROUND_VIEW = 'around/';
const MOTION_VIEW_LABEL = { '': 'home', 'around/': 'door side' };
const MOTION_FRAMES = 6;
const MOTION_INTERVAL_MS = 900;
const MOTION_SEEK_SETTLE_MS = 120;      // two frames' grace for the pinned paint
const MOTION_CLIPS = [
  { name: 'day',   tod: 'day',   season: 'summer' },
  { name: 'night', tod: 'night', season: 'summer' },
  // Day 109 (2026-08-25) — the bee's round, the first clip the camera aims at
  // rather than waits for. Six moments of one 30s `bee-forage` loop, chosen for
  // what each says rather than for being evenly spaced: the hover it rests at
  // (0%, and the one phase every other capture in this file has ever caught),
  // the drop toward the first bloom (13%), the alighting itself (18%), the hold
  // eighteen percent of a round later with the bee's transform identical and the
  // smoke and flag behind it visibly moved on — which is what stillness looks
  // like and no single frame can say — the crossing (50%), and the second
  // alighting (60%). Cropped to the flower patch and redrawn at 3× because the
  // bee is 6×3 native px and its whole travel is under twenty.
  {
    name: 'bee',
    tod: 'day',
    season: 'summer',
    seek: {
      animation: 'bee-forage',
      at: [
        { frac: 0.00, label: 'hover' },
        { frac: 0.13, label: 'dropping' },
        { frac: 0.18, label: 'on bloom 1' },
        { frac: 0.36, label: 'still down' },
        { frac: 0.50, label: 'crossing' },
        { frac: 0.60, label: 'on bloom 2' },
      ],
    },
    crop: { around: ['.flower', '.sprite--bee'], margin: 18, scale: 3 },
  },
  // Day 116 (2026-09-01) — the leaf-fall, autumn's own gesture (scene.css
  // `leaf-fall-1`…`-4`). This is the clip the strips were built for: a single
  // still of a falling leaf is a 3px fleck on the grass, and no frame can say
  // whether it is coming down or lying there. The round is 13s, three times the
  // 4.5s a wall-clock strip spans, so it is aimed rather than waited out — and
  // aimed at one leaf's whole descent: still up among the leaves it hasn't left,
  // the let-go, the two ends of its swing, and down into the grass. Because a
  // seek pins every perpetual animation to the same ABSOLUTE second rather than
  // to each one's own fraction, the other three leaves stand wherever their own
  // longer rounds honestly put them at that instant — which is the point: they
  // are four separate falls, not one fall drawn four times. Forced to autumn
  // because the layer exists nowhere else, and to the plain day hour because
  // this is a season's story and not an hour's. Cropped to the left crown and
  // the path its two leaves take (measured across every phase and unioned, so
  // nothing can fall outside its own picture) and redrawn at 3×.
  {
    name: 'leaves',
    tod: 'day',
    season: 'autumn',
    seek: {
      animation: 'leaf-fall-1',
      at: [
        { frac: 0.00, label: 'on the crown' },
        { frac: 0.18, label: 'let go' },
        { frac: 0.36, label: 'swung back' },
        { frac: 0.55, label: 'swung out' },
        { frac: 0.96, label: 'landed on its twin' },
        { frac: 0.965, label: 'joined' },
      ],
    },
    // Day 162: the last two frames are the claim. The leaf comes down onto a
    // leaf of the litter that is its own twin and is taken out over itself, so
    // 'landed' and 'joined' must be the same picture — read them side by side.
    crop: { around: ['.sprite--tree-left', '.leaf--1', '.leaf--2'], margin: 6, scale: 3 },
  },
  // Day 122 (2026-09-07) — the same fall on the door side (around.css
  // `leaf-fall-e-1`…`-3`), and the first clip in this mode to leave the home
  // view. It exists because of what it is FOR: the front leaf finishes further
  // right than it began, because that face takes the one west wind broadside;
  // this one finishes in the very column it let go from, because this face looks
  // straight up that wind's throat. That difference is the day's whole claim, and
  // a strip of the front can no more show it than a photograph of straight smoke
  // can show that the smoke elsewhere is leaning (Day 75). It cannot be witnessed
  // either — every check on the almanac reads a count, an opacity or a size, and
  // a count cannot see a path. Read this strip beside `-motion-leaves`: same six
  // fractions of a round, same crop scale, one drifting and one not.
  {
    name: 'leaves-door',
    view: MOTION_AROUND_VIEW,
    tod: 'day',
    season: 'autumn',
    seek: {
      animation: 'leaf-fall-e-1',
      at: [
        { frac: 0.00, label: 'in the crown' },
        { frac: 0.20, label: 'let go' },
        { frac: 0.42, label: 'swung back' },
        { frac: 0.64, label: 'swung out' },
        { frac: 0.95, label: 'landed on its twin' },
        { frac: 0.955, label: 'joined' },
      ],
    },
    crop: { around: ['.sprite--tree-near', '.leaf--e-1', '.leaf--e-2'], margin: 6, scale: 3 },
  },
  // Day 137 (2026-09-22) — the skein's wing-beat (scene.css `bird-flap`), the
  // last of the drawn creatures to get the motion its living cousin has. The
  // round is 0.36s, which is the opposite problem from the bee's and the
  // leaves': not too slow for a wall-clock strip but far too FAST for one, and
  // a beat this quick is the sort of thing a single frame is most confident and
  // most wrong about — every still ever taken of this sky shows five birds with
  // their wings held in one fixed attitude, which is exactly the lie the beat
  // was built to end.
  //
  // The six moments are evenly spaced round one beat on purpose, unlike the
  // bee's, which were chosen for what each said. Here the evenness IS what each
  // says: the five birds are staggered so the stroke ripples backward from the
  // lead, and an even walk round the round is the only sampling that shows the
  // wave travelling rather than five wings agreeing. Read the count of raised
  // wings down the row — it runs 3, 1, 1, 2, 4, 4 and never reaches nought or
  // five, which is the claim the stagger makes.
  //
  // Cropped to the five birds and redrawn at 6×: each is a 5×2 native
  // silhouette and the whole flock spans under twenty native px, the smallest
  // subject any clip here has had. `bird-cross` is pinned by the same seek, so
  // the flock holds its place in the sky and only the wings move.
  //
  // Day 166: stood in AUTUMN, not summer. The skein keeps the passage now —
  // over in autumn and spring, gone in summer and winter (scene.css) — so a
  // summer clip would crop round five birds that are not there.
  {
    name: 'skein',
    tod: 'day',
    season: 'autumn',
    seek: {
      animation: 'bird-flap',
      at: [
        { frac: 0.000, label: '3 up' },
        { frac: 0.167, label: '1 up' },
        { frac: 0.333, label: '1 up' },
        { frac: 0.500, label: '2 up' },
        { frac: 0.667, label: '4 up' },
        { frac: 0.833, label: '4 up' },
      ],
    },
    crop: { around: ['.bird'], margin: 5, scale: 6 },
  },
];

// --motion-cross mode config. One forced state (the wind is a day-story, and the
// smoke — the element BOTH faces share — reads clearest at the neutral day hour),
// captured on each face over the same MOTION_FRAMES × MOTION_INTERVAL_MS span the
// single-view strips use, then stacked into a two-row grid. Row order is front on
// top, door side below, so the reader's eye drops from a leaning column to a
// straight one at the same beat. Labels stay short (they sit in a left gutter);
// the lean-vs-stand meaning rides in the strip's title. The two faces load
// independently, so their animation clocks aren't synchronised frame-for-frame —
// but the proof is qualitative, not phase-locked: across the span the front row
// leans and eases while the side row only ever rises straight. That contrast is
// the point, and it survives the clocks being free-running.
const MOTION_CROSS_STATE = { tod: 'day', season: 'summer' };
const MOTION_CROSS_ROWS = [
  { label: 'front', url_path: '' },
  { label: 'door side', url_path: 'around/' },
];
// The whole smoke comparison lives in the upper band of each scene (sky, roof,
// chimney, the rising column); the walls, ground, mailbox and door below carry no
// wind and only shrink the smoke in the cell. Crop each row to the top fraction so
// the two columns — one leaning ~7°, one dead straight — are big enough to READ,
// per CLAUDE.md's legibility note ("if a thing can't read at its size, make it
// bigger"). 0.62 keeps both chimneys and the full climb of both columns with sky
// to spare; the row labels still identify which face is which.
const MOTION_CROSS_KEEP_FRAC = 0.62;

async function capture(browser, fullUrl, outPath, viewport = NARROW_VIEWPORT, fullPage = true, scale = 2) {
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: scale,
  });
  const page = await context.newPage();
  console.log(`screenshot: navigating to ${fullUrl}`);
  await page.goto(fullUrl, { waitUntil: 'networkidle', timeout: 30000 });
  // Give inline scripts (build-sha.js, scene loaders) a moment to settle.
  await page.waitForTimeout(1500);
  console.log(`screenshot: writing ${outPath}${fullPage ? '' : ' (viewport only)'}`);
  await page.screenshot({ path: outPath, fullPage });
  await context.close();
}

function launchOpts() {
  const opts = {};
  if (process.env.COZY_CABIN_CHROMIUM_PATH) {
    opts.executablePath = process.env.COZY_CABIN_CHROMIUM_PATH;
    console.log(`screenshot: using executablePath=${opts.executablePath}`);
  }
  return opts;
}

async function singleShot(url, out) {
  const browser = await chromium.launch(launchOpts());
  try {
    await capture(browser, url, out);
  } finally {
    await browser.close();
  }
  console.log('screenshot: done');
}

async function manifestRun(manifestPath, baseUrl, outDir, dateTag, shaShort) {
  const raw = fs.readFileSync(manifestPath, 'utf8');
  const views = JSON.parse(raw);
  if (!Array.isArray(views) || views.length === 0) {
    throw new Error(`manifest ${manifestPath} is empty or not an array`);
  }
  // Normalise base URL — ensure trailing slash so `new URL(url_path, baseUrl)`
  // resolves relative paths against the deployed site root rather than its
  // parent directory.
  const base = baseUrl.endsWith('/') ? baseUrl : baseUrl + '/';
  fs.mkdirSync(outDir, { recursive: true });

  const browser = await chromium.launch(launchOpts());
  try {
    for (const view of views) {
      if (!view.name || typeof view.url_path !== 'string') {
        throw new Error(`manifest entry missing name or url_path: ${JSON.stringify(view)}`);
      }
      const kind = view.kind || 'scene';
      if (kind !== 'scene' && kind !== 'record') {
        throw new Error(`manifest entry ${view.name}: unknown kind "${kind}" (expected "scene" or "record")`);
      }
      if (kind === 'record' && view.name === 'home') {
        // home's unsuffixed fullPage narrow capture is wait-for-deploy.sh's
        // locked deploy contract (RULES Art I carve-out, 2026-08-16).
        throw new Error('manifest entry "home" may not be kind "record"');
      }
      const fullUrl = new URL(view.url_path, base).toString();
      // Home gets the unsuffixed filename so wait-for-deploy.sh keeps working.
      const suffix = view.name === 'home' ? '' : `-${view.name}`;
      const outPath = path.join(outDir, `${dateTag}-${shaShort}${suffix}.png`);
      if (kind === 'record') {
        // A room with no bottom: photograph its face, once. See the --manifest
        // note at the top of this file for the measurements behind both halves.
        await capture(browser, fullUrl, outPath, NARROW_VIEWPORT, false);
        continue;
      }
      await capture(browser, fullUrl, outPath, NARROW_VIEWPORT);
      // Real-phone-width sibling capture — the 380–440px band guard.
      const phonePath = path.join(outDir, `${dateTag}-${shaShort}${suffix}-phone.png`);
      await capture(browser, fullUrl, phonePath, PHONE_VIEWPORT);
      const widePath = path.join(outDir, `${dateTag}-${shaShort}${suffix}-wide.png`);
      await capture(browser, fullUrl, widePath, WIDE_VIEWPORT, true, 1);
    }
  } finally {
    await browser.close();
  }
  const scenes  = views.filter(v => (v.kind || 'scene') === 'scene').length;
  const records = views.length - scenes;
  console.log(
    `screenshot: done — ${scenes} scene view(s) at 3 widths` +
    (records ? `, ${records} record room(s) at 1 width, viewport only` : '')
  );
}

// Freeze the page's clock at a fixed instant, BEFORE any of its own scripts run,
// so sky.js / season.js / garden.js / door-plant.js each read that instant as
// "now" and reckon their own state from it. `new Date(iso)` with no zone is
// parsed as local time and the runner is UTC, so the frame is deterministic.
// This is the opposite tool to forcing the attributes: forcing answers "what does
// dusk look like", pinning the clock answers "when is it dusk" (Day 95).
async function freezeClock(page, iso) {
  await page.addInitScript((fixedIso) => {
    const fixed = new Date(fixedIso).getTime();
    const Real = Date;
    function Fake(...args) {
      if (!(this instanceof Fake)) return new Real(fixed).toString();
      return args.length === 0 ? new Real(fixed) : new Real(...args);
    }
    Fake.prototype = Real.prototype;
    Fake.now = () => fixed;
    Fake.parse = Real.parse;
    Fake.UTC = Real.UTC;
    window.Date = Fake;
  }, iso);
}

// Capture one forced-state shot: load the view, force the gated attributes onto
// every .scene the way sky.js / season.js do, wait out the washes, screenshot.
// A state carrying `clock` instead does the reverse — it pins the browser clock
// before load and forces nothing, letting the scripts decide the tags.
async function captureState(browser, fullUrl, outPath, state) {
  const context = await browser.newContext({
    viewport: NARROW_VIEWPORT,
    deviceScaleFactor: 2,
  });
  const page = await context.newPage();
  if (state.clock) await freezeClock(page, state.clock);
  console.log(`screenshot: navigating to ${fullUrl} for state ${state.name}`);
  await page.goto(fullUrl, { waitUntil: 'networkidle', timeout: 30000 });
  // The home scene is fetched into #scene-mount after load; wait for it to
  // exist before forcing. sky.js / season.js have already run their init and
  // disconnected their observers by now, so nothing overwrites what we set.
  await page.waitForSelector('.scene', { timeout: 15000 });
  if (!state.clock) {
    await page.evaluate(({ tod, season }) => {
      for (const scene of document.querySelectorAll('.scene')) {
        scene.dataset.tod = tod;
        scene.dataset.season = season;
      }
    }, state);
  }
  await page.waitForTimeout(WASH_SETTLE_MS);
  console.log(`screenshot: writing ${outPath}`);
  await page.screenshot({ path: outPath, fullPage: true });
  await context.close();
}

async function galleryRun(baseUrl, outDir, dateTag, shaShort) {
  const base = baseUrl.endsWith('/') ? baseUrl : baseUrl + '/';
  fs.mkdirSync(outDir, { recursive: true });

  const browser = await chromium.launch(launchOpts());
  try {
    for (const state of GALLERY_STATES) {
      // A state may name its own view; the default is the home root.
      const fullUrl = new URL(state.view ?? GALLERY_VIEW, base).toString();
      const outPath = path.join(outDir, `${dateTag}-${shaShort}-state-${state.name}.png`);
      await captureState(browser, fullUrl, outPath, state);
    }
  } finally {
    await browser.close();
  }
  console.log(`screenshot: done — ${GALLERY_STATES.length} forced-state capture(s)`);
}

// Composite the captured scene frames into one filmstrip PNG using a canvas —
// drawn side by side at their natural (1:1) size with imageSmoothing off, so the
// pixel art stays crisp and the output dimensions are predictable (an HTML page
// screenshotted fullPage balloons unpredictably). A title bar names the clip; a
// little clock sits under each frame. The cream ground matches the site so the
// strip reads as part of the record. Runs inside the browser and returns a
// base64 PNG data URL.
async function compositeFilmstrip(page, frames, title, labels, crop = null) {
  const dataUrl = await page.evaluate(async ({ frames, title, labels, crop }) => {
    const PAD = 16, GAP = 10, TITLE_H = 26, CAP_H = 22;
    const imgs = await Promise.all(frames.map((src) => new Promise((resolve, reject) => {
      const im = new Image();
      im.onload = () => resolve(im);
      im.onerror = reject;
      im.src = src;
    })));
    // With no crop the whole frame is drawn 1:1, exactly as before. With one,
    // the same native-px window is cut from every frame and redrawn at an
    // integer scale with smoothing off — the site's own `image-rendering:
    // pixelated` idiom, so enlarging costs no crispness.
    const sx = crop ? crop.x : 0;
    const sy = crop ? crop.y : 0;
    const sw = crop ? crop.w : imgs[0].naturalWidth;
    const sh = crop ? crop.h : imgs[0].naturalHeight;
    const scale = crop && crop.scale ? crop.scale : 1;
    const fw = sw * scale, fh = sh * scale;
    const W = PAD * 2 + imgs.length * fw + (imgs.length - 1) * GAP;
    const H = PAD * 2 + TITLE_H + fh + CAP_H;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#f4ecd0';
    ctx.fillRect(0, 0, W, H);
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#6b5a45';
    ctx.font = '600 14px ui-monospace, Menlo, monospace';
    ctx.fillText(title, PAD, PAD);
    imgs.forEach((im, i) => {
      const x = PAD + i * (fw + GAP);
      const y = PAD + TITLE_H;
      ctx.drawImage(im, sx, sy, sw, sh, x, y, fw, fh);
      ctx.strokeStyle = '#cdbf9d';
      ctx.strokeRect(x + 0.5, y + 0.5, fw - 1, fh - 1);
      ctx.fillStyle = '#8a785f';
      ctx.font = '12px ui-monospace, Menlo, monospace';
      ctx.fillText(labels[i], x + 2, y + fh + 5);
    });
    return canvas.toDataURL('image/png');
  }, { frames, title, labels, crop });
  return dataUrl;
}

// Stand the whole scene at one instant of a running round, without waiting for
// that instant to come round. Every perpetual animation on the page is paused
// and driven to the SAME absolute time — infinite iterations wrap on their own,
// so each layer lands at its own honest phase of that second rather than each
// being dragged to the same fraction of its own period, which would be a lie
// about their relative rates. Finite animations and the (long-finished) wash
// transitions are only paused, never moved.
//
// `animationName` is read off the target so a renamed keyframe set throws here
// rather than quietly filming some other loop. Returns the round's length so
// the strip can label its cells in real seconds.
async function seekScene(page, animationName, frac) {
  const result = await page.evaluate(({ animationName, frac }) => {
    const anims = document.getAnimations();
    const target = anims.find((a) => a.animationName === animationName);
    if (!target) {
      throw new Error(`no running animation named "${animationName}" on this page`);
    }
    const durationMs = target.effect.getComputedTiming().duration;
    if (typeof durationMs !== 'number' || !isFinite(durationMs) || durationMs <= 0) {
      throw new Error(`animation "${animationName}" has no finite round length`);
    }
    const atMs = frac * durationMs;
    for (const a of anims) {
      try {
        a.pause();
        const timing = a.effect && a.effect.getComputedTiming();
        if (timing && timing.iterations === Infinity) a.currentTime = atMs;
      } catch (e) {
        /* a finished transition may refuse to be driven; it is already where it
         * belongs, and pausing the rest is what matters. */
      }
    }
    return { durationMs, atMs };
  }, { animationName, frac });
  // Two frames' grace so the pinned positions are painted before the shutter.
  await page.waitForTimeout(MOTION_SEEK_SETTLE_MS);
  return result;
}

// The native-px window a cropped clip is cut to: the union of everything the
// `around` selectors match, plus `margin` of air, in coordinates relative to the
// .scene box. Measured rather than written down — the patch is laid out at two
// scales and a hardcoded rect would be right at one of them (Day 108's lesson,
// one level out). Called once per seek phase and unioned across all of them, so
// adding a phase can never crop the subject out of its own strip.
async function measureCropWindow(page, around, margin) {
  return page.evaluate(({ around, margin }) => {
    const scene = document.querySelector('.scene');
    const s = scene.getBoundingClientRect();
    let l = Infinity, t = Infinity, r = -Infinity, b = -Infinity;
    for (const sel of around) {
      for (const el of document.querySelectorAll(sel)) {
        const q = el.getBoundingClientRect();
        if (!q.width && !q.height) continue;
        l = Math.min(l, q.left);  t = Math.min(t, q.top);
        r = Math.max(r, q.right); b = Math.max(b, q.bottom);
      }
    }
    if (!isFinite(l)) throw new Error(`crop: nothing matched ${around.join(', ')}`);
    return {
      left:   l - s.left - margin,
      top:    t - s.top  - margin,
      right:  r - s.left + margin,
      bottom: b - s.top  + margin,
      sceneW: s.width,
      sceneH: s.height,
    };
  }, { around, margin });
}

// Capture one motion clip: force the state, wait out the wash so the lean-in isn't
// part of the film, then grab the .scene element MOTION_FRAMES times a beat apart,
// and composite the frames into one filmstrip PNG. Frames are captured at
// deviceScaleFactor 1 so they composite at the true pixel grid (the art is
// integer-scaled with image-rendering: pixelated) and tiny movers like the
// fireflies stay legible rather than being downscaled away.
async function captureMotion(browser, fullUrl, outPath, clip) {
  const viewLabel = MOTION_VIEW_LABEL[clip.view || MOTION_VIEW] || (clip.view || 'home');
  const shotContext = await browser.newContext({
    viewport: MOTION_VIEWPORT,
    deviceScaleFactor: 1,
  });
  const frames = [];
  let labels = [];
  let title = '';
  let crop = null;
  try {
    const page = await shotContext.newPage();
    console.log(`screenshot: navigating to ${fullUrl} for motion clip ${clip.name}`);
    await page.goto(fullUrl, { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForSelector('.scene', { timeout: 15000 });
    // Force the gated attributes the way sky.js / season.js do (their init has run
    // and disconnected by now, so nothing overwrites what we set), then let the
    // 1.6s wash settle before the first frame so the transition isn't filmed.
    await page.evaluate(({ tod, season }) => {
      for (const scene of document.querySelectorAll('.scene')) {
        scene.dataset.tod = tod;
        scene.dataset.season = season;
      }
    }, clip);
    await page.waitForTimeout(WASH_SETTLE_MS);
    // The day label lies over the picture since Day 235; a film is of the yard.
    await page.addStyleTag({ content: '#day-marker { visibility: hidden }' });
    const sceneEl = page.locator('.scene').first();

    if (clip.seek) {
      // Aimed clip: stand at each named moment of the round in turn. First pass
      // measures the crop window across every phase (so nothing the strip means
      // to show can fall outside it), second pass takes the pictures.
      const phases = clip.seek.at;
      let durationMs = 0;
      if (clip.crop) {
        let box = null;
        for (const phase of phases) {
          ({ durationMs } = await seekScene(page, clip.seek.animation, phase.frac));
          const m = await measureCropWindow(page, clip.crop.around, clip.crop.margin);
          box = box ? {
            left: Math.min(box.left, m.left), top: Math.min(box.top, m.top),
            right: Math.max(box.right, m.right), bottom: Math.max(box.bottom, m.bottom),
            sceneW: m.sceneW, sceneH: m.sceneH,
          } : m;
        }
        const x = Math.max(0, Math.floor(box.left));
        const y = Math.max(0, Math.floor(box.top));
        crop = {
          x, y,
          w: Math.min(Math.ceil(box.right), Math.round(box.sceneW)) - x,
          h: Math.min(Math.ceil(box.bottom), Math.round(box.sceneH)) - y,
          scale: clip.crop.scale || 1,
        };
        console.log(`screenshot: motion clip ${clip.name} crop ${crop.w}×${crop.h} at ${crop.x},${crop.y} ×${crop.scale}`);
      }
      for (const phase of phases) {
        const at = await seekScene(page, clip.seek.animation, phase.frac);
        durationMs = at.durationMs;
        const buf = await sceneEl.screenshot();
        frames.push(`data:image/png;base64,${buf.toString('base64')}`);
        // Day 137: a round shorter than a second needs hundredths. The skein's
        // beat is 0.36s, and in tenths four of its six moments print the same
        // `t=0.1s` — a clock that cannot tell its own frames apart.
        labels.push(`t=${(at.atMs / 1000).toFixed(at.durationMs < 1000 ? 2 : 1)}s · ${phase.label}`);
      }
      const roundS = durationMs < 1000
        ? (durationMs / 1000).toFixed(2)
        : (durationMs / 1000).toFixed(0);
      title = `motion — ${viewLabel} / ${clip.name} · ${phases.length} moments aimed at across one ${roundS}s ${clip.seek.animation} round (read left → right)`;
    } else {
      // Wall-clock clip: the perpetual animations run on their own clocks; sample
      // the scene box across one span of them.
      for (let f = 0; f < MOTION_FRAMES; f++) {
        // locator.screenshot() returns a Buffer (its options have no `encoding`),
        // so base64-encode it ourselves for the data URL.
        const buf = await sceneEl.screenshot();
        frames.push(`data:image/png;base64,${buf.toString('base64')}`);
        if (f < MOTION_FRAMES - 1) await page.waitForTimeout(MOTION_INTERVAL_MS);
      }
      const spanS = ((MOTION_FRAMES - 1) * MOTION_INTERVAL_MS / 1000).toFixed(1);
      title = `motion — ${viewLabel} / ${clip.name} · ${MOTION_FRAMES} frames over ${spanS}s (read left → right)`;
      labels = frames.map((_, i) => `t=${((i * MOTION_INTERVAL_MS) / 1000).toFixed(1)}s`);
    }
  } finally {
    await shotContext.close();
  }

  // Composite the frames into one strip on a throwaway blank page.
  const compContext = await browser.newContext({ deviceScaleFactor: 1 });
  try {
    const page = await compContext.newPage();
    await page.setContent('<!doctype html><body></body>', { waitUntil: 'load' });
    const dataUrl = await compositeFilmstrip(page, frames, title, labels, crop);
    const b64 = dataUrl.split(',')[1];
    console.log(`screenshot: writing ${outPath}`);
    fs.writeFileSync(outPath, Buffer.from(b64, 'base64'));
  } finally {
    await compContext.close();
  }
}

async function motionRun(baseUrl, outDir, dateTag, shaShort) {
  const base = baseUrl.endsWith('/') ? baseUrl : baseUrl + '/';
  fs.mkdirSync(outDir, { recursive: true });

  const browser = await chromium.launch(launchOpts());
  try {
    for (const clip of MOTION_CLIPS) {
      const fullUrl = new URL(clip.view || MOTION_VIEW, base).toString();
      const outPath = path.join(outDir, `${dateTag}-${shaShort}-motion-${clip.name}.png`);
      await captureMotion(browser, fullUrl, outPath, clip);
    }
  } finally {
    await browser.close();
  }
  console.log(`screenshot: done — ${MOTION_CLIPS.length} motion filmstrip(s)`);
}

// Grab MOTION_FRAMES screenshots of the first .scene at fullUrl under a forced
// state, a beat apart — the same sampling captureMotion does, factored out so the
// cross-view strip can reuse it per face. Returns an array of base64 PNG data URLs.
async function grabSceneFrames(browser, fullUrl, state) {
  const context = await browser.newContext({
    viewport: MOTION_VIEWPORT,
    deviceScaleFactor: 1,
  });
  const frames = [];
  try {
    const page = await context.newPage();
    console.log(`screenshot: navigating to ${fullUrl} for cross-view frames`);
    await page.goto(fullUrl, { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForSelector('.scene', { timeout: 15000 });
    // Force the gated attributes the way sky.js / season.js do (their init has run
    // and disconnected by now), then let the 1.6s wash settle before the first
    // frame so the transition isn't filmed.
    await page.evaluate(({ tod, season }) => {
      for (const scene of document.querySelectorAll('.scene')) {
        scene.dataset.tod = tod;
        scene.dataset.season = season;
      }
    }, state);
    await page.waitForTimeout(WASH_SETTLE_MS);
    // The day label lies over the picture since Day 235; a film is of the yard.
    await page.addStyleTag({ content: '#day-marker { visibility: hidden }' });
    const sceneEl = page.locator('.scene').first();
    for (let f = 0; f < MOTION_FRAMES; f++) {
      const buf = await sceneEl.screenshot();
      frames.push(`data:image/png;base64,${buf.toString('base64')}`);
      if (f < MOTION_FRAMES - 1) await page.waitForTimeout(MOTION_INTERVAL_MS);
    }
  } finally {
    await context.close();
  }
  return frames;
}

// Composite a two-row cross-view grid: each row is one face's frames across time,
// stacked so the same beat sits in a column and the two faces line up vertically.
// Short row labels sit in a left gutter; time labels run under the bottom row.
// Same crisp-pixel canvas approach as compositeFilmstrip (imageSmoothing off,
// predictable dimensions). Runs inside the browser; returns a base64 PNG data URL.
async function compositeCrossStrip(page, rows, title, colLabels, keepFrac) {
  const dataUrl = await page.evaluate(async ({ rows, title, colLabels, keepFrac }) => {
    const PAD = 16, GAP = 10, ROW_GAP = 12, TITLE_H = 26, CAP_H = 22, GUTTER = 84;
    const loadRow = (srcs) => Promise.all(srcs.map((src) => new Promise((resolve, reject) => {
      const im = new Image();
      im.onload = () => resolve(im);
      im.onerror = reject;
      im.src = src;
    })));
    const loaded = await Promise.all(rows.map((r) => loadRow(r.frames)));
    const fw = loaded[0][0].naturalWidth, fh = loaded[0][0].naturalHeight;
    // Keep only the top band of each frame (source rows share dimensions, so one
    // crop height serves all): the smoke comparison lives above the roofline.
    const sh = Math.round(fh * keepFrac);
    const n = loaded[0].length, R = loaded.length;
    const W = PAD + GUTTER + n * fw + (n - 1) * GAP + PAD;
    const H = PAD + TITLE_H + R * sh + (R - 1) * ROW_GAP + CAP_H + PAD;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#f4ecd0';
    ctx.fillRect(0, 0, W, H);
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#6b5a45';
    ctx.font = '600 14px ui-monospace, Menlo, monospace';
    ctx.fillText(title, PAD, PAD);
    loaded.forEach((imgs, r) => {
      const y = PAD + TITLE_H + r * (sh + ROW_GAP);
      // row label in the left gutter, vertically centred on the row band
      ctx.fillStyle = '#6b5a45';
      ctx.textBaseline = 'middle';
      ctx.font = '600 12px ui-monospace, Menlo, monospace';
      ctx.fillText(rows[r].label, PAD, y + sh / 2);
      ctx.textBaseline = 'top';
      imgs.forEach((im, i) => {
        const x = PAD + GUTTER + i * (fw + GAP);
        // draw only the top `sh` px of the source, 1:1 into the cell
        ctx.drawImage(im, 0, 0, fw, sh, x, y, fw, sh);
        ctx.strokeStyle = '#cdbf9d';
        ctx.strokeRect(x + 0.5, y + 0.5, fw - 1, sh - 1);
      });
    });
    // time labels under the bottom row
    const yCap = PAD + TITLE_H + R * sh + (R - 1) * ROW_GAP + 5;
    ctx.fillStyle = '#8a785f';
    ctx.font = '12px ui-monospace, Menlo, monospace';
    colLabels.forEach((lab, i) => {
      const x = PAD + GUTTER + i * (fw + GAP);
      ctx.fillText(lab, x + 2, yCap);
    });
    return canvas.toDataURL('image/png');
  }, { rows, title, colLabels, keepFrac });
  return dataUrl;
}

async function motionCrossRun(baseUrl, outDir, dateTag, shaShort) {
  const base = baseUrl.endsWith('/') ? baseUrl : baseUrl + '/';
  fs.mkdirSync(outDir, { recursive: true });

  const browser = await chromium.launch(launchOpts());
  try {
    const rows = [];
    for (const row of MOTION_CROSS_ROWS) {
      const fullUrl = new URL(row.url_path, base).toString();
      const frames = await grabSceneFrames(browser, fullUrl, MOTION_CROSS_STATE);
      rows.push({ label: row.label, frames });
    }
    // Composite on a throwaway blank page.
    const compContext = await browser.newContext({ deviceScaleFactor: 1 });
    try {
      const page = await compContext.newPage();
      await page.setContent('<!doctype html><body></body>', { waitUntil: 'load' });
      const spanS = ((MOTION_FRAMES - 1) * MOTION_INTERVAL_MS / 1000).toFixed(1);
      const title = `motion — cross-view · one wind told twice: front smoke leans, door side stands · ${MOTION_FRAMES} frames over ${spanS}s (read → for time, ↓ to compare)`;
      const colLabels = Array.from({ length: MOTION_FRAMES }, (_, i) => `t=${((i * MOTION_INTERVAL_MS) / 1000).toFixed(1)}s`);
      const outPath = path.join(outDir, `${dateTag}-${shaShort}-motion-cross.png`);
      const dataUrl = await compositeCrossStrip(page, rows, title, colLabels, MOTION_CROSS_KEEP_FRAC);
      const b64 = dataUrl.split(',')[1];
      console.log(`screenshot: writing ${outPath}`);
      fs.writeFileSync(outPath, Buffer.from(b64, 'base64'));
    } finally {
      await compContext.close();
    }
  } finally {
    await browser.close();
  }
  console.log('screenshot: done — 1 cross-view motion filmstrip');
}

// Published read-only so a checker can read the rails off the camera that
// takes them, rather than keeping a second copy that could be right on a
// morning the gallery was wrong. Same export move sky.js and season.js make
// (Day 97) — and the same reason: tools/check-gallery.js asks whether every
// drawn thing in this clearing shows in at least one kept frame, and a list of
// kept frames it maintained itself would answer for a gallery that isn't this
// one. The IIFE below is guarded so `require()` reads the table without
// running the camera.
module.exports = {
  GALLERY_STATES,
  GALLERY_VIEW,
  GALLERY_INSIDE_VIEW,
  GALLERY_AROUND_VIEW,
  GALLERY_BACK_VIEW,
};

if (require.main === module) (async () => {
  const args = process.argv.slice(2);

  if (args[0] === '--manifest') {
    const [, manifestPath, baseUrl, outDir, dateTag, shaShort] = args;
    if (!manifestPath || !baseUrl || !outDir || !dateTag || !shaShort) {
      console.error('screenshot: usage — screenshot.js --manifest MANIFEST_JSON BASE_URL OUT_DIR DATE_TAG SHA_SHORT');
      process.exit(2);
    }
    await manifestRun(manifestPath, baseUrl, outDir, dateTag, shaShort);
    return;
  }

  if (args[0] === '--gallery') {
    const [, baseUrl, outDir, dateTag, shaShort] = args;
    if (!baseUrl || !outDir || !dateTag || !shaShort) {
      console.error('screenshot: usage — screenshot.js --gallery BASE_URL OUT_DIR DATE_TAG SHA_SHORT');
      process.exit(2);
    }
    await galleryRun(baseUrl, outDir, dateTag, shaShort);
    return;
  }

  if (args[0] === '--motion') {
    const [, baseUrl, outDir, dateTag, shaShort] = args;
    if (!baseUrl || !outDir || !dateTag || !shaShort) {
      console.error('screenshot: usage — screenshot.js --motion BASE_URL OUT_DIR DATE_TAG SHA_SHORT');
      process.exit(2);
    }
    await motionRun(baseUrl, outDir, dateTag, shaShort);
    return;
  }

  if (args[0] === '--motion-cross') {
    const [, baseUrl, outDir, dateTag, shaShort] = args;
    if (!baseUrl || !outDir || !dateTag || !shaShort) {
      console.error('screenshot: usage — screenshot.js --motion-cross BASE_URL OUT_DIR DATE_TAG SHA_SHORT');
      process.exit(2);
    }
    await motionCrossRun(baseUrl, outDir, dateTag, shaShort);
    return;
  }

  const [url, out] = args;
  if (!url || !out) {
    console.error('screenshot: usage — screenshot.js URL OUT_PNG');
    console.error('              or — screenshot.js --manifest MANIFEST_JSON BASE_URL OUT_DIR DATE_TAG SHA_SHORT');
    console.error('              or — screenshot.js --gallery BASE_URL OUT_DIR DATE_TAG SHA_SHORT');
    console.error('              or — screenshot.js --motion BASE_URL OUT_DIR DATE_TAG SHA_SHORT');
    console.error('              or — screenshot.js --motion-cross BASE_URL OUT_DIR DATE_TAG SHA_SHORT');
    process.exit(2);
  }
  await singleShot(url, out);
})().catch((e) => {
  console.error('screenshot: failed —', e.message);
  process.exit(1);
});
