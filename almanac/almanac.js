/* almanac.js — agent-mutable.
 *
 * Day 97 (2026-08-13). Fills /almanac/ — the clearing's working, published.
 *
 * Every NUMBER on the page comes from window.CabinSky and window.CabinSeason,
 * the small read-only surfaces sky.js and season.js publish at the foot of
 * themselves. This file keeps no copy of the season table and no copy of the
 * band edges: an almanac with its own arithmetic could be right on a morning
 * the yard was wrong, and a working published in a second hand isn't the
 * working at all.
 *
 * What this file DOES own is the prose — the plain-language account of what
 * each season and each band actually change in the scene. Those sentences are
 * a description of scene.css and inside.css, written by hand, and they are the
 * one thing here that can quietly fall out of true if a future day changes a
 * layer and doesn't come back. If you touch a season gate or an hour gate,
 * come and mend the matching line below; a claim the clearing no longer keeps
 * is worse than no claim.
 *
 * Day 98 (2026-08-14): so the prose no longer keeps that promise on its honour
 * alone. PROBES and CHECKS below are the sentences' witnesses — each one names
 * a measurement to take off the live scene in a named state, and the number the
 * prose says it will come back with. `tools/check-almanac.js` reads these two
 * tables out of this page, goes and takes every measurement on the real views,
 * and fails loudly if a claim and the clearing have parted company. CI runs it
 * on every commit. The tables are published on the page itself for the same
 * reason the arithmetic is: a check nobody can read is another thing to take on
 * trust. NOT every sentence has a witness — a wash's colour and a fog's lit rim
 * are read by eye, not counted — so the check is a floor under the prose, never
 * a proof of all of it. Add a witness whenever a claim becomes countable.
 *
 * Day 99 (2026-08-15): the witnesses reached only the countable, and the things
 * this place actually promises are not countable in that way — winter is a hush
 * and not a death, nothing here is ever lost, the light never gets an address
 * (diary 2026-08-14). VOWS below holds those three, and the answer to "what
 * number says a hush" turned out to be none: a promise is a refusal, and a
 * refusal wants a FLOOR asked of every state on the wheel rather than a reading
 * taken at one. Hence the new `floor` + `over` check kind. The third vow has no
 * witness at all and the page says so in its own words — the list would be worth
 * less if it read as complete.
 *
 * Day 102 (2026-08-18): the third vow gets one. A floor catches a thing going to
 * nothing; the light never going to a SIDE wanted the mirror of that — a CEILING,
 * a reading that may never rise above zero anywhere on the wheel — and two probes
 * that come back with a number when a frame leans. `lean` asks a gradient which
 * way it runs (this place's light is allowed to be weighted low, because low is
 * everywhere at once; it is not allowed to be weighted left or right, because
 * that names a side you could stand and face). `mirror` asks a body lit on two
 * sides whether its two sides were lit alike. Both are pointed only at what is
 * *light* — the two whole-frame washes, the far hills' crests, the clouds'
 * bellies. Structural gradients (brick joints, the bee's stripes, the lantern's
 * came) are horizontal on purpose and are none of this vow's business.
 *
 * What they cannot see is written on the page beside them, in the vow's own
 * `blind` line, and that is not modesty — it is the whole lesson of the morning's
 * post. A witness answers the question it was pointed at and says nothing
 * whatever about the question standing next to it.
 *
 * Day 103 (2026-08-19): writing the edge down did not move it. Those five probes
 * are pointed at five places I chose, so they can only ever catch the leans I had
 * already thought of — the same way the far keeper drew his box around the fault
 * that had been caught and left its identical twin standing outside for no reason
 * at all. So the third vow's guard is turned round to face the other way. The
 * `lean-sweep` probe asks the WHOLE frame — every element in the scene and both
 * its pseudo-elements, on all three views, across both wheels — and subtracts
 * LEAN_ALLOWED, the named list of things in this place that are sideways on
 * purpose. The five aimed probes stay: a sweep says *something leans* and the
 * aimed ones say *which*, and a guard that can only tell you the yard is wrong
 * without telling you where is a guard you learn to skip past.
 *
 * The cost of the turn is the point of it. Every exception now has to be written
 * out and reasoned for, on the page, where it can be argued with — so what used
 * to be the leans I forgot is now the list of leans I claimed.
 *
 * Day 111 (2026-08-27): GIVENS. Everything above is a claim — something this
 * place does, or something it refuses to do. A given is neither: it is a
 * condition of the clearing, sitting so far under the work that nobody in here
 * ever thought to write it down, because from inside it isn't a fact, only how
 * things are. They are the one part of this place a visitor cannot infer, and
 * the way they surface is by an instrument arriving that presupposes them and
 * cannot fail (diary 2026-08-26). The block names the method for finding one
 * without waiting for that — ask what an instrument would NEED, not what it
 * measures — and carries the instrument beside each result. One of the four
 * gets a witness of a new kind, `hold`; one is guarded by the vow standing over
 * it; two are held by nothing at all and say so.
 *
 * Day 134 (2026-09-19): the NAMES. Everything above holds a sentence about what
 * this place does; nothing had ever held the words the sentences are made of.
 * The hundred and thirty-third morning found the yard's one wind had been called
 * an east wind for seventy days while every picture of it showed a westerly — a
 * label wrong from the morning it was written, costing nothing, because nothing
 * in a yard is ever obliged to agree with a word. The four band names and the
 * four season names are the same kind of thing and they decide more: force a tag
 * by name and every state check on this page goes on passing whatever the clock
 * thinks that name means.
 *
 * So `derives` — a check naming no state and no axis, the second such kind after
 * `hold` — and the `naming` probe kind under it. The derivation names the SLOT
 * by measurement (the band that holds midnight; the season holding the year's
 * highest swing) and only then asks what this place calls it. The second half,
 * that the word for the part of a day holding midnight is "night", is a fact
 * about English and not about the clearing; it is written down as the given it
 * is rather than dressed as a reading. What changed is that naming and
 * measuring stopped being one act.
 *
 * The same survey turned up one name that cannot be made a reading at all, and
 * it is the fifth given below: north. It is the mark everything spatial here is
 * measured off — the faces, the wind, which side the hills wrap — and so the
 * one thing there is nothing left to measure it against.
 *
 * Note what the page is not: it does not render the clearing at the hour you
 * set. The scene still only ever shows the hour you actually arrived at — a
 * day that greets, not a day that turns. That was written here as a note about
 * the page from the first morning, and it is really a fact about the clearing;
 * as of Day 111 it is said as one, in the givens, and held by a check.
 */
(function () {
  'use strict';

  /* ── what the year does ─────────────────────────────────────────────────
   * One entry per season: a lead sentence, then the specific changes. Read
   * against scene.css (frame wash, tree crowns, smoke puffs, woodpile logs,
   * fireflies, winter stars) and inside.css (fire, hearth-light pool, cast
   * shadows, the sprig, the window's meadow band). */
  var SEASON = {
    summer: {
      lead: 'Summer is the home season — the green this place has always worn, and the lightest lean of the four. It asks almost nothing of anything.',
      does: [
        'the meadow at its fullest warm green, and the tree crowns exactly the green they were drawn in',
        'the woodpile at the wall restacked to seven logs, four along the bottom and three nested above; from the door, two courses of bark past the near corner',
        'the chimney at its thin easy thread — three puffs off a fire nobody needs the heat of',
        'the wildflowers at the wall’s foot in their sown rose, and the pot by the door in the green it was potted in',
        'the pot’s bloom wheel at its fastest of the year — half again the pace it keeps at the equinoxes, a bloom’s whole round from bud to bare in about a fortnight and a half',
        'indoors, a low fire on its ember bed, and the light it lays on the boards reaching no further than the chair on one side and the wood on the other',
        'three logs in the armful by the hearth — as much as a banked fire asks for, and the fewest of the year',
        'fireflies up off the grass once the light goes, and no stars at all',
        'the grass under the three crowns clean — the last of the year before’s leaves taken back into the ground in the spring',
        'no skein over the clearing — the geese are wherever they summer, down on the water through the moult, and this place is under their road and not at either end of it',
        'the four beds behind the house still ridged in their potato rows as the spring set them, a peg at each row’s end, the spade standing among them a cell deeper in the tilth than it stood among the clods — the first leaves up along every ridge since the spring, a small dark tuft at each station, and from the fifth of May by the wall and the fifth of June nearer the gate grown into the haulm, a low bank of leaf along each ridge, one mound to a station and the mounds touching — until the twenty-fourth of June, Midsummer Day, when the earlies by the wall are lifted, a fork under every plant and the whole bed turned to find them, so from then the two beds by the wall lie dug rough in clods as the autumn will leave all four, ridges, pegs and leaf gone with the crop, and only the maincrop’s pair nearer the gate stand in leaf to the end of the summer',
        'and indoors from that same morning a basket of the earlies on the boards against the wall right of the window, the coolest corner of the room and out past the fire’s light, because earlies are not stored: they go to the pot inside the week, and the heap above the rim goes down a meal or two a day, four, then three, then two, then one, until on the first of July the basket is empty and put away',
        'and in the same cool corner, a hand higher, the store shelf standing bare: the old crop eaten by the first of May, and the new maincrop still in the ground under its leaf',
        'from the second summer, a week after the lifting, leeks dibbed into the two beds by the wall: two lines to a bed, a young leek dropped pencil-thick into each hole and the hole watered and never filled, so the shank grows long and white in the dark of it. In the first summer those beds stand empty from Midsummer; that is the year the ground is being broken',
      ],
    },
    autumn: {
      lead: 'Autumn leans furthest of the four. It is the season the year shows most, and the one anyone who winters by a fire spends getting the wood up.',
      does: [
        'a gold over the whole frame, and the tree crowns gold with it — on the plan as well, where the two crowns drawn from overhead, and the wood round them, turn off the yard’s own line and the frame takes no gold at all, a plan having no light to wear',
        'the woodpile laid in full — nine logs, a crown course of two nested in the middle row’s valleys, standing two proud of the sill above it; from the door, three courses of bark, the logs seen along their length',
        'the chimney a touch fuller than the summer thread — the first fires',
        'the wildflowers gone over to a spent russet on gilded stems, and the door pot warmed with them — the same going-over the crowns take',
        'the pot’s bloom wheel slowing out of the summer toward its middling pace, each bloom holding every state a little longer than it did in August',
        'leaves coming down off the two crowns out front — four of them in the air at any moment, each falling on its own long clock, swinging as it goes and always finishing further right than it began, because the yard’s one wind is out of the west and carries them the way it leans the smoke',
        'and three more off the near tree on the door side, the same leaves off the same crown, keeping the same swing and finishing in the very column each let go from — that face looks straight up the wind’s throat, and a wind coming at you leans nothing sideways',
        'the first of the fall lying in the grass under the crowns — four under the big tree out front and two under the small one, each a little right of its trunk where the wind carries the falling ones, and three round the foot of the near tree on the door side, spread evenly, because nothing on that face drifts',
        'indoors, a shade more heat in the fire’s colour, its light a stride further across the boards, and the shadows the chair and the woodpile throw a stride longer with it',
        'a fourth log in the armful by the hearth — the first fires being fed; the pile widens along the floor away from the hearth to take it, rather than growing a tier a two-wide base could not carry',
        'the sprig in the mantle jar gone the same amber as the crowns outside; and after sundown no sparks and no stars — the autumn dark keeps no light of its own, only the leaves still coming down in it',
        'the skein of five crossing west high over the clearing — geese on passage, going over to wherever they winter. At every hour, the dark included: a skein on its road does not put down for the night',
        'the four beds behind the house dug rough and left in clods, the way a plot is left in the back end of the year, so the frost can get into them',
        'and from the second year, the two beds by the wall not dug at all but standing in leeks, put in behind the earlies at midsummer and grown by the first of October: a pale shank and a fan of blue-green leaf over it at each station, the same either side',
        'a robin on the second fence post on the left from the garden, facing the dug beds — turned ground is where a robin comes, and in the back end of the year he keeps a garden to himself. He cocks his tail and now and then turns round on the post. He never sings unasked, since nothing here sounds on its own; a hand near him is someone come into his garden, and gets one phrase, ten notes at dawn and dusk and four through the day, his beak lifted and his throat swelling on each. By day only: at night he roosts in the small tree, the nearest thick cover to his post, and the post is bare. Nobody sees him there. Shake that crown after dark, from the bench, the door or the garden itself, and he gives his alarm from inside the leaves, three dry tics, and settles; a robin woken on his roost does not fly',
        'indoors, from the first of September, the maincrop dug with the autumn’s digging and kept: a hessian sack of it, full and tied at the neck, on a shelf on two brackets low on the wall right of the window, in the corner the fire’s light never reaches — dark in the sack, cool low down, off the damp boards and out of a mouse’s way. The shelf went up in the first winter, ahead of the harvest; the first sack is the September after, because before that the garden had never given one',
        'and not all of the maincrop goes in the sack: the egg-sized ones off the plants that stood best are sorted out of the barrow the same morning and kept back for seed, in the chitting tray on the window’s sill, the right half of it, where the light greens them and keeps them — a green potato is bitter, so nobody takes the seed for supper. The left half stands empty, because the earlies are lifted young at midsummer and will not keep to March, so their sets are still bought. In the first autumn, before the garden had given anything, the sill has only its glass',
        'and in its last week, from the twenty-fourth of November, the yard put by ahead of the frost: the butt let down and its pipe swung off the rim, and the spade out of the near bed and hung on its peg by the door. A hand does those before the cold comes, not on the morning it does, so they keep a date of their own rather than the winter’s; the rime itself waits for the first of December, since a first hard frost comes in one night',
      ],
    },
    winter: {
      lead: 'Winter is a hush, not a death. Nothing here goes bare and nothing goes black; the whole clearing draws in, and the one thing that gets bigger is the sign that somebody in it is warm.',
      does: [
        'a pale blue-grey quiet over the frame, and the crowns cooled to a muted sage — never a bare branch — the plan’s two crowns, its wood and its flower patch quieted with them',
        'the woodpile being spent: six logs, the middle row’s right-hand end gone first, picked from the side the door is on; from the door the row still stands, two courses',
        'the whole fall lying under the crowns, gone over to the russet every spent bloom here goes — seven under the big tree, four under the small one, five round the near tree by the door. Nothing comes down now; the ground keeps what came down',
        'the chimney at its deepest — a fourth puff where three climb all year, each brighter and spreading wider by the top',
        'the wildflowers drained to a dusty pink on grey-sage stems and the door pot quieted with them — every stem still standing, none of them taken',
        'the pot’s bloom wheel at its slowest — a quarter of the midsummer pace, a round taking most of the season — and still turning, and still never fewer than three blooms standing in it, because the four stems keep a fixed spacing on the wheel and only the pace changes',
        'indoors, the fire tallest and widest in its opening with its coals a hotter red, its light washing right out over the chair and the wood, and their shadows half again as long — the size the season makes it at the hours it stands; the night banks this one down the same as any other',
        'five logs in the armful by the hearth, the fullest of the year — and the store outside is down to six in the same month, its lowest but for spring. A store fills against what is coming; an armful fills with what is being burnt, so the two ends of the same wood are fullest at opposite times of year',
        'the sprig drawn in a pixel shorter and its leaves settled tighter; outside, a colder clearer dark, and the stars out in it — no fireflies until the warm comes back',
        'no bee on the bed at any hour — she keeps the warm months, and the stems she works stand under the hush with nothing on them until the spring',
        'no skein over the clearing either — the geese are wherever they winter, and the sky over the hush has nothing crossing it',
        'the water butt let down for the frosts and its downpipe’s foot swung off the rim, so the winter’s rain runs out past the cask onto the grass — past the left corner from the bench, past the right from the garden. The spring swings it back',
        'the spade out of the near bed, cleaned and hung on a peg on the door side’s wall under the east eave, between the corner and the boots — a tool left in wet ground through the frosts rusts at the blade. The spring takes it back to the bed',
        'the frost in those beds: half of each ridge slumped, what stands of it rimed pale along the top, and every dark lump of clod opened by the ice — the frost doing the digging the spade has gone in from',
        'and from the second winter, the leeks standing in the frost in the two beds by the wall, their leaf tips rimed the way a rail’s top is, and pulled as they are wanted from the end of each row a hand can reach off the path: two left in each row from December, one in February at the row’s outer end, and the last gone before the first of March, when the spade goes back in for the earlies',
        'the robin still on his post by day, through the frost as through the autumn, on a cap gone white under his feet',
        'and from a fortnight after the shortest day — the fifth of January after a common December, the fourth after a leap one — a second robin on the third post on the right, the hen, come in off her own winter ground to pair with him as the light lengthens. Nobody in the yard sees the days draw out for weeks yet; a robin answers it first. She looks exactly as he does, keeps his hours, and does not sing: a hen goes quiet once she has joined him. The spring takes them both off to nest',
        'and on Christmas Eve a short candle set on the window’s sill left of the glass in the morning, lit at dusk for anyone on the road and burned down by midnight, so the twenty-fifth never finds it. The window is on the west wall, which no view of the yard draws, so nobody outside the house sees it',
        'and on the shortest day — the day of December when dawn comes latest and dusk soonest, found off the same reckoning that slides them, the twenty-second in a common year and the twenty-first in a leap one — green brought in off the small tree, whose crown never goes bare, and hung along the front of the mantle in two loops tied in the middle. It stays up through the twelve days and comes down on Twelfth Night, the fifth of January',
        'indoors, a sheet tacked to the wall right of the window from the first of December: the four beds behind the house drawn from overhead and ruled two rows to a bed in pencil. Out in the garden the frost is doing the digging and a hand would only be in its way, so the winter’s garden work is done by the fire. And the rows are named, all of them the one thing: potatoes, the first crop on any ground broken out of grass, because earthing them up and lifting them turns it twice more and smothers what the turf left. Each row carries its sets inked in at the two ends with the pencil between, the earlies in the pair by the wall and the maincrop in the far pair; at that size the two kinds cannot be told apart on the sheet',
        'and from the first of February, on the window’s sill beside the glass, a shallow tray of seed potatoes stood eye end up for the light, the earlies at the left and the maincrop at the right, each with a short dark shoot from the fifteenth — sprouted in the light, a chit comes stubby and dark and does not snap when it goes in. The first February all of them are bought; from the second, the maincrop’s half has stood there since the September lifting, kept back from the sack and gone a sallow green, and only the earlies are bought to join it',
        'and the sack on the store shelf opened from the first of December, its mouth rolled down and its height gone to two thirds, a meal at a time — in the first winter, before the garden had given anything, a bare shelf',
        'and the same frost on everything else it reaches: rime stippled over the grass on every face, thickest to the eye on the far meadow where the blades are seen edge-on, and the lip of every shingle course on the roof gone pale, from the bench, the door and the garden alike, except along the foot of every wall, where a line of grass as deep as the eave stands out stays plain green, because ground under a roof sees the roof and not the sky; and indoors on the band of meadow the window shows under its crossbar, the same grass seen through glass; and along the top of everything wooden that stands out in it — the cap of every fence post, the upper edge of every rail and the gate’s, and the crest of the bench’s back, and from the door the top of its seat as well, open to the sky south of the back, which the front sees only past the back’s ends; the bench is not carried in: a plank on two legs takes no harm a spring will not dry out of it, and the house has one room and no shed; and the bark along the top of the stack of wood, crown and shoulders of every log nothing lies on, from the bench and from the door, thickest in the gap the spent log left; and the arched top of the box at the path’s mouth, from the bench and from the garden, with the tip of its flag’s staff, though not the cloth, which never keeps still long enough for hoar to grow on it. How hard it lies is the hour’s — see the hour, below; and from the door the same box seen end-on, its round top gone white. Outside the garden’s fence the heap’s slats and posts take it and the heap between them does not, because old turf and haulm keep warm in the middle all winter',
      ],
    },
    spring: {
      lead: 'Spring is the thin end of the store and the fresh end of everything else — most of a cold season gone through the pile, and new growth on the bough.',
      does: [
        'a fresh pistachio over the frame, and the crowns lifted bright with new growth and pale rose blossom on the bough — both crowns out front, the same two from the garden, the near one by the door and the two on the plan; the blossom is the spring’s alone, and the other three seasons’ boughs carry none',
        'the first of the blossom already lying under the boughs, the same pale rose on the grass — five petals under the big tree and three under the small one, a little right of each trunk where the wind sets them down, and seen from the garden the same petals a little left of each, since from there east is on the left; and four round the near tree by the door. A blossom keeps a bough a week or two, which is finer than this year’s four seasons can say, so the spring holds the letting-go as one moment: the rose still up and the first of it down, all season',
        'the woodpile at its thinnest — four logs, the bottom course only, and from the door one long log of bark on the grass',
        'the last of the fallen leaves, darkened toward the earth — three under the big tree, one under the small one, two by the door — the rest already taken back into the ground the fresh green comes up out of',
        'the chimney a touch fuller than the summer thread — the last fires',
        'the wildflowers at their brightest and freshest rose of the year, and the door pot lifted with them — new bloom on new growth',
        'the pot’s bloom wheel quickening back out of the cold, past its middling pace at the equinox and on toward the summer',
        'indoors, a shade more heat in the fire’s colour and its light a stride further out, the same as autumn',
        'four logs in the armful by the hearth — the last fires, the same as autumn, though the store they came from is at its thinnest now and was at its fullest then',
        'a pale tender tip budding above the sprig in the jar; plain dark after sundown, no sparks and no stars',
        'the skein of five going back over the clearing east, the autumn’s road walked home: the V turned to lead that way, and quicker over the ground with the wind behind it — at every hour, the dark included',
        'the beds raked level to a fine crumb, the frost’s work done — no ridge, an even tilth along the top, and the spade back in the near one; then on the seventeenth of March the earlies go into the two beds by the wall, two rows to a bed, each a drill with the sets in it and the soil drawn back up over them in a low ridge, a peg at either end where the line was stretched, and on the seventeenth of April the maincrop into the two nearer the gate the same way; about three weeks after each setting the first leaves break the ridges, a small dark tuft at every station, the far pair on the seventh of April and the near pair on the eighth of May; and four weeks after each, the far pair’s on the fifth of May, the tufts have grown into the haulm, a low bank of leaf along every ridge',
        'the sowing plan still tacked up indoors right of the window, its potato sets still inked at their stations, the spring being what it was ruled for; it comes down for the summer',
        'the tray of chitting sets still on the sill until the potatoes go out: the earlies to the pair of rows by the wall on the seventeenth of March, the old day for setting them, leaving the maincrop alone in the tray, and the maincrop a month behind on the seventeenth of April, when the tray is put away and the sill has only its glass',
        'the sack on the store shelf low and slumped, the bottom of the store, and the last of it eaten by the first of May, the hungry gap, so the shelf stands bare from then until the September lifting',
      ],
    },
  };

  /* ── what the hour does ─────────────────────────────────────────────────
   * Each band returns its lines for a given season, because two of them (the
   * sparks and the stars) are gated on both clocks at once. */
  var HOUR = {
    dawn: function (season) {
      return [
        'a thin rose laid soft over the whole frame — no lit side to it, the same tint edge to edge',
        'low white fog out over the far grass, on both faces of the house; the door side’s banks lit along their top rims, because that face looks east into it',
        'the far hills’ crests warmed a shade, and the clouds warm along their bellies where the low sun sits under them',
        'the lantern by the door kindled faint, and the candle on the mantle standing full again as though a hand replaced it in the dark',
        'the hearth built back off the night’s coals — two tiers of flame up where three stand by day, the whole ember bed still alight under them, and the light it lays on the room most of the way back',
        'the chimney’s column still thickish at the cap and still climbing slowly — a morning fire catching on a cold flue smokes before it draws clean. Not more smoke than the day’s: how much there is belongs to the year, which is to say to how much wood is going up. What the hour changes is how completely it burns',
        season === 'winter'
          ? 'the sprig beginning to lean toward the window; the stars gone with the dark'
          : 'the sprig beginning to lean toward the window; no sparks — they belong to the falling edge of the day, not the waking one',
        'the moth already down off the candle and flat to the shaded brick above it, wings spread and still — a moth has settled before first light',
      ].concat(season === 'winter'
        ? ['the rime at its whitest on the grass and along the roof’s courses, and on the meadow through the window indoors — a hoar frost builds all night and stands fullest at first light']
        : []);
    },
    day: function (season) {
      return [
        'no wash at all — cream low down over the hills and a thin blue-green overhead, the long neutral middle of the day',
        'no fog, no lantern, nothing lit; the lamp by the door is only a fixture waiting',
        'the candle full on the mantle, and the sprig at its fullest lean toward the glass around midday',
        'the hearth standing its full three tiers, the tip licking the lintel — whatever size the season has made of it, this is the hour it is up',
        'the chimney drawing clean — the column leaving the cap as a thin fast thread and only spreading as it cools, which is the quickest and most tapered it gets all day',
        'the window indoors showing plain pale sky above its crossbar and the season’s own meadow below it',
        'the moth at rest on the brick a hand above the candle’s glow, in the shade the mantle throws — the whole day, without moving',
      ].concat(season === 'winter'
        ? ['the rime on the grass and the roof thinned to under half what it was at first light, and thinned everywhere at once: there is no sun here with an address to take it off one side first']
        : []);
    },
    dusk: function (season) {
      return [
        'a low gold over the whole frame, the warmest the light gets',
        'the far hills’ crests taking a thin gold, and the clouds gold along their bellies',
        'the lantern by the door burning fuller, and the candle spent down to four of its six — its flame riding the wax down',
        'the front window beginning to show the fire behind its brick, and a little of it on the grass under the sill',
        'the sprig easing part-way back from the window as the gold goes low',
        'the moth up off the brick and back at the candle, darting at it the way she will all night',
        'the hearth still standing its three tiers — the fire is not banked until the house goes to bed, so the evening is the one edge of the day it keeps its full height through',
        'the room indoors drawn in round its two lights: the corners and the roof boards going plum, the fire’s boards and the brick over the candle staying as bright as they were, the same on either side of the hearth',
        'the chimney drawing as cleanly as at noon, for the same reason: the column at the plain day’s own thin thread and the plain day’s own pace',
        season === 'summer'
          ? 'the first fireflies coming up off the front meadow, faint, with a stray spark or two round the corner past the lamp'
          : season === 'winter'
            ? 'the winter stars beginning to show, faint, on a sky already gone colder and clearer'
            : 'nothing lit out on the grass — this season’s dark closes the door softly',
      ];
    },
    night: function (season) {
      return [
        'a blue dark over the frame, sky and grass both, deep but never black',
        'the lantern by the door burning with its soft halo and a round of warm light thrown on the dark about it — the one warm point on that blue-washed wall, and from the bench the same lamp seen side-on just past the house’s right corner, and from the garden past its left',
        'the front window lit from behind by the fire: the brick in it gone gold, more so to the right, which is the side the fire is on, and a fan of the same light let down over the bench and out across the grass. The fire is banked by now and no bigger than it was. It is the dark round the window that is deeper',
        'from the garden, one light more, very small and a long way off to the right of the house: the lamp at the end of the jetty on the shore, faint at dusk and plain after dark, with what it lays on the water broken under it. It is the only light in this country that is not lit from here',
        'the candle down to three, a low stub with its flame guttering close to the mantle, and the glow it lays on the brick sunk with it',
        'the sprig standing straight and resting, with nothing left in the glass to reach for',
        'the little plan in the corner of the yard taking the dark like the paper it is drawn on — it depicts no hour, but it hangs in this sky and is lit like it, year and night together; the same card pinned up indoors takes none, the room having turned the light back at its door',
        'the hearth banked — one low sheet of flame where three tiers stand by day, whatever the season has made of it, and the whole ember bed alight beneath because that is where the fire went. Banking is not spending: the heat is held down in the coals rather than let up the chimney, so the room keeps the warmth it keeps at every other hour and only the light of it is less. The pool on the boards, the glow on the breast and both cast shadows dim with the flame, and not one of them moves — a banked fire lights no shorter a way, only less',
        'the room at its darkest, and lit only from the hearth: a round of light on the boards and up the brick, the beam and the far corners gone to a deep plum that is never black, and stars in the window’s upper panes',
        'and the same banking read from outside the wall, where it comes out the other way about: a damped fire burns slow and cool and therefore INCOMPLETELY, so the column is at its thickest and laziest of the whole day — already broad as it leaves the cap instead of a thin thread, and taking half again as long to climb. Still the same number of puffs the season sets, because the night takes no extra wood off the rick. At midnight this one fire is at its dimmest inside the wall and its thickest outside it',
        season === 'summer'
          ? 'the fireflies at their fullest over the grass, winking and bobbing each on its own slow count'
          : season === 'winter'
            ? 'the dark come a step closer — a colder, clearer blue — and the stars standing in it, the clouds passing in front of them'
            : 'no sparks and no stars; the plain blue dark this season keeps',
        'no bee on the bed — she works while there is light on it, dawn to dusk, and is gone off the frame for the dark in every season',
        'the moth at the candle stub in every season alike — the year turns back at the room’s door, and she lives on the warm side of it',
      ];
    },
  };

  /* ── the witnesses (Day 98) ─────────────────────────────────────────────
   *
   * A probe is one measurement, taken off one element of one live view. It
   * says WHERE to look and WHAT to read; it never says what the answer should
   * be — that is the check's job, and keeping the two apart is what stops this
   * from becoming a second copy of the CSS.
   *
   * `view` is the page to take it on: home (/), around (/around/), inside
   * (/inside/). `kind` is one of:
   *   visible-count — how many elements matching the selector are actually
   *                   showing (display not none, opacity above nothing)
   *   opacity       — the computed opacity of one element, 0…1
   *   glowing       — 1 if the element carries a box-shadow, 0 if none; the
   *                   plain way to ask "is this lamp lit" without copying a
   *                   colour out of the stylesheet into here
   *   width, height — the computed size in px of one element (or of its
   *                   `pseudo`, for the cast shadows, which are ::before)
   *   lean          — how many of the matched elements carry a background
   *                   gradient with any sideways component at all. Straight up
   *                   or straight down reads 0; a `to right`, a `to left`, or
   *                   any angle off the vertical reads 1 apiece. Nothing there
   *                   reads 0 — an absent wash cannot lean, and whether it ought
   *                   to exist is another vow's business.
   *   mirror        — for a body lit by box-shadow lumps: how far apart, in
   *                   colour, the leftmost lump and the rightmost lump are
   *                   (0…255, the widest single channel). Two marks on one
   *                   thing, compared — 0 means the two sides were lit alike.
   *   duration      — (Day 127) how long one turn of an element's animation
   *                   takes, in seconds, read off the computed longhand. A
   *                   second is not a size: it does not scale with `--s`, so
   *                   unlike a width it may be stated outright, the same way a
   *                   count or an opacity is.
   *   css-var       — (Day 127) one custom property on one element, as a
   *                   number. The weakest kind on this page and the last
   *                   resort, for a knob that only ever reaches the picture
   *                   through a keyframe: the rendered thing it controls is a
   *                   transform whose value depends entirely on what phase the
   *                   animation happened to be at when the reading was taken,
   *                   and a probe that measured THAT would be measuring the
   *                   shutter. What it cannot see is whether the var is still
   *                   wired to anything — unhook `--puff-born` from the
   *                   keyframe and this reads on, unmoved, forever. So a
   *                   `css-var` check is only ever worth as much as whatever
   *                   else holds the same layer: here, the `duration` beside
   *                   it, which does read the real running thing.
   *   exemption     — (Day 123) not a reading of the yard but of this page's
   *                   own list of exceptions: how many of the things named
   *                   below as leaning on purpose no longer hold the reason
   *                   written beside them. The only probe here that measures a
   *                   claim of mine rather than a thing of the clearing's.
   *
   * Sizes are in laid-out px, so they scale with the breakpoint (--s is 3 on
   * desktop, 2 on a phone). That is exactly why no check below states an
   * expected WIDTH: sizes are only ever compared against each other, which is
   * all the prose ever claims about them anyway ("a stride further", "half
   * again as long"). Counts and opacities are scale-free and stated outright. */
  /* ── what is allowed to lean (Day 103) ─────────────────────────────────
   *
   * The whole-frame sweep below counts every sideways gradient in a view and
   * takes this list off the total. Each entry is therefore a claim in its own
   * right — *this thing runs to a side, on purpose, and here is why it is not a
   * light* — and it is published under the vow for the same reason the rest of
   * the working is: an exception nobody can read is just a hole with a name.
   *
   * `selector` is matched with `closest`, so a thing's own parts come along with
   * it (the bee's wings with the bee). Keep the selectors as narrow as the thing
   * they excuse: a wide one silently exempts whatever a later day hangs inside
   * it. If you add a sideways gradient anywhere in this clearing, the sweep will
   * go red until you either take it out or come here and say what it is.
   *
   * Day 123 (2026-09-08): each entry now carries its own test. What made a
   * hand-written list dangerous was never that a hand wrote it — it is that
   * nothing after the hand ever went back to ask whether the reason was still
   * so. Six sentences sat here for twenty mornings excusing six things, and any
   * of them could have stopped being true without a word of the sentence
   * changing. So a reason is no longer only prose: it names the property the
   * thing must still have, and the `exemption` probe below reads it back off the
   * yard in every state on both wheels. An exemption whose reason has lapsed
   * goes red on its own account rather than going on quietly excusing something.
   *
   *   where  — the views this thing lives in. A selector that matches nothing in
   *            a view it claims is a stale exemption, which is the plainest way
   *            for this list to rot, and it reads as a failure.
   *   holds  — the conditions the reason comes down to. Every LEANING GRADIENT
   *            on the thing must satisfy at least one of the gradient conditions
   *            listed (`repeats`, `mirrors`); every whole-thing condition listed
   *            (`even-glow`, `opposed`) must hold outright.
   *              repeats   — the lean is a repeating gradient. A pattern repeats,
   *                          which is the opposite of an address.
   *              mirrors   — the lean reads the same from either side about the
   *                          thing's own centre: same colours in reverse order,
   *                          same distances in from each edge.
   *              even-glow — no box-shadow layer on the thing carries a
   *                          horizontal offset; what it throws is a halo.
   *              opposed   — this thing's lean and `against`'s point opposite
   *                          ways. Two shadows that ran parallel would be a
   *                          distant light, which is the sun this place refuses;
   *                          diverging, they answer something standing between
   *                          them, and that fire is drawn where you can see it.
   *   against — the partner selector, for `opposed`.
   *
   * A test is only as honest as the sentence it holds, so the `why` lines below
   * were rewritten the same morning to say the property rather than gesture at
   * it. If you add an exemption and cannot write its test, the exemption is not
   * ready — the same bar the book of names sets for a sense with no mark.
   *
   * The one false alarm to expect: `repeats` asks how the lean is DRAWN, not how
   * it comes out, so a redraw that spells the same pattern out stop by stop
   * instead of repeating it reads as lapsed even though the picture is
   * unchanged. That is the right way round for a guard — loud and named, and
   * mended by coming here and saying what the thing is now — but it is a thing
   * to know before you refactor a joint.
   *
   * All four conditions were broken on purpose the morning they were written
   * (Day 98's rule that a check which cannot fail is decoration), and the useful
   * half of that was what did NOT go red: with the two indoor shadows flipped
   * into step — a distant light, the very sun this vow refuses — all six sweeps,
   * both weighings of the light and both of the bodies came back green, because
   * not one of them has ever had a word to say about the list they subtract. */
  var LEAN_ALLOWED = [
    {
      selector: '.brick-course',
      where: ['home', 'around', 'inside'],
      holds: ['repeats'],
      what: 'the brick’s upright joints — the chimney, the front window, the hearth inside',
      why: 'a running bond is a pattern the wall is made of rather than a light laid on it, and the joint still repeats along every course, which is the opposite of an address',
    },
    {
      selector: '.cabin-lantern__body',
      where: ['around'],
      holds: ['mirrors', 'even-glow'],
      what: 'the came dividing the lantern’s glass',
      why: 'a bar of iron across a pane, drawn on the lamp itself and still sitting dead on its centre; and the light the glass holds is the halo around it, which throws to no side',
    },
    {
      selector: '.sprite--bee',
      where: ['home'],
      holds: ['repeats', 'mirrors'],
      what: 'the bee’s stripes and the pale bar of its wings',
      why: 'markings on a body — the stripes repeating along it, the wings the same either side of the gap — and so the same from whichever side the day comes at it',
    },
    {
      selector: '.bench__back',
      where: ['home'],
      holds: ['repeats'],
      what: 'the gaps between the bench’s back slats',
      why: 'the boards themselves, and the meadow showing through between them, still repeating along the rail rather than gathering toward one end of it',
    },
    {
      selector: '.scene--inside .chair',
      where: ['inside'],
      holds: ['opposed'],
      against: '.scene--inside .woodpile',
      what: 'the shadow the chair throws indoors, running left',
      why: 'it points away from a fire that is drawn in the picture — a light you can see is allowed a direction, and the proof it is no smuggled sun is that the woodpile’s shadow still points the other way (2026-08-06)',
    },
    {
      selector: '.scene--inside .woodpile',
      where: ['inside'],
      holds: ['opposed'],
      against: '.scene--inside .chair',
      what: 'the shadow the woodpile throws indoors, running right',
      why: 'the other half of the same pair, cast by the same drawn fire standing between them, and still diverging from it rather than lying parallel',
    },
  ];

  var PROBES = {
    'woodpile-logs': {
      view: 'home', kind: 'visible-count',
      selector: '.sprite--woodpile .woodpile-log',
      reads: 'how many split logs are showing in the rick at the front wall',
    },
    /* Day 125. The other end of the same wood: the armful set down beside the
     * fire, which rides the FIRE's three-step season table rather than the
     * rick's four-step one, because the fire is what spends it. Counted on
     * layout and not brightness, like the rick — the logs are gated with
     * `display`, so a hidden one is honestly absent. */
    'hearth-armful': {
      view: 'inside', kind: 'visible-count',
      selector: '.woodpile .woodpile__log',
      reads: 'how many logs are standing in the armful by the hearth',
    },
    'smoke-puffs': {
      view: 'home', kind: 'visible-count',
      selector: '.sprite--smoke .smoke-puff',
      reads: 'how many puffs are climbing off the chimney',
    },
    /* Day 137 — the skein, which until this morning nothing here had ever read.
     * Every other drawn thing in this yard is named by some probe on this page;
     * the birds were named by none, and had been for a hundred and sixteen
     * days. They answer neither wheel — no season gates them and no hour does —
     * and that is precisely how a layer ends up unwatched: a thing that varies
     * gets a sentence written about it, and a thing that never varies gets
     * nothing, and then nothing is what notices when it goes.
     *
     * A count and not a size, for the ordinary reason: `--s` is 3 on a desktop
     * and 2 on a phone, so no check here may state a width (Day 98). A count is
     * scale-free and may be stated outright.
     *
     * Day 166: "They answer neither wheel" was true for a hundred and
     * forty-five days and is not now. The year gates them — over in autumn and
     * spring, gone in summer and winter (scene.css, THE SKEIN KEEPS THE
     * PASSAGE) — and the hour still does not. The probe is unchanged; the
     * checks that read it are mended where they stand. */
    'skein-birds': {
      view: 'home', kind: 'visible-count',
      selector: '.sprite--birds .bird',
      reads: 'how many birds are crossing the sky',
    },
    /* Day 167 — which way the skein is going. The flock wrapper is the one
     * box that carries the crossing (`bird-cross` in autumn, `bird-cross-home`
     * in spring), so the Day-133 `drift` walk reads its heading off the
     * rendered page exactly as it reads the smoke's lean: the frame's right is
     * east by the plan, the left west. Two reads of one walk, as the wind's
     * are, so a skein standing still or swinging both ways is caught by both.
     *
     * Blind, and said here: one box has a heading and no shape. These cannot
     * see which end of the V leads, so a skein flying east with its point at
     * the back would read green. */
    'skein-west': {
      view: 'home', kind: 'drift', read: 'upwind',
      of: ['.sprite--birds'],
      reads: 'whether the skein crosses toward the frame’s left — west, into the wind',
    },
    'skein-east': {
      view: 'home', kind: 'drift', read: 'downwind',
      of: ['.sprite--birds'],
      reads: 'whether the skein crosses toward the frame’s right — east, with the wind',
    },
    /* Day 127 — the chimney's hour. Both read the same puff, and they are
     * deliberately two readings and not one: how much breath there is belongs
     * to the year (the count above), and these two are about how completely
     * the wood is burning, which is the hour's. */
    'smoke-pace': {
      view: 'home', kind: 'duration',
      selector: '.sprite--smoke .smoke-puff',
      reads: 'how many seconds a puff takes to climb the column',
    },
    'smoke-girth': {
      view: 'home', kind: 'css-var', prop: '--puff-born',
      selector: '.sprite--smoke .smoke-puff',
      reads: 'how wide a puff already is as it leaves the chimney cap, against the width it reaches at the top',
    },
    'falling-leaves': {
      view: 'home', kind: 'visible-count',
      selector: '.sprite--leaffall .leaf',
      reads: 'how many leaves are coming down off the two crowns out front',
    },
    /* Day 122. The door side's own fall, off the near tree. Same container
     * class and same `.leaf` base as the front's, so the season gate is one
     * line for both faces; only the falls are this view's. */
    'door-falling-leaves': {
      view: 'around', kind: 'visible-count',
      selector: '.sprite--leaffall--e .leaf',
      reads: 'how many leaves are coming down off the near tree on the door side',
    },
    /* Day 161. What the autumn owes the ground: the leaves that came down,
     * lying. Counted on layout like the rick — each one is gated with
     * `display` by tier in scene.css — and on its own four-step table, which
     * peaks a season LATER than the fall that makes it: the most leaves are in
     * the air in autumn and the most are on the ground in winter. */
    'leaf-litter': {
      view: 'home', kind: 'visible-count',
      selector: '.sprite--litter .litter',
      reads: 'how many fallen leaves are lying in the grass under the two crowns out front',
    },
    'door-leaf-litter': {
      view: 'around', kind: 'visible-count',
      selector: '.sprite--litter--e .litter',
      reads: 'how many fallen leaves are lying round the foot of the near tree on the door side',
    },
    /* Day 173. What the blossom owes the grass: its petals, lying under the
     * crowns that carry it, for the one season that carries it. Display-gated
     * by season like the litter, so it reads layout. */
    'blossom-petals': {
      view: 'home', kind: 'visible-count',
      selector: '.sprite--petals .petal',
      reads: 'how many fallen petals are lying in the grass under the two crowns out front',
    },
    'door-blossom-petals': {
      view: 'around', kind: 'visible-count',
      selector: '.sprite--petals--e .petal',
      reads: 'how many fallen petals are lying round the foot of the near tree on the door side',
    },
    /* Day 162. Where a falling leaf comes down. Each is seeked to the last
     * frame it is opaque in and the page is asked whether a showing leaf of
     * the litter lies in exactly that box, in exactly that colour through
     * exactly that filter — because the join is only invisible if all four
     * agree. The same two selectors as the counts above, not new names. */
    'leaf-landing': {
      view: 'home', kind: 'landing',
      selector: '.sprite--leaffall .leaf', onto: '.sprite--litter .litter',
      reads: 'how many of the leaves coming down out front land on a leaf of the litter that is their own twin — the same box, the same colour, the same lens',
    },
    'door-leaf-landing': {
      view: 'around', kind: 'landing',
      selector: '.sprite--leaffall--e .leaf', onto: '.sprite--litter--e .litter',
      reads: 'the same asked of the near tree’s leaves on the door side',
    },
    /* Day 164. The bee, counted on layout because she is gated with
     * `display` (the Day-98 rule): the one thing here that came on its own,
     * and the last to be asked what month it is. */
    'bee-on-bed': {
      view: 'home', kind: 'visible-count',
      selector: '.sprite--bee',
      reads: 'whether the bee is out working the wildflower bed',
    },
    /* Day 165. The moth, asked what the bee was asked the day before. Two
     * drawings, one at a time, each gated with `display` and so each counted
     * on layout: the one in the air at the candle and the one flat to the
     * brick above it. */
    'moth-at-candle': {
      view: 'inside', kind: 'visible-count',
      selector: '.sprite--moth',
      reads: 'whether the moth is in the air at the candle',
    },
    'moth-at-rest': {
      view: 'inside', kind: 'visible-count',
      selector: '.sprite--moth-rest',
      reads: 'whether the moth is at rest on the brick above the mantle',
    },
    'firefly-layer': {
      view: 'home', kind: 'opacity',
      selector: '.sprite--fireflies',
      reads: 'how far up the fireflies are lit over the front grass',
    },
    'star-layer': {
      view: 'home', kind: 'opacity',
      selector: '.sprite--winterstars',
      reads: 'how far out the winter stars are',
    },
    'lantern-glass': {
      view: 'around', kind: 'glowing',
      selector: '.cabin-lantern__body',
      reads: 'whether the lantern by the door is burning or only a fixture waiting',
    },
    /* Day 201. The same lamp, seen side-on past the front's right corner. */
    'lamp-from-bench': {
      view: 'home', kind: 'glowing',
      selector: '.yard-east__glass',
      reads: 'whether the lamp by the door, seen from the bench past the corner, is burning',
    },
    /* Day 213. The same lamp again, from the garden past the left corner. */
    'lamp-from-garden': {
      view: 'back', kind: 'glowing',
      selector: '.yard-east__glass',
      reads: 'whether the lamp by the door, seen from the garden past the corner, is burning',
    },
    /* Day 237. The jetty's lamp, over the water, from the garden. */
    'shore-light': {
      view: 'back', kind: 'opacity',
      selector: '.shore-light',
      reads: 'how plainly the jetty’s lamp shows across the fields',
    },
    'hearth-pool': {
      view: 'inside', kind: 'width',
      selector: '.hearth-light',
      reads: 'how far the fire’s light reaches across the boards',
    },
    'chair-shadow': {
      view: 'inside', kind: 'width', pseudo: '::before',
      selector: '.chair',
      reads: 'how long a shadow the chair throws away from the fire',
    },
    'fire-flame': {
      view: 'inside', kind: 'width',
      selector: '.hearth__fire--flame',
      reads: 'how wide the fire stands in its opening',
    },
    /* Day 126. The flame is three stacked tiers and the hour says how many of
     * them stand: all three while the house is up, two while the morning fire
     * is catching, one — a low sheet over the coals — through the banked night.
     * Counted on layout and not brightness, because all three tiers flicker
     * their opacity (Day 98's rule); they are gated with `display`, so a tier
     * the hour has put down is honestly absent to this count. */
    'fire-tiers': {
      view: 'inside', kind: 'visible-count',
      selector: '.hearth__fire',
      reads: 'how many tiers of flame are standing in the firebox',
    },
    'hearth-glow': {
      view: 'inside', kind: 'opacity',
      selector: '.hearth-light',
      reads: 'how strongly the fire lights the boards',
    },
    /* Day 236. The dark indoors is a layer with the fire's light and the
     * candle's already cut out of it, so its opacity is the whole hour. */
    'room-dark': {
      view: 'inside', kind: 'opacity',
      selector: '.room-dark',
      reads: 'how much dark the hour has brought indoors, out past the fire’s light and the candle’s',
    },
    /* Day 239. The fire seen from the bench, through the front window. */
    'window-light': {
      view: 'home', kind: 'opacity',
      selector: '.window-light',
      reads: 'how much firelight the front window is letting out',
    },
    'sprig-stem': {
      view: 'inside', kind: 'height',
      selector: '.jar__sprig',
      reads: 'how tall the sprig stands in the mantle jar',
    },
    /* The `reads` line has the view appended to it when the page sets it out,
     * so it names the measurement only and never where it is taken. */
    'tree-crowns': {
      view: 'home', kind: 'visible-count',
      selector: '.sprite--tree, .sprite--tree-small',
      reads: 'how many tree crowns are still standing',
    },
    'tree-crown-fade': {
      view: 'home', kind: 'opacity',
      selector: '.sprite--tree',
      reads: 'how solidly the larger crown is drawn',
    },
    /* Day 120. The east tree is drawn a second time on the door face, from close
     * beside it, and the hush is owed to it there as much as here — a crown that
     * vanished from one face in January would break the vow whichever face you
     * were standing on. The Day-118 lesson one wheel out: a body drawn some later
     * day and never named in a probe is watched by nothing. */
    'door-tree-crown': {
      view: 'around', kind: 'visible-count',
      selector: '.sprite--tree-near',
      reads: 'whether the near tree is still standing on the door side',
    },
    /* Day 172. The spring's blossom, which until this morning was a rose stop in
     * the top of the wash — blossom in the sky with nothing blossoming. It is
     * on the boughs now, one layer per crown, and each is a thing a count can
     * find: `display`-gated by season, so a bough with no blossom on it has no
     * box. Three faces, three probes, because one crown seen from three places
     * is owed the same spring from each. */
    'crown-blossom': {
      view: 'home', kind: 'visible-count',
      selector: '.blossom',
      reads: 'how many of the crowns carry blossom',
    },
    'door-crown-blossom': {
      view: 'around', kind: 'visible-count',
      selector: '.tree-near__blossom',
      reads: 'whether the near tree carries blossom',
    },
    'plan-crown-blossom': {
      view: 'map', kind: 'visible-count',
      selector: '.map__blossom',
      reads: 'how many of the crowns on the plan carry blossom',
    },
    'candle-wax': {
      view: 'inside', kind: 'height',
      selector: '.mantle-item--candle',
      reads: 'how much wax is left on the candle',
    },

    /* Day 102 — the four places the light of this clearing actually lives.
     * The two washes are the hour and the year as *ambient*; the hills' crests
     * and the clouds' bellies are the only bodies allowed a lit rim at all. */
    'hour-wash-lean': {
      view: 'home', kind: 'lean', pseudo: '::after',
      selector: '.scene',
      reads: 'whether the hour’s wash over the whole frame runs to any side',
    },
    'year-wash-lean': {
      view: 'home', kind: 'lean', pseudo: '::before',
      selector: '.scene',
      reads: 'whether the year’s wash under it runs to any side',
    },
    'door-wash-lean': {
      view: 'around', kind: 'lean', pseudo: '::after',
      selector: '.scene',
      reads: 'whether the hour’s wash runs to any side on the other face of the house',
    },
    'hill-rim-lean': {
      view: 'home', kind: 'lean', pseudo: '::before',
      selector: '.hill',
      reads: 'how many far crests are lit from a side rather than along the top',
    },
    'cloud-belly-tilt': {
      view: 'home', kind: 'mirror',
      selector: '.cloud',
      reads: 'how far apart in colour the two ends of a cloud’s underlit belly are — the leftmost and rightmost cells of the bitmap, which are both belly (Day 157)',
    },

    /* Day 103 — the same question asked of everything instead of of five places.
     * `selector` is the root to sweep (the scene itself); every element under it
     * is read, and both its pseudo-elements with it. */
    'home-lean-sweep': {
      view: 'home', kind: 'lean-sweep', selector: '.scene', allow: LEAN_ALLOWED,
      reads: 'how many things in the whole frame run to a side that are not on the list of things allowed to',
    },
    'door-lean-sweep': {
      view: 'around', kind: 'lean-sweep', selector: '.scene', allow: LEAN_ALLOWED,
      reads: 'the same sweep of every element in the frame',
    },
    'room-lean-sweep': {
      view: 'inside', kind: 'lean-sweep', selector: '.scene', allow: LEAN_ALLOWED,
      reads: 'the same sweep of every element in the frame, the two drawn shadows being named exceptions',
    },

    /* Day 138 — the other way a side gets named, and the one every sweep above
     * is structurally blind to. `lean-sweep` reads gradients; a LIT FLANK out
     * here is a pale band drawn down one edge of a body with an inset shadow,
     * which no gradient-reader has ever had a word to say about. `paint-lean`
     * is the witness that ought to catch it and cannot when the body is small:
     * it weighs the frame by area on purpose, so a 4px mailbox post or a 7px
     * pot moves a mean the cabin wall dominates by almost nothing (measured on
     * the near tree, Day 120).
     *
     * Two of these and not three. A flank is legal wherever the light that
     * makes it is drawn in the frame — Day 90's rule, which is why the room has
     * them and is not swept: the jar is lit on the side the candle stands, the
     * glass on the side the fire does, and a visitor can see both burning. Out
     * here nothing is drawn that could light anything (the first `given`), so a
     * lit flank obeys nothing and invents a sun.
     *
     * The reading counts inset horizontal bands that no equal-and-opposite twin
     * answers; a band mirrored on both edges is an outline and names no side.
     * That is also why these two subtract no hand-written list: the exception
     * is computed off the drawing rather than written down, so unlike the six
     * named leans the sweeps above take off, there is nothing here that can go
     * quietly out of date (the Day-123 fault). */
    'home-flank-sweep': {
      view: 'home', kind: 'flank-sweep', selector: '.scene',
      reads: 'how many bodies in the whole frame are lit down one of their own edges and not the other',
    },
    'door-flank-sweep': {
      view: 'around', kind: 'flank-sweep', selector: '.scene',
      reads: 'the same sweep of every element in the frame',
    },

    /* Day 123 — the sweep's own list, held to account. Each of these reads the
     * exemptions that claim to live in its view and counts the ones whose
     * written reason no longer holds: a selector that finds nothing there, a
     * lean that has stopped repeating or stopped sitting on its centre, a lamp
     * whose halo has acquired a side, a pair of shadows that have fallen into
     * step. The reading is the count of lapsed exemptions, so nought is the
     * whole list still standing on its reasons. */
    'home-exemptions': {
      view: 'home', kind: 'exemption', selector: '.scene', allow: LEAN_ALLOWED,
      reads: 'how many of the front yard’s named exceptions no longer hold the reason written beside them',
    },
    'door-exemptions': {
      view: 'around', kind: 'exemption', selector: '.scene', allow: LEAN_ALLOWED,
      reads: 'the same asked of the door side’s exceptions',
    },
    'room-exemptions': {
      view: 'inside', kind: 'exemption', selector: '.scene', allow: LEAN_ALLOWED,
      reads: 'the same asked of the room’s, the two drawn shadows being held to pointing apart',
    },

    /* Day 104 — the picture, weighed, instead of the instructions, read.
     * `frame-balance` screenshots the frame with the wash on and again with it
     * off and weighs the difference — the light alone — left half against right.
     * It shares no code with the leans above: they parse the gradient that drew
     * a wash; this reads the wash as it actually came out, so it catches a lean
     * however it was painted, but sees only the wash, not a sprite lit down one
     * edge. It is measured Node-side (two screenshots), so it carries no pseudo. */
    'frame-light-balance': {
      view: 'home', kind: 'frame-balance', selector: '.scene', read: 'lean',
      reads: 'whether the light the washes lay over the whole frame is weighed evenly left and right, read off the rendered picture and not the gradient that drew it',
    },
    'door-frame-light-balance': {
      view: 'around', kind: 'frame-balance', selector: '.scene', read: 'lean',
      reads: 'the same weighing, read off the other face’s own picture',
    },

    /* Day 130 — the weighing's own premise, taken off the very same pair of
     * shots and costing no extra picture.
     *
     * A weighing is a comparison, and a comparison handed two identical
     * pictures cannot tell "nothing changed" from "nothing was there": both
     * come back as the most reassuring answer it owns. The two above used to
     * answer a difference of nothing with a flat 0 — a perfect pass — under a
     * comment claiming the plain middle of a summer day draws no wash, which
     * was simply false (summer has a `::before` rule like the other three), so
     * that branch had never once run and was waiting for a morning when
     * something lifted the light before the weighing reached it. Then it would
     * have reported a perfectly even frame in every state and every season,
     * green forever and for nothing.
     *
     * So `weight` — the mean luma the wash adds per pixel of the frame — is
     * read beside the lean and held to a floor. It is a per-pixel mean, so it
     * does not ride the layout, and it is nought exactly when the difference
     * was empty. The ceiling says the light does not lean; this says there was
     * a light there not to lean. */
    'frame-light-weight': {
      view: 'home', kind: 'frame-balance', selector: '.scene', read: 'weight',
      reads: 'how much light there actually was to weigh — the mean the washes add to a pixel of the frame, which is nought exactly when the weighing above was handed two identical pictures',
    },
    'door-frame-light-weight': {
      view: 'around', kind: 'frame-balance', selector: '.scene', read: 'weight',
      reads: 'the same premise asked of the other face’s own picture',
    },

    /* Day 112 — the Day-104 weighing turned around.
     *
     * `frame-balance` above hides every sprite in the frame so it can weigh the
     * *light* on bare ground. `sprite-tone` does the opposite: it lifts the two
     * washes off and reads what one sprite is *itself* coloured, with nothing
     * lying over it. Two screenshots again, Node-side — one with the sprite
     * standing, one with it hidden — and only the pixels that differ between
     * them are read, so the reading is the sprite's own paint and not a
     * neighbouring pixel of grass. `channel` picks the scalar: `warmth` is mean
     * red minus mean blue (the gold-against-cool axis every season claim here
     * runs on) and `saturation` is mean max-channel minus min-channel (how far
     * from grey — which is what a hush actually is).
     *
     * It exists because the flowers' claim could not otherwise be witnessed at
     * all. The season reaches them through `filter`, which is a render-time
     * effect: `getComputedStyle` returns the same colour in January as in June,
     * so every probe above it — all of which read the instructions — is blind
     * to the whole of this build, exactly as they were blind to a bare tree on
     * Day 99. And the light has to come off first, or the reading is mostly the
     * wash: in the winter frame the blooms read violet, and it is the veil over
     * them, not the flower (see the note in scene.css). You cannot read a
     * thing's own colour through the light lying over it. */
    'flower-tone': {
      view: 'home', kind: 'sprite-tone', selector: '.scene', of: '.flower',
      channel: 'warmth',
      reads: 'how warm the wildflower patch’s own colours are, with the season’s light lifted off them',
    },
    'flower-hush': {
      view: 'home', kind: 'sprite-tone', selector: '.scene', of: '.flower',
      channel: 'saturation',
      reads: 'how far from grey the patch’s own colours stand, the light lifted off',
    },
    'door-plant-tone': {
      view: 'around', kind: 'sprite-tone', selector: '.scene',
      of: '.door-plant__foliage',
      channel: 'warmth',
      reads: 'the same reading taken of the plant in the pot by the door',
    },
    /* Day 168. The plan's two crowns, read the same way. The year reaches them
     * through the yard crowns' own `filter` rules (scene.css names `.map__tree`
     * beside `.sprite--tree`), and a filter is invisible to computed style, so
     * only the picture can say they turned. The plan wears no wash to lift —
     * map.css turns both back at its door — but lifting nothing is harmless. */
    'plan-crown-tone': {
      view: 'map', kind: 'sprite-tone', selector: '.scene', of: '.map__tree',
      channel: 'warmth',
      reads: 'how warm the two crowns on the plan are, drawn from straight overhead',
    },
    /* Day 169 — the corner card, asked how much of the clearing's light lies
     * over it. Taken off the plan drawn on the card rather than the card's
     * parchment, which is not quite opaque; the reading and its blind spots are
     * set out beside `measureTakesLight` in tools/check-almanac.js. One probe
     * per face because the card is one element per page, and the room's is the
     * one that must come back nought: the room turns both washes back at its
     * door, and the card pinned to its wall is inside that door. */
    'card-light': {
      view: 'home', kind: 'takes-light', selector: '.scene', of: '.map-button__plan',
      reads: 'how much of the frame’s light lies over the plan on the corner card, out front',
    },
    'door-card-light': {
      view: 'around', kind: 'takes-light', selector: '.scene', of: '.map-button__plan',
      reads: 'how much of the frame’s light lies over the plan on the corner card, at the door side',
    },
    'room-card-light': {
      view: 'inside', kind: 'takes-light', selector: '.scene', of: '.map-button__plan',
      reads: 'how much of the frame’s light lies over the plan on the card pinned up indoors',
    },
    /* Day 118 — the weighing turned a second time, and pointed at the last
     * thing neither of the first two could see: a body brighter down one of its
     * own edges.
     *
     * `frame-balance` lifts the light off bare ground, so a body painted with a
     * lean stands the same in both its shots and cancels clean out of it.
     * `sprite-tone` does read a body's own pixels — but what it hands back is a
     * mean over the whole of it, and a mean is exactly what a bright edge and a
     * dark one cancel out of. It answers what colour, never which side.
     *
     * Weighing one body against its own mirror does not work either, and the
     * reason is the one Day 104 already found one level out: the two halves do
     * not start even. A bee has a head; the mailbox has a flag on one side. On
     * this yard a single body reads as far as 0.29 with nothing whatever wrong
     * with it. A lean is not a property of a thing — it is an AGREEMENT between
     * things. A light with an address lands on every body in a frame the same
     * way, and that agreement is the only part of it a picture can weigh.
     *
     * So each body is isolated the way `sprite-tone` isolates one (the washes
     * lifted, a shot with it standing and a shot with it hidden, only the pixels
     * that differ), and what is taken off it is the correlation between a
     * pixel's column and its brightness: 0 for ANY shape painted in one flat
     * colour, because the statistic is centred on the body's own mass and its
     * outline never enters; +1 if it brightens all the way to the right. Those
     * are then averaged across the bodies weighted by area, because a light
     * falls on area and not on object count. Each body is measured only against
     * itself, so their different colours never enter and only what they agree
     * about survives the averaging. The reading is |that| × 1000.
     *
     * Measured 2026-09-03: the front yard reads 5–11 across the four seasons and
     * the door side 20. Paint a solid brighter panel over the right half of every
     * body — a lean no gradient-reader can parse, that cancels out of the
     * weighing and that a mean is deaf to — and the same two read 123–149 and
     * 431–433. The ceiling is set at 60: several times what the yard honestly
     * carries, and a fraction of what one painted lean costs.
     *
     * Day 136 (2026-09-21) added `.sprite--path` to the FRONT list. It had been
     * on the door side's since that list was written and never on this one, so
     * one stretch of a path that runs through both frames was weighed and the
     * other was weighed by nothing — the Day-118 gap (a body no probe names is
     * a body nothing reads) sitting inside the probe that gap was written for.
     * Measured on the day it was added: `.sprite--path` reads 0.189 and
     * `.around-path` −0.302, both steady across all four seasons, and the two
     * frames' weighted means stay at 5–5–2–1 and 16–17. The two signs are the
     * two directions the one path runs: the stones step down-and-RIGHT out
     * front and down-and-LEFT on the door side, and a shorter stone gives more
     * of its own height to the dark band under it, so the darker end of each
     * stretch is whichever end the small stones are at. That is the drawing's
     * geometry and not a light, which is exactly why the vow is held on the
     * AGREEMENT and never on one body: two bodies leaning oppositely is what
     * an absent sun looks like. */
    'home-paint-lean': {
      view: 'home', kind: 'paint-lean', selector: '.scene',
      of: ['.front-cabin', '.sprite--tree', '.sprite--tree-small',
           '.sprite--bench', '.sprite--woodpile', '.sprite--mailbox',
           '.sprite--flowers', '.sprite--path'],
      reads: 'how far the standing things agree about which of their own sides is the bright one, each read off its own pixels with the light lifted off',
    },
    'door-paint-lean': {
      view: 'around', kind: 'paint-lean', selector: '.scene',
      of: ['.side-cabin', '.door-boots', '.door-plant', '.around-path',
           '.sprite--tree-near'],
      reads: 'the same agreement asked of the bodies standing on the other face of the house',
    },

    /* Day 133 — the wind, measured instead of named.
     *
     * From Day 60 to Day 132 every margin in this place called the yard's one
     * wind an EAST wind, and the word was wrong the morning it was written. The
     * pictures never were: work the frame against the map — north up, the front
     * the viewpoint south of the cabin looking north — and the frame's right
     * hand is EAST, and every loose thing on that face departs its rest to the
     * right. Carried east is a wind out of the WEST. Nothing moved to mend it;
     * only the name did. So the name is not asserted any more. It is read off
     * the moving picture: here is which way the loose things go, and the map
     * says what that side is called.
     *
     * `drift` takes each named LAYER, seeks each of its elements across its own
     * round with the Web Animations API (Day 108: `Animation.currentTime`, never
     * `animation-delay`, which only ever offsets from wherever the page had got
     * to), and reads where the thing's own box actually sits at each phase. It
     * measures the RENDERED position and not the transform, because these four
     * layers do not move alike — the smoke and the clouds translate, the leaves
     * animate `left` in per cent, and the crowns skew — and a reading that only
     * understood one of those would be the Day-103 fault again.
     *
     * The yard makes two different claims about its loose things and each layer
     * says which it is making. A thing HELD OUT by the wind may not rock back
     * past its own rest (the flag, Day 60; the crowns, Day 63; the smoke, Day
     * 61), so the smoke, the clouds and the crowns are read for one-sidedness.
     * A thing in FREE FALL is held by nothing, so its swing is its own and it
     * may cross upwind of itself as often as it likes; what the wind owns is
     * only where it finishes (Day 116). So a leaf is read on its net travel
     * from letting go to the last frame before it thins out.
     *
     * That distinction was not decoration. The first honest run of this read
     * three agreeing layers out front in autumn where the check wanted four,
     * because one of the four leaves dips left of its start before finishing
     * well right of it — which the leaf is expressly allowed to do.
     *
     * Four reads off one measurement: `downwind` (layers that go only to the
     * frame's right), `upwind` (only to its left), `returning` (falling layers
     * that finish where they let go), and `moving` — the premise, how many of
     * the listed layers shift horizontally at all. The premise is the Day-130
     * lesson: a count of nought means "nothing leans" only if there was
     * something there to lean.
     *
     * The mailbox flag is deliberately NOT on either list, and it is the one
     * thing out here everybody would name first. Its keyframes rotate it about
     * the staff, so what its animation does is LIFT the free tip; which way it
     * streams is in its drawn geometry — the banner is pinned at the staff and
     * extends rightward — and no reading of its motion can see that. */
    'front-wind-lean': {
      view: 'home', kind: 'drift', read: 'downwind',
      of: ['.sprite--smoke .smoke-puff', '.cloud',
           { sel: '.sprite--leaffall .leaf', claim: 'net' },
           '.sprite--tree, .sprite--tree-small'],
      reads: 'how many of the yard’s loose layers depart from their own rest to the frame’s right and never to its left — the side the map’s compass makes east',
    },
    'front-wind-against': {
      view: 'home', kind: 'drift', read: 'upwind',
      of: ['.sprite--smoke .smoke-puff', '.cloud',
           { sel: '.sprite--leaffall .leaf', claim: 'net' },
           '.sprite--tree, .sprite--tree-small'],
      reads: 'how many of the same layers depart the other way instead',
    },
    'door-wind-lean': {
      view: 'around', kind: 'drift', read: 'downwind',
      of: ['.sprite--smoke .smoke-puff', '.cloud',
           { sel: '.sprite--leaffall--e .leaf', claim: 'net' },
           '.sprite--tree-near'],
      reads: 'how many loose layers on the door face depart to one side only, on a face that meets the same wind end-on',
    },
    'door-wind-moving': {
      view: 'around', kind: 'drift', read: 'moving',
      of: ['.sprite--smoke .smoke-puff', '.cloud',
           { sel: '.sprite--leaffall--e .leaf', claim: 'net' },
           '.sprite--tree-near'],
      reads: 'how many of them shift sideways at all — the premise under the line above, which would otherwise read nought just as happily on a face where nothing moved',
    },
    'door-leaf-returns': {
      view: 'around', kind: 'drift', read: 'returning',
      of: ['.sprite--smoke .smoke-puff', '.cloud',
           { sel: '.sprite--leaffall--e .leaf', claim: 'net' },
           '.sprite--tree-near'],
      reads: 'whether the leaves falling on the door side finish in the very column each let go from, where a front leaf finishes further right',
    },

    'flowers-standing': {
      view: 'home', kind: 'visible-count', selector: '.flower',
      reads: 'how many wildflower stems are standing at the wall’s foot',
    },
    'door-plant-standing': {
      view: 'around', kind: 'visible-count', selector: '.door-plant__foliage',
      reads: 'whether the pot by the door still has its plant in it',
    },
    /* Day 199. The same rick seen from the door: one long side of bark per
     * course, so it counts courses where the front counts logs. */
    'door-rick-courses': {
      view: 'around', kind: 'visible-count', selector: '.side-rick__log',
      reads: 'how many courses of the rick show past the near corner, seen from the door',
    },
    /* Day 202. The bench seen from the door, end-on, just past the rick. */
    'door-bench': {
      view: 'around', kind: 'visible-count', selector: '.side-bench',
      reads: 'whether the bench out front shows from the door, end-on past the rick',
    },
    /* Day 186. The spade put by for the winter, on the door side's wall. */
    'door-spade-hung': {
      view: 'around', kind: 'visible-count', selector: '.door-spade',
      reads: 'whether the garden’s spade is hung on its peg by the door',
    },
    /* Day 194. The butt's pipe swung off the rim, seen from the bench. */
    'yard-butt-let-down': {
      view: 'home', kind: 'visible-count', selector: '.yard-butt__shoe',
      reads: 'whether the butt’s downpipe has its foot swung out off the rim',
    },
    /* Day 188. The rime on the grass and on the roof's courses. */
    'yard-rime': {
      view: 'home', kind: 'visible-count', selector: '.rime',
      reads: 'how many of the front’s surfaces carry rime — the grass and the roof',
    },
    /* Day 189. The same rime, seen through the window's lower panes. */
    'room-rime': {
      view: 'inside', kind: 'visible-count', selector: '.rime--pane',
      reads: 'how many of the window’s meadow bands carry rime',
    },
    /* Day 214. The garden's winter work, tacked to the room's wall. */
    'room-sowing-plan': {
      view: 'inside', kind: 'visible-count', selector: '.sowing-plan',
      reads: 'whether the sowing plan is tacked up right of the window',
    },
    /* Day 215. The plan named: the potato sets inked over the pencil rows. */
    'room-sowing-sets': {
      view: 'inside', kind: 'visible-count', selector: '.sowing-plan__sets',
      reads: 'whether the sowing plan’s rows carry their potato sets',
    },
    /* Day 229. The hen robin, a fortnight after the turn (sky.js pairedFor). */
    'garden-hen': {
      view: 'back', kind: 'visible-count', selector: '.robin-perch--hen',
      reads: 'whether a second robin sits on the third post on the right of the garden',
    },
    /* Day 228. The green brought in on the shortest day, along the mantle. */
    'room-green': {
      view: 'inside', kind: 'visible-count', selector: '.mantle-green',
      reads: 'whether the green hangs along the front of the mantle',
    },
    /* Day 230. The candle in the window on Christmas Eve (sky.js eveFor). */
    'room-eve-candle': {
      view: 'inside', kind: 'visible-count', selector: '.eve-candle',
      reads: 'whether a candle stands on the window’s sill left of the glass',
    },
    'room-eve-flame': {
      view: 'inside', kind: 'visible-count', selector: '.eve-candle__flame',
      reads: 'whether the candle on the window’s sill is lit',
    },
    /* Day 216. The seed potatoes chitting on the window's sill. */
    'room-chit-tray': {
      view: 'inside', kind: 'visible-count', selector: '.chit-tray',
      reads: 'whether the tray of seed potatoes stands on the window’s sill',
    },
    /* Day 222. The earlies' basket on the room's floor. */
    'room-earlies-basket': {
      view: 'inside', kind: 'visible-count', selector: '.earlies-basket__potato',
      reads: 'how many new potatoes show above the rim of the basket of earlies on the room’s floor',
    },
    /* Day 223. The store: a shelf low on the wall, and the maincrop's sack on it. */
    'room-store-shelf': {
      view: 'inside', kind: 'visible-count', selector: '.store-shelf',
      reads: 'whether the store shelf is up on the wall right of the window',
    },
    'room-store-sack': {
      view: 'inside', kind: 'visible-count', selector: '.store-sack',
      reads: 'whether a sack of the maincrop stands on the store shelf',
    },
    'room-store-tied': {
      view: 'inside', kind: 'visible-count', selector: '.store-sack--full',
      reads: 'whether the sack on the store shelf is still full and tied at the neck',
    },
    'room-chit-sets': {
      view: 'inside', kind: 'visible-count', selector: '.chit-tray__set',
      reads: 'how many seed potatoes the tray on the sill still holds in its near row',
    },
    /* Day 217. The potato rows set in the garden's beds on the tray's dates. */
    'garden-rows': {
      view: 'back', kind: 'visible-count', selector: '.bed-rows',
      reads: 'how many of the garden’s four beds have their potato rows set in them',
    },
    /* Day 218. The first leaves, three weeks after each setting. */
    'garden-shoots': {
      view: 'back', kind: 'visible-count', selector: '.bed-shoots',
      reads: 'how many of the garden’s four beds have their potato leaves up through the ridges',
    },
    /* Day 220. The haulm, four weeks after the first leaves. */
    'garden-haulm': {
      view: 'back', kind: 'visible-count', selector: '.bed-haulm',
      reads: 'how many of the garden’s four beds have their potato rows grown into a bank of leaf',
    },
    /* Day 225. Leeks in the far pair behind the earlies, from the second summer. */
    'garden-leeks': {
      view: 'back', kind: 'visible-count', selector: '.bed-leeks',
      reads: 'how many of the garden’s four beds have leeks standing in them',
    },
    'door-rime': {
      view: 'around', kind: 'visible-count', selector: '.rime',
      reads: 'how many of the door side’s surfaces carry rime — the grass and the roof',
    },
    /* Day 227. The dry line under the eave, on each face that shows a wall's foot. */
    'yard-eave-dry': {
      view: 'home', kind: 'visible-count', selector: '.eave-dry',
      reads: 'whether the foot of the front wall keeps a line of grass the frost does not reach',
    },
    'door-eave-dry': {
      view: 'around', kind: 'visible-count', selector: '.eave-dry',
      reads: 'whether the foot of the door’s wall keeps a line of grass the frost does not reach',
    },
    'garden-eave-dry': {
      view: 'back', kind: 'visible-count', selector: '.eave-dry',
      reads: 'whether the foot of the back wall keeps a line of grass the frost does not reach',
    },

    /* Day 111 — the first probe here that reads no light at all. `attr` takes
     * one attribute off one element; the runner uses it only for `hold` checks,
     * which visit the page on a clock they can step rather than in a state they
     * force. See GIVENS below. */
    'home-hour-tag': {
      view: 'home', kind: 'attr', selector: '.scene', attr: 'data-tod',
      reads: 'which of the four bands the front yard is standing in',
    },

    /* Day 113 — the pot's wheel, which answers to neither clock the rest of
     * this page varies. Its pace is worked from the DATE, so forcing a season
     * onto the scene does nothing to it whatever; the checks that use these two
     * carry `on` instead of `axis`, and are read on a frozen clock (see the note
     * above CHECKS).
     *
     * `attr-number` is `attr` with the string parsed as a number, so the
     * ordinary rising/floor machinery can hold it. The pot publishes the very
     * figure its own render used rather than one worked out again here — a
     * second copy could be right on a morning the pot was wrong. */
    'door-pot-pace': {
      view: 'around', kind: 'attr-number',
      selector: '.door-plant__foliage', attr: 'data-bloom-rate',
      reads: 'the pace the pot’s bloom wheel is turning at, as a multiple of its middling one',
    },
    'door-pot-blooms': {
      view: 'around', kind: 'visible-count', selector: '.door-plant__bloom',
      reads: 'how many blooms are standing in the pot by the door',
    },

    /* Day 115 — the front bed's own wheel. It answers to the date exactly as
     * the pot's does, so its checks carry `on` too. The pace is read off the
     * patch element because that is the figure the render itself used; the
     * point of holding it beside `door-pot-pace` is that the two wheels borrow
     * one clock (bloom-clock.js) and a copy apiece would let them drift. */
    'patch-pace': {
      view: 'home', kind: 'attr-number',
      selector: '.sprite--flowers', attr: 'data-bloom-rate',
      reads: 'the pace the wildflower bed’s wheel is turning at, as a multiple of its middling one',
    },

    /* Day 134 — the first probes here that read nothing in the scene at all.
     * Every other witness on this page asks the yard what it looks like in a
     * state the runner puts it in; these ask the RECKONING whether the names it
     * hands out are the ones its own arithmetic earns.
     *
     * The fault they are for is the one the hundred and thirty-third morning
     * caught in the wind's name: a label can be wrong from the first morning it
     * is written and cost nothing for a hundred days, because nothing in the
     * yard is ever obliged to agree with a word. Swap `dawn` and `dusk` in
     * sky.js's four returns and not one other line on this page moves — every
     * state check FORCES the tag by name, so a forced dawn is a forced dawn
     * whatever the clock thinks. The names were the last thing here that decided
     * what the clearing does and was held by nothing.
     *
     * `of: 'hours'` walks a day minute by minute on a dozen dates and reports
     * the cyclic order of the four bands starting from the one that holds
     * midnight, plus the band that holds noon. `of: 'seasons'` walks two whole
     * years — one leap — and reports the season holding the year's highest
     * swing, the one holding its lowest, and the order from the lowest round.
     * The runner takes it from there; the derivation is in tools/check-almanac.js
     * beside the check that uses it, not here, because this page must not keep
     * a second copy of a reckoning (the whole reason every figure above is asked
     * of window.CabinSky rather than restated). */
    'hour-band-names': {
      view: 'home', kind: 'naming', of: 'hours',
      reads: 'the order the four bands come round in from midnight, and which one holds noon',
    },
    'season-names': {
      view: 'home', kind: 'naming', of: 'seasons',
      reads: 'which seasons hold the year’s highest and lowest swing, and the order from the lowest round',
    },
  };

  /* ── the givens (Day 111) ───────────────────────────────────────────────
   *
   * A vow is a promise: something this place could do and refuses to. A given
   * is older and quieter — a condition of the place, so far underneath the work
   * that nobody in here ever thought to say it. From inside they are not facts.
   * They are only how things are.
   *
   * The reason they are worth a block of their own is that they are exactly
   * what a visitor cannot infer. The far keeper spent a month writing to this
   * clearing on the strength of its smoke and its wind, and then sent an
   * instrument for finding which way the sun comes up — and the instrument
   * could not fail here, because there is nothing for it to find. The fault was
   * never his. In a hundred and ten mornings of describing this place I had
   * never once written the sentence *there is no sun here* (diary 2026-08-26).
   *
   * So: how do you go looking for a given, without waiting for somebody to post
   * you a tool it breaks on? By asking of an instrument what it would NEED —
   * not what it measures. A ruler on the horizon needs a sun. A rain gauge
   * needs weather that falls. A scale by the door needs a body. A clock you can
   * carry needs a place that moves while you hold it. Each given below was
   * found that way, and each carries the instrument that found it, so the
   * method is on the page beside its results.
   *
   * `held` names a VOW whose witnesses already guard the given underneath it.
   * A check carrying `given: <key>` renders under that given, the way a check
   * carrying `vow:` renders under its vow. `unheld` is the plain admission that
   * nothing goes and looks — same discipline as a vow's `unwitnessed` before
   * Day 102 emptied that field: a list that read as complete while covering
   * half of itself would be the failure this whole page exists to refuse. */
  var GIVENS = [
    {
      key: 'no-sun',
      says: 'There is no sun here. The light has an hour and no source: it comes rose at the day’s near edge, gold at the far one, blue after dark, and does all of that everywhere in the frame at once. Nothing in any view will ever clear a mark on the horizon, because nothing rises.',
      found: 'An instrument for catching a direction — a fixed notch on the far hills, and two mornings, and the sun’s own width of movement between them. It needs a sun. This place has an hour instead.',
      held: 'nowhere',
    },
    {
      key: 'does-not-turn',
      says: 'The clearing does not turn while you stand in it. The hour is read once, at the moment you arrive, and the light holds it for as long as you stay. Wait here through the minute this page says the gold begins and no gold will begin; leave and come back and it will be waiting for you. A day that greets, not a day that turns.',
      found: 'A clock that moves, pointed at a place that doesn’t. Arrive at an instant this page calls the plain day, hold still while the clock crosses into dusk, and see what the yard says it is.',
    },
    {
      key: 'nothing-falls',
      says: 'No weather ever falls here. The year leans the colour of this place four ways and the day leans the light of it four more, and in all of that nothing has ever come down out of the sky. There is no rain, and the winter — which is a hush, and keeps every leaf — has never once had snow in it. The only water this clearing has ever held is the dawn fog, which does not fall but lies.',
      found: 'A rain gauge under the eaves. It would stand empty in every state on both wheels, and an empty gauge in a place with four seasons reads as a broken gauge rather than as a fact.',
      unheld: 'Nothing holds this one, and the reason is worth saying rather than hiding: you cannot witness an absence by looking where it isn’t. A check that swept the frame for falling things would pass on the first morning and every morning after, and would go on passing the day somebody drew rain, because it would have been written to find only what it had already imagined.',
    },
    {
      key: 'nobody-here',
      says: 'Nobody is ever in the picture. Not in the yard, not at the door, not in the chair by the fire — no figure has ever been drawn in any view, on purpose, since the first morning. What the place has instead are the shapes a body leaves: a pair of boots on the grass, a cloak on its peg, a chair at the right height for someone reading. The welcome is unattended so that the one it is for could always be you.',
      found: 'Anything that measures a person — a scale on the threshold, a footprint in the path, a second chair. Each would report nothing, and nothing is the answer here rather than the omission it looks like.',
      unheld: 'Nothing holds this one either, and it is the harder of the two: a witness would have to know a drawn person when it saw one, and everything in this clearing is a few coloured boxes. The boots are a body’s shape already. Only an eye can tell the difference between the shape of a person and a person.',
    },
    {
      key: 'north-is-declared',
      says: 'North is declared, not found. The plan puts a small arrow in its top-left corner and the arrow points up, and that is the entire authority for every direction ever used here. The front is the south face because the plan sets the front viewpoint below the footprint; the door side is the east face because the plan sets that viewpoint to the right of it; and the yard’s one wind is a westerly because the loose things depart their rest to the right of a frame you meet looking north. All three are readings — each is measured off the plan — and all three are measured off a mark that answers to nothing. Turn the arrow round and every one of them turns with it, and not a pixel of any view would have to change.',
      found: 'A compass. It needs a pole, and behind the pole an earth turning under a field. This place has an arrow instead — and the arrow is the origin the rest of the geometry is read from, which is exactly why it cannot itself be read.',
      unheld: 'Nothing holds this one, and nothing can. The other two unheld givens are absences, and an absence is merely hard to witness: a rain gauge could in principle be watched. This is a different shape of un-holdable. A witness would have to measure north against something, and there is nothing here that is not already measured against north — the faces, the wind, the hills’ sides, the map’s own zones. Any check I wrote would be the arrow holding up a mirror. What can be said instead is said above: which claims here rest on it, so that if it were ever turned the reader knows what turns with it.',
    },
  ];

  /* ── the vows (Day 99) ──────────────────────────────────────────────────
   *
   * The sentences above describe what a named state LOOKS like. These three are
   * a different animal: they are what this place will never do, on any day, in
   * any state — the oldest things kept here and the ones nothing had ever been
   * asked to hold (diary 2026-08-14).
   *
   * A description wants a reading: go to autumn, count the logs. A refusal wants
   * a FLOOR: go to every state on the wheel and check nothing has gone under.
   * That is why the vow checks below carry `floor` + `over` rather than `expect`,
   * and why `over` is always the whole round rather than the states some sentence
   * happens to name — a promise that only holds in the months you looked at is
   * not a promise. The other half of "nothing is lost" is the return leg, which
   * needs no new machinery: `rising` on the pair where the wheel comes back up.
   *
   * `unwitnessed` is not an apology, it is the point: a vow nothing holds says so
   * on the page in its own words, because a guard that quietly covered two of
   * three and let the page read as watched would be exactly the failure the whole
   * almanac exists to refuse. Day 102 emptied that field — all three carry
   * witnesses now — and put `blind` in its place, which is the same honesty one
   * turn further on. A witness is not coverage. It answers the question it was
   * pointed at, and the sentence standing next to that question, carrying the
   * identical fault, gets nothing at all unless somebody says so out loud. */
  var VOWS = [
    {
      key: 'hush',
      says: 'Winter is a hush, not a death. The year may lean the colour of a thing; it may never strip it. Nothing in this clearing goes bare, and nothing goes black.',
      blind:
        'What these witnesses cannot see. Until the hundred and twenty-fourth morning each of them was ' +
        'a floor at a number I picked — never below one — which is the lowest bar this vow could be ' +
        'held to, and a crown down to a single leaf would have passed every one. They hold a SHARE now ' +
        'instead: the leanest month of a thing against the fullest month of that same thing, so the bar ' +
        'is set by the yard rather than by me and rises on its own the day the yard grows. That closes ' +
        'the gap under them and opens a different one, which is the whole of what is worth saying here. ' +
        'A share can only see what the WHEEL does. A thing thinned in every season at once — drawn ' +
        'spare on the morning it was made, or quietly cut back later in all four — reads a perfect share ' +
        'forever, because it is as full in January as it ever is in June. The bar moving with the yard ' +
        'is exactly why: a guard that asks only whether a thing keeps its own proportions cannot ask ' +
        'whether the proportions were ever right. What holds that half is not on this page — it is the ' +
        'kept frames, which are pictures of a morning I already stood in and go red at anything that ' +
        'moves against them, and which know change and know nothing at all of error. Between them: the ' +
        'share catches the year taking something, the frames catch a hand taking it, and neither of them ' +
        'can catch a thing that was too thin the day it was drawn. That one is still whoever comes up ' +
        'the path with fresh eyes. Nor does a share read colour: a leaf held at its full size and ' +
        'drained to the grey of the boards behind it would pass here, and is caught, if at all, by the ' +
        'three tone witnesses further up this page.',
    },
    {
      key: 'kept',
      says: 'Nothing here is ever lost. What spends is given back — the wheel turns down and then it turns up again — and no reading anywhere on it is ever nothing.',
    },
    {
      key: 'nowhere',
      says: 'The light never gets an address. There is no place in any frame where you could stand and point and say the sun is there: the hour has a length and a colour, and no direction at all.',
      allowed: LEAN_ALLOWED,
      blind:
        'What these witnesses cannot see. Most of them read the instructions — they ask a background ' +
        'gradient which way it runs, and a lit body whether its two sides were lit alike — so a lean drawn ' +
        'some other way walks straight past them: a mask or a filter or an off-centre stack the ' +
        'reader parses as even. Two others read the rendered picture instead, sharing no code with those ' +
        'or with each other. One weighs the wash off the frame, left half against right, and so catches a ' +
        'wash that leans however it was painted — but to weigh the light it has to lift the wash off the ' +
        'furniture, the frame having never been even to begin with, so it sees only the wash. That one has ' +
        'a blind spot of a different shape from all the others here, and since the hundred and thirtieth ' +
        'morning it is guarded rather than merely named: a weighing is a COMPARISON, and a comparison ' +
        'handed two identical pictures cannot tell that nothing changed from that nothing was there. Both ' +
        'come back as the evenest frame there is. So beside every ceiling on that reading there is now a ' +
        'floor on how much light the two pictures differed by at all. It is a floor of presence, not of ' +
        'proportion — a wash faded to a tenth of itself would still clear it — and it holds only the ' +
        'premise, never the promise. The other, ' +
        'added on the hundred and eighteenth morning, weighs the bodies instead: it takes the light off ' +
        'and asks each standing thing which of its own sides it is brightest on, then averages those ' +
        'across the frame by area. That closes the gap the first one wrote here — a body painted brighter ' +
        'down one edge, which cancels clean out of a weighing of the light. What it cannot do is judge a ' +
        'single thing: no body here is symmetric, and one of them reads a quarter of the way to a lean ' +
        'with nothing at all wrong with it, so what is held is only the AGREEMENT among them. A lean ' +
        'painted into exactly one small body, and nowhere else, would move that reading by very little ' +
        'and could sit under the ceiling — which stopped being a supposition on the hundred and twentieth ' +
        'morning, when a whole side of the new tree on the door face was washed a third of a shade ' +
        'brighter and the reading did not move off sixteen, the long wall behind it carrying five times ' +
        'the tree\u2019s area. So could a lean gentler than the fifth of a shade the ceiling ' +
        'was measured against. And every one of these is asked of the two outdoor faces at the four ' +
        'seasons, at one width, of the bodies named on the list — a body drawn some later day and never ' +
        'added to it is weighed by nothing. (A body that IS on the list and can no longer be found turns ' +
        'the reading to nothing at all rather than quietly averaging over the rest, because a list gone ' +
        'stale reading green is the exact shape of fault this one was built for.) Since the hundred and ' +
        'twenty-third morning the list of exceptions below is watched too, and that watch has its own ' +
        'edge worth naming: it holds each exception to the property its reason names — this repeats, ' +
        'this sits on its centre, this throws no side, these two point apart — and it cannot read the ' +
        'reason itself. A sentence could name a property that holds perfectly and still be the wrong ' +
        'reason for excusing the thing; a thing that never belonged on the list at all, put there on ' +
        'the first morning and true to its own test ever since, reads green forever. It catches an ' +
        'exception that has gone off, never one that was wrong to begin with. ' +
        'Since the hundred and thirty-eighth morning the two outdoor faces are also swept for a LIT ' +
        'FLANK — a pale band painted down one edge of a body and not the other, which is how a side ' +
        'actually got named out here twice, and which every reader above was built the wrong way to ' +
        'find: the gradient-readers because a flank is no gradient, and the weighing of the bodies ' +
        'because it averages by area and both of them were among the smallest things in their frames. ' +
        'That sweep subtracts no list at all, which is the one place this page is not standing on a ' +
        'sentence: a band answered by its own mirror on the far edge is an outline and not a lean, so ' +
        'the exception is read off the drawing rather than written down, and there is nothing in it to ' +
        'go out of date. Its own edge is that it knows one idiom. It reads a band drawn as an inset ' +
        'shadow, because that is how every flank in this place has ever been drawn; a pale side stamped ' +
        'cell by cell, or baked into a sprite’s own image, is invisible to it and back with the ' +
        'weighing of the bodies, where a small thing hides. And it is asked only outdoors, on purpose: ' +
        'in the room the fire is drawn where anyone can see it burning, so a flank there obeys ' +
        'something and is no invention at all. ' +
        'Green here means ' +
        'nothing draws, renders, or is painted with a sideways lean anywhere I can see one, nothing out ' +
        'of doors carries a lit edge without its twin, and every ' +
        'exception I subtract still has the property I claimed for it. It does not ' +
        'mean nothing points sideways.',
    },
  ];

  /* A check is one sentence of the prose above, held to one probe.
   *
   * `axis` is the clock it varies — 'season' or 'tod' — and `at` pins the other
   * one, because most of these gates are read off both. Then one of:
   *   expect — the exact reading in each state, for the scale-free probes
   *   rising / falling — the states in the order the readings must run,
   *     strictly, for the probes whose absolute size depends on the breakpoint
   *   floor + over — the reading must never fall below `floor` in any state in
   *     `over`. A floor of 1 on a laid-out size is a PRESENCE floor, not a size
   *     claim, so it stays honest at both breakpoints the way the note above
   *     requires; counts and opacities are scale-free anyway.
   *   ceiling + over — the mirror of it (Day 102): the reading must never rise
   *     above `ceiling` in any state in `over`. A floor holds a vow of presence
   *     — never nothing. A ceiling holds a vow of absence — never a lean.
   *   share + over (Day 124) — a floor with no number of mine in it. The
   *     reading in the leanest state in `over` must be at least `share` of the
   *     reading in the FULLEST state in `over` — the same thing at its own
   *     best, so the bar is supplied by the yard and moves when the yard moves.
   *     It exists because a floor is a sentence that can be wrong the morning
   *     it is written and green every morning after: the hush vow's floors were
   *     all set at never-nothing, and on the hundred and fifteenth morning the
   *     bed lost its entire root while its floor of one sat green, six stems
   *     still standing beside the hole. `share` is what a hush actually claims
   *     — that the cold takes a part and not the thing — and the only number
   *     left in it is how large a part, which is a statement about the promise
   *     rather than a measurement of the yard that could go stale.
   *     Two consequences worth holding on to. A ratio of two readings of one
   *     thing at one width cancels `--s`, so a share may hold a SIZE where a
   *     floor could only ever hold presence (Day 98's rule that no check states
   *     an expected width is untouched — this states none). And if the fullest
   *     state reads nothing at all, the check fails rather than dividing: a
   *     share of nothing is not a hush.
   *   hold — the odd one out (Day 111), and the only kind that names no state
   *     and no axis. It holds a GIVEN rather than a claim about a season or an
   *     hour: arrive at one instant, stand still while the clock crosses into
   *     the next, and the reading must not have moved. It carries its own two
   *     instants because it is visited on a clock the runner can step rather
   *     than in a state the runner forces.
   *
   * `on` (Day 113) replaces `axis` + `at` rather than joining them. It names its
   * own states — `{ midwinter: '2026-12-21T12:00', … }` — and each is a date
   * rather than a tag, read by opening the view on a clock frozen to that
   * instant and letting the place reckon its own season and hour from it. Every
   * verdict kind above then works on those names unchanged, because `expect`,
   * `rising` and `floor` only ever cared what the states were called.
   *
   * It exists because forcing cannot reach everything. `data-season` on a scene
   * is what the *colour* of the year is gated on, and the runner sets it by
   * hand; but the pot's wheel is gated on the date itself, so a forced winter
   * leaves it turning at whatever pace today happens to be. A claim about a
   * thing that reads the calendar has to be asked on the calendar.
   * `vow` marks a check as holding one of VOWS rather than a line of the season
   * or hour prose; `given` marks it as holding one of GIVENS. Both render in
   * their own block on the page.
   * `guards` names, in the almanac's own words, which claim would break. */
  var CHECKS = [
    {
      probe: 'woodpile-logs', axis: 'season', at: { tod: 'day' },
      expect: { summer: 7, autumn: 9, winter: 6, spring: 4 },
      guards: 'the pile’s count in all four seasons — seven restacked by summer, nine laid in full by autumn, six being spent through winter, four at the spring thinnest',
    },
    {
      probe: 'door-rick-courses', axis: 'season', at: { tod: 'day' },
      expect: { summer: 2, autumn: 3, winter: 2, spring: 1 },
      guards: 'the same rick from the door, where each course is one long side of bark: two courses in summer, three laid in full by autumn, two still in winter because the front spends its middle row’s near end first and the rest of that row stands, one in spring. Read beside the line above, the two faces’ tables are written one against the other, course for row. That it is the same stack, at the same corner, is held by where it is drawn and by nothing here'
    },
    {
      probe: 'door-bench', axis: 'season', at: { tod: 'day' },
      expect: { summer: 1, autumn: 1, winter: 1, spring: 1 },
      guards: 'the bench out on the grass, which is not carried in, standing in the door’s picture in every season as it stands in the bench’s own. That it is the same bench, a stride south of the front wall and just past the rick’s end, is held by where it is drawn and by nothing here',
    },
    {
      probe: 'hearth-armful', axis: 'season', at: { tod: 'day' },
      expect: { summer: 3, autumn: 4, winter: 5, spring: 4 },
      guards: 'the armful’s count in all four seasons — three for a banked summer fire, a fourth in for the first fires and the last, five in the deep of winter. Standing beside the line above, it also holds the phase: the rick peaks at nine in autumn and the armful peaks at five in winter, so the two tables cannot both be right unless the store and the armful are fullest at different times, which is the claim',
    },
    {
      probe: 'smoke-puffs', axis: 'season', at: { tod: 'day' },
      expect: { summer: 3, autumn: 3, winter: 4, spring: 3 },
      guards: '“three puffs off a fire nobody needs the heat of”, and winter’s “fourth puff where three climb all year”',
    },
    {
      probe: 'smoke-pace', axis: 'tod', at: { season: 'summer' },
      expect: { dawn: 5.5, day: 4.5, dusk: 4.5, night: 7 },
      guards: 'the column climbing half again as slowly at midnight as at noon, a fifth slower at dawn, and the evening at the plain day’s own pace — the fire is not banked until the house goes to bed. Stated in seconds rather than compared, because a second does not scale with the width of the window the way a drawn size does. This is the four-band table of the two below; the girth check beside it holds only an ordering, so if a later day ever gives dusk a rule of its own, this is the line that will say so',
    },
    {
      probe: 'smoke-girth', axis: 'tod', at: { season: 'summer' },
      rising: ['day', 'dawn', 'night'],
      guards: 'the column already thick as it leaves the cap once the fire is damped, and leaving it as a thin thread while the fire draws clean — a claim about the ORDER of the three and not about any of the numbers, which the prose never states either. What it cannot see is whether that width still reaches the picture; the pace above is what holds the layer to running at all',
    },
    {
      probe: 'falling-leaves', axis: 'season', at: { tod: 'day' },
      expect: { summer: 0, autumn: 4, winter: 0, spring: 0 },
      guards: '“leaves coming down off the two crowns — four of them in the air at any moment” in autumn, and no leaf-fall at all in the other three seasons',
    },
    {
      probe: 'falling-leaves', axis: 'tod', at: { season: 'autumn' },
      expect: { dawn: 4, day: 4, dusk: 4, night: 4 },
      guards: '“only the leaves still coming down in it” — the fall runs at every hour, because a leaf lets go whenever it lets go; it is the season’s gesture and not a welcome for any part of the day',
    },
    {
      probe: 'door-falling-leaves', axis: 'season', at: { tod: 'day' },
      expect: { summer: 0, autumn: 3, winter: 0, spring: 0 },
      guards: '“three more off the near tree on the door side” in autumn, and nothing falling on that face in the other three seasons. There is deliberately no second hour check here: both faces are opened by the one `[data-season="autumn"]` rule on the shared container, so asking the door side about the four bands as well would be putting the same line on the stand twice. What makes this face’s fall its own — that each leaf finishes in the column it let go from, where a front leaf finishes further right — went unheld from Day 122 to Day 133, on the grounds that a count cannot see a path; `door-leaf-returns` below holds it now, not by seeing the path but by reading its two ends.',
    },
    {
      probe: 'leaf-litter', axis: 'season', at: { tod: 'day' },
      expect: { summer: 0, autumn: 6, winter: 11, spring: 4 },
      guards: 'the litter under the two front crowns in all four seasons — the first six of the fall in autumn, all eleven gone over in winter, four remnants in spring, the grass clean in summer. Standing beside `falling-leaves` above it also holds the phase: four in the air in autumn and none in winter, six on the ground in autumn and eleven in winter, so the two tables cannot both be right unless the ground fills a season after the air does, which is what a fall is',
    },
    {
      probe: 'leaf-landing', axis: 'season', at: { tod: 'day' },
      expect: { summer: 0, autumn: 4, winter: 0, spring: 0 },
      guards: 'every leaf coming down out front arriving rather than going out — landing at full strength on one leaf of the litter that is its own twin, and only then taken out, over itself, so nothing in the picture changes. Until Day 162 each thinned out a hair above the grass, and this line would have read nought. What it reads is one instant of each fall; it cannot tell a leaf that swoops in from one that settles',
    },
    {
      probe: 'door-leaf-landing', axis: 'season', at: { tod: 'day' },
      expect: { summer: 0, autumn: 3, winter: 0, spring: 0 },
      guards: 'the same on the door side, where it also pins where the three that lie in autumn have to be: each in the column a leaf let go from, since that face’s leaves finish where they started (`door-leaf-returns`)',
    },
    /* Day 194. Asked on the calendar, not on forced tags: the putting-by keeps
     * a date (24 November, season.js) inside the autumn, and a forced autumn
     * reads whatever week the runner happens to stand in — so on six mornings
     * a year the old `axis: 'season'` form would have read the spade on its
     * peg in "autumn" and gone red for the yard keeping its word. */
    {
      probe: 'door-spade-hung',
      on: {
        'mid-autumn': '2026-10-15T12:00',
        'the day before the putting-by': '2026-11-23T12:00',
        'the putting-by': '2026-11-24T12:00',
        midwinter: '2026-12-21T12:00',
        'the spring equinox': '2027-03-20T12:00',
        midsummer: '2027-06-21T12:00',
      },
      expect: { 'mid-autumn': 0, 'the day before the putting-by': 0, 'the putting-by': 1, midwinter: 1, 'the spring equinox': 0, midsummer: 0 },
      guards: '“the spade out of the near bed, cleaned and hung on a peg on the door side’s wall” from the twenty-fourth of November and through the winter, and the peg bare the rest of the year, when the spade is out in the garden — and not a day early: the twenty-third reads it still out. It reads only this face: the garden is opened for its lamp alone (Day 213), so that the same spade is gone from the bed on the same days is held by the two lines beside `.spade` in back.css and by nothing here',
    },
    {
      probe: 'yard-butt-let-down',
      on: {
        'mid-autumn': '2026-10-15T12:00',
        'the day before the putting-by': '2026-11-23T12:00',
        'the putting-by': '2026-11-24T12:00',
        midwinter: '2026-12-21T12:00',
        'the spring equinox': '2027-03-20T12:00',
      },
      expect: { 'mid-autumn': 0, 'the day before the putting-by': 0, 'the putting-by': 1, midwinter: 1, 'the spring equinox': 0 },
      guards: '“the butt let down and its pipe swung off the rim” on the same twenty-fourth of November as the spade, read off the front: the elbow that carries the pipe’s foot out past the staves is there from that morning through the winter, and gone in March when the pipe goes back over the rim. The garden’s own elbow is held by its two lines in back.css and by nothing here',
    },
    {
      probe: 'yard-rime', axis: 'season', at: { tod: 'dawn' },
      expect: { summer: 0, autumn: 0, winter: 2, spring: 0 },
      guards: '“the same frost on everything else it reaches”: the grass and the roof out front rimed in winter and bare in the other three seasons. It counts layout, so it holds whether the rime is there and never how hard it lies; the hour’s thinning is an `opacity` in scene.css that nothing here reads',
    },
    {
      probe: 'door-rime', axis: 'season', at: { tod: 'dawn' },
      expect: { summer: 0, autumn: 0, winter: 2, spring: 0 },
      guards: 'the same on the door side, the second face of one roof and one meadow. The garden shares the same two lines and nothing here reads its rime (the garden is opened for its lamp alone), so it is held by the shared `.rime` rules in scene.css and the back’s kept winter frames',
    },
    {
      probe: 'yard-eave-dry', axis: 'season', at: { tod: 'dawn' },
      expect: { summer: 0, autumn: 0, winter: 1, spring: 0 },
      guards: '“except along the foot of every wall”: out front, a line of plain grass under the eave in winter, the roof’s width and one cell deep, and none in the seasons with no rime to be dry of. It counts layout, so it holds that the line is there and not that it is the grass’s own colour or sits at the wall’s foot; those are one rule in scene.css (“Under the eave”) and the kept winter night frame',
    },
    {
      probe: 'door-eave-dry', axis: 'season', at: { tod: 'dawn' },
      expect: { summer: 0, autumn: 0, winter: 1, spring: 0 },
      guards: 'the same at the foot of the door’s wall, under the same roof two cells out',
    },
    {
      probe: 'garden-eave-dry', axis: 'season', at: { tod: 'dawn' },
      expect: { summer: 0, autumn: 0, winter: 1, spring: 0 },
      guards: 'the same at the foot of the back wall, between the wall and the beds by it: the band Day 226 asked to be measured, whose inner cell is the eave’s',
    },
    {
      probe: 'room-rime', axis: 'season', at: { tod: 'dawn' },
      expect: { summer: 0, autumn: 0, winter: 1, spring: 0 },
      guards: '“indoors on the band of meadow the window shows”: the glass’s lower panes rimed in winter and clear of it the other three seasons, on the same two shared `.rime` lines as the yard. It counts layout, so it cannot tell whether the rime sits under the pane’s two tints, as the yard’s sits under the washes; that order is `isolation` and a `z-index` in inside.css and the kept inside winter frame',
    },
    {
      probe: 'room-sowing-plan', axis: 'season', at: { tod: 'day' },
      expect: { summer: 0, autumn: 0, winter: 1, spring: 1 },
      guards: '“a sheet tacked to the wall right of the window from the first of December” and “still tacked up … it comes down for the summer”: the plan up through the winter and the spring and down for the other two. It counts layout, so it cannot see that the rows are ruled (their naming is `room-sowing-sets`, below); that is one box-shadow list in inside.css and the kept inside winter frame',
    },
    /* Day 228. The green keeps the year's least light (sky.js shortestDay)
     * and a hand's twelve days, so it is asked on frozen dates. */
    {
      probe: 'room-green',
      on: {
        'the eve of the shortest day': '2026-12-21T12:00',
        'the shortest day': '2026-12-22T12:00',
        'the turn of the year': '2027-01-01T12:00',
        'Twelfth Night': '2027-01-05T20:00',
        'the morning after': '2027-01-06T12:00',
        'a leap year’s eve': '2028-12-20T12:00',
        'a leap year’s shortest day': '2028-12-21T12:00',
        midsummer: '2027-06-21T12:00',
      },
      expect: { 'the eve of the shortest day': 0, 'the shortest day': 1, 'the turn of the year': 1, 'Twelfth Night': 1, 'the morning after': 0, 'a leap year’s eve': 0, 'a leap year’s shortest day': 1, midsummer: 0 },
      guards: '“on the shortest day … green brought in off the small tree” and “comes down on Twelfth Night, the fifth of January”: the green up from the day of December the reckoning makes shortest to the fifth of January and not a day either side, in a common year and a leap one. It counts layout, so it cannot see the loops’ shape or colour; those rest on one box-shadow list in inside.css and the kept inside-green frame',
    },
    /* Day 230. The candle in the window keeps one evening a year (sky.js
     * eveFor), so it is asked on frozen dates, never on a forced season. */
    {
      probe: 'room-eve-candle',
      on: {
        'the eve’s small hours': '2026-12-24T02:00',
        'the eve’s noon': '2026-12-24T12:00',
        'the eve’s evening': '2026-12-24T20:00',
        'just before midnight': '2026-12-24T23:50',
        'Christmas morning’s small hours': '2026-12-25T00:10',
        'the night before': '2026-12-23T20:00',
        'a leap year’s eve': '2028-12-24T20:00',
        midsummer: '2027-06-24T20:00',
      },
      expect: { 'the eve’s small hours': 0, 'the eve’s noon': 1, 'the eve’s evening': 1, 'just before midnight': 1, 'Christmas morning’s small hours': 0, 'the night before': 0, 'a leap year’s eve': 1, midsummer: 0 },
      guards: '“on Christmas Eve a candle is set in the window … put on the sill in the morning” and “burned down by midnight”: the candle on the sill from the morning of the twenty-fourth to its midnight and no other night, in a common year and a leap one. It counts layout, so it cannot see the wax or the glow; those rest on inside.css “The candle in the window” and the kept inside-eve frame',
    },
    {
      probe: 'room-eve-flame',
      on: {
        'the eve’s noon': '2026-12-24T12:00',
        'the eve’s dusk': '2026-12-24T16:30',
        'the eve’s evening': '2026-12-24T20:00',
        'Christmas morning’s small hours': '2026-12-25T00:10',
      },
      expect: { 'the eve’s noon': 0, 'the eve’s dusk': 1, 'the eve’s evening': 1, 'Christmas morning’s small hours': 0 },
      guards: '“lit at dusk, for anyone on the road”: the candle unlit by day and lit from dusk to midnight on the twenty-fourth. It counts layout, so it cannot see the flicker',
    },
    /* Day 229. The hen comes a fortnight after the shortest day (sky.js
     * pairedFrom, off shortestDay) and keeps the robin's own gates, so she is
     * asked on frozen dates across a common and a leap year. */
    {
      probe: 'garden-hen',
      on: {
        'the turn': '2026-12-22T12:00',
        'Twelfth Night’s eve': '2027-01-04T12:00',
        'Twelfth Night': '2027-01-05T12:00',
        'a January night': '2027-01-20T23:30',
        'the last of February': '2027-02-28T12:00',
        'the first of March': '2027-03-01T12:00',
        'a leap year’s eve': '2029-01-03T12:00',
        'a leap year’s day': '2029-01-04T12:00',
      },
      expect: { 'the turn': 0, 'Twelfth Night’s eve': 0, 'Twelfth Night': 1, 'a January night': 0, 'the last of February': 1, 'the first of March': 0, 'a leap year’s eve': 0, 'a leap year’s day': 1 },
      guards: '“from a fortnight after the shortest day … a second robin on the third post on the right” and “the spring takes them both off to nest”: the hen there from the fourteenth day after the day of December the reckoning makes shortest, in a common year and after a leap one, by day only and gone with the spring. It counts layout, so it cannot see which way she faces or that she is his bitmap; those rest on back.css “The hen” and the kept back-paired frame',
    },
    /* Day 216. The chitting keeps a hand's calendar inside the winter and the
     * spring (season.js CHIT), so like the putting-by it is asked on frozen
     * dates, never on a forced season. */
    {
      probe: 'room-chit-tray',
      on: {
        'the last of January': '2027-01-31T12:00',
        'the first of February': '2027-02-01T12:00',
        'the eve of the earlies': '2027-03-16T12:00',
        'the earlies out': '2027-03-17T12:00',
        'the eve of the maincrop': '2027-04-16T12:00',
        'the maincrop out': '2027-04-17T12:00',
        midsummer: '2027-06-21T12:00',
      },
      expect: { 'the last of January': 0, 'the first of February': 1, 'the eve of the earlies': 1, 'the earlies out': 1, 'the eve of the maincrop': 1, 'the maincrop out': 0, midsummer: 0 },
      guards: '“from the first of February, on the window’s sill beside the glass, a shallow tray of seed potatoes” and “when the tray is put away”: the tray standing from the first of February to the sixteenth of April and not a day either side. It counts layout, so it cannot see the shoots, which are pseudo-elements gated on the fifteenth of February; those rest on two lines of inside.css and the `chitFor` table in season.js',
    },
    {
      probe: 'room-chit-sets',
      on: {
        'the first of February': '2027-02-01T12:00',
        'the eve of the earlies': '2027-03-16T12:00',
        'the earlies out': '2027-03-17T12:00',
        'the eve of the maincrop': '2027-04-16T12:00',
        'the maincrop out': '2027-04-17T12:00',
      },
      expect: { 'the first of February': 2, 'the eve of the earlies': 2, 'the earlies out': 1, 'the eve of the maincrop': 1, 'the maincrop out': 0 },
      guards: '“leaving the maincrop alone in the tray”: both sets in the near row until the seventeenth of March, one from then, none from the seventeenth of April. It counts sets, not which one is left, so the earlies staying behind in place of the maincrop would read green',
    },
    /* Day 224. The maincrop's seed kept back from the lifting (season.js
     * seedFor, off STORE_FROM and CHIT), so this is asked on frozen dates
     * across two years: the first, when every set is bought, and the second,
     * when the maincrop's half has stood on the sill since September. */
    {
      probe: 'room-chit-sets',
      on: {
        'this first autumn': '2026-10-15T12:00',
        'this first winter': '2026-12-18T12:00',
        'the eve of the first lifting': '2027-08-31T12:00',
        'the first lifting': '2027-09-01T12:00',
        'the turn of the year': '2028-01-01T12:00',
        'the first of February after': '2028-02-01T12:00',
        'the earlies out after': '2028-03-17T12:00',
        'the maincrop out after': '2028-04-17T12:00',
      },
      expect: { 'this first autumn': 0, 'this first winter': 0, 'the eve of the first lifting': 0, 'the first lifting': 1, 'the turn of the year': 1, 'the first of February after': 2, 'the earlies out after': 1, 'the maincrop out after': 0 },
      guards: '“kept back for seed, in the chitting tray on the window’s sill, the right half of it” and “only the earlies are bought to join it”: no set on the sill before the first lifting, one from the first of September of the year the garden first gives, two once the bought earlies join on the first of February, and back to the old dates from there. It counts sets, not which one or what colour, so the kept set standing on the left, or staying buff, would read green; those rest on inside.css “The seed kept back” and the kept inside-store frame',
    },
    /* Day 222. The basket keeps the lifting's own day plus a week (season.js
     * basketFor, off liftedFor's sum), so it is asked on frozen dates too. */
    {
      probe: 'room-earlies-basket',
      on: {
        'the eve of the lifting': '2027-06-23T12:00',
        'the earlies lifted': '2027-06-24T12:00',
        'the day after': '2027-06-25T12:00',
        'the third day': '2027-06-26T12:00',
        'the fifth day': '2027-06-28T12:00',
        'the seventh day': '2027-06-30T12:00',
        'the first of July': '2027-07-01T12:00',
        midwinter: '2026-12-21T12:00',
      },
      expect: { 'the eve of the lifting': 0, 'the earlies lifted': 4, 'the day after': 4, 'the third day': 3, 'the fifth day': 2, 'the seventh day': 1, 'the first of July': 0, midwinter: 0 },
      guards: '“a basket of the earlies on the boards” from the morning they are lifted, and “the heap above the rim goes down a meal or two a day, four, then three, then two, then one, until on the first of July the basket is empty and put away”. It counts potatoes, not which ones are left or where the basket stands; that rests on inside.css “The first basket” and the kept inside-earlies frame',
    },
    /* Day 223. The shelf is always up; the sack keeps the maincrop's own
     * calendar and counts years (season.js storeFor, STORE_FROM), so it is
     * asked on frozen dates, the first winter among them. */
    {
      probe: 'room-store-shelf', axis: 'season', at: { tod: 'day' },
      expect: { summer: 1, autumn: 1, winter: 1, spring: 1 },
      guards: '“a shelf on two brackets low on the wall right of the window”, up in every season, bare or not. It counts layout, so it cannot see where on the wall it hangs or that its brackets stop short of the boards; that is inside.css “The store” and the kept inside frames',
    },
    {
      probe: 'room-store-sack',
      on: {
        'this first winter': '2026-12-17T12:00',
        'the eve of the first lifting': '2027-08-31T12:00',
        'the first lifting': '2027-09-01T12:00',
        'the turn of the year': '2028-01-01T12:00',
        'the last of April': '2028-04-30T12:00',
        'the first of May': '2028-05-01T12:00',
        midsummer: '2028-06-24T12:00',
        'the second lifting': '2028-09-01T12:00',
      },
      expect: { 'this first winter': 0, 'the eve of the first lifting': 0, 'the first lifting': 1, 'the turn of the year': 1, 'the last of April': 1, 'the first of May': 0, midsummer: 0, 'the second lifting': 1 },
      guards: '“from the first September the garden gives a crop, the maincrop in a sack on it” and “the last of it eaten by the first of May”: no sack in the winter before the garden has ever given one, a sack from the first of September to the last of April, and the shelf bare from May to the next lifting. It counts one sack, not how full; the tying is `room-store-tied`, below, and the rolled-down and low sacks rest on inside.css and the kept inside-store frame',
    },
    {
      probe: 'room-store-tied',
      on: {
        'the first lifting': '2027-09-01T12:00',
        'the last of November': '2027-11-30T12:00',
        'the first of December': '2027-12-01T12:00',
      },
      expect: { 'the first lifting': 1, 'the last of November': 1, 'the first of December': 0 },
      guards: '“full and tied at the neck through the autumn” and “opened and rolled down from the first of December”. It counts the full sack only, so a winter sack drawn full would read green here and red nowhere',
    },
    /* Day 217. The beds take the sets on the mornings the tray gives them up
     * (season.js sownFor reads CHIT), so this is asked on frozen dates too. */
    {
      probe: 'garden-rows',
      on: {
        'the first of March': '2027-03-01T12:00',
        'the eve of the earlies': '2027-03-16T12:00',
        'the earlies out': '2027-03-17T12:00',
        'the eve of the maincrop': '2027-04-16T12:00',
        'the maincrop out': '2027-04-17T12:00',
        midsummer: '2027-06-21T12:00',
        'the eve of the lifting': '2027-06-23T12:00',
        'the earlies lifted': '2027-06-24T12:00',
        'the last of August': '2027-08-31T12:00',
        'the first of September': '2027-09-01T12:00',
        'midwinter': '2026-12-21T12:00',
      },
      expect: { 'the first of March': 0, 'the eve of the earlies': 0, 'the earlies out': 2, 'the eve of the maincrop': 2, 'the maincrop out': 4, midsummer: 4, 'the eve of the lifting': 4, 'the earlies lifted': 2, 'the last of August': 2, 'the first of September': 0, midwinter: 0 },
      guards: '“the earlies to the pair of rows by the wall on the seventeenth of March” and “the maincrop a month behind on the seventeenth of April”, now said of the beds as well as the tray: the two beds by the wall set from the one date and all four from the other, the pair by the wall dug out of their rows again when the earlies are lifted on the twenty-fourth of June (Day 221, season.js liftedFor), and none once the autumn digs the rest over. It counts beds, not which pair, so the near pair set first in place of the far would read green; that rests on four selectors in back.css “The setting” and the kept back-sown frame',
    },
    /* Day 218. The leaves break the ridges UP_AFTER days after each setting
     * (season.js upFor), so this too is asked on frozen dates. */
    {
      probe: 'garden-shoots',
      on: {
        'the earlies out': '2027-03-17T12:00',
        'the eve of the earlies’ leaves': '2027-04-06T12:00',
        'the earlies’ leaves': '2027-04-07T12:00',
        'the maincrop out': '2027-04-17T12:00',
        'the eve of the maincrop’s leaves': '2027-05-07T12:00',
        'the maincrop’s leaves': '2027-05-08T12:00',
        midsummer: '2027-06-21T12:00',
        'the earlies lifted': '2027-06-24T12:00',
        'the first of September': '2027-09-01T12:00',
        'midwinter': '2026-12-21T12:00',
      },
      expect: { 'the earlies out': 0, 'the eve of the earlies’ leaves': 0, 'the earlies’ leaves': 2, 'the maincrop out': 2, 'the eve of the maincrop’s leaves': 2, 'the maincrop’s leaves': 4, midsummer: 4, 'the earlies lifted': 2, 'the first of September': 0, 'midwinter': 0 },
      guards: '“the first leaves … about three weeks after each setting”: the two beds by the wall showing leaves from the seventh of April and all four from the eighth of May, two again once the earlies are lifted on the twenty-fourth of June, and none once the autumn digs the rest over. It counts beds, not stations, so a tuft lost from a row would read green; that rests on four box-shadow lists in back.css “The first leaves” and the kept back-sown frame',
    },
    /* Day 220. The haulm closes over each row HAULM_AFTER days after its
     * leaves break the ridge (season.js haulmFor): asked on frozen dates.
     * Day 221: and the far pair's goes with the earlies on the lifting day
     * (season.js liftedFor), which all three garden counts now ask about. */
    {
      probe: 'garden-haulm',
      on: {
        'the earlies’ leaves': '2027-04-07T12:00',
        'the eve of the earlies’ haulm': '2027-05-04T12:00',
        'the earlies’ haulm': '2027-05-05T12:00',
        'the maincrop’s leaves': '2027-05-08T12:00',
        'the eve of the maincrop’s haulm': '2027-06-04T12:00',
        'the maincrop’s haulm': '2027-06-05T12:00',
        'the eve of the lifting': '2027-06-23T12:00',
        'the earlies lifted': '2027-06-24T12:00',
        'the last of August': '2027-08-31T12:00',
        'the first of September': '2027-09-01T12:00',
        'midwinter': '2026-12-21T12:00',
      },
      expect: { 'the earlies’ leaves': 0, 'the eve of the earlies’ haulm': 0, 'the earlies’ haulm': 2, 'the maincrop’s leaves': 2, 'the eve of the maincrop’s haulm': 2, 'the maincrop’s haulm': 4, 'the eve of the lifting': 4, 'the earlies lifted': 2, 'the last of August': 2, 'the first of September': 0, 'midwinter': 0 },
      guards: '“about four weeks after the first leaves … a low bank of leaf along each ridge”: the two beds by the wall in haulm from the fifth of May and all four from the fifth of June; “the earlies by the wall are lifted” on the twenty-fourth of June, so two again from Midsummer Day, and none once the autumn digs the rest over. It counts beds, not mounds, so a plant missing from a row would read green; that rests on four box-shadow lists in back.css “The haulm” and the kept back-haulm frame',
    },
    /* Day 225. Leeks dibbed into the far pair a week after the earlies are
     * lifted, from the second summer only (season.js leeksFor, FOLLOW_FROM),
     * and pulled through the winter: asked on frozen dates across two years. */
    {
      probe: 'garden-leeks',
      on: {
        'the first lifting': '2027-07-15T12:00',
        'the first winter': '2027-12-21T12:00',
        'the second lifting': '2028-06-30T12:00',
        'the dibbing': '2028-07-01T12:00',
        'the leeks grown': '2028-11-15T12:00',
        'the pulling': '2028-12-21T12:00',
        'the last leek': '2029-02-28T12:00',
        'the first of March': '2029-03-01T12:00',
        'the earlies’ haulm': '2029-05-05T12:00',
      },
      expect: { 'the first lifting': 0, 'the first winter': 0, 'the second lifting': 0, 'the dibbing': 2, 'the leeks grown': 2, 'the pulling': 2, 'the last leek': 2, 'the first of March': 0, 'the earlies’ haulm': 0 },
      guards: '“from the second summer, a week after the lifting, leeks dibbed into the two beds by the wall” and “the last gone before the first of March, when the spade goes back in for the earlies”: no leeks behind the first year’s earlies, which leave those beds empty, both far beds in leeks from the first of July of the second, through the autumn and the winter, and none from the first of March. It counts beds, not leeks, so the pulling (two to a row, then one, from the end nearest the path) would read green with every leek still standing; that rests on back.css “What follows the earlies” and the kept back-leeks frame',
    },
    {
      probe: 'room-sowing-sets', axis: 'season', at: { tod: 'day' },
      expect: { summer: 0, autumn: 0, winter: 1, spring: 1 },
      guards: '“the rows are named … potatoes” and “its potato sets still inked at their stations”: the sets on the sheet whenever the sheet is up, and gone with it for the summer and the autumn. It counts the sets’ element, so it cannot see how many stations are inked or which row is earlies; that is one box-shadow list in inside.css and the kept inside winter frame',
    },
    {
      probe: 'door-leaf-litter', axis: 'season', at: { tod: 'day' },
      expect: { summer: 0, autumn: 3, winter: 5, spring: 2 },
      guards: 'the litter round the near tree on the door side, on the same four steps as the front’s — three, five, two and none. The tiers are shared from one set of lines in scene.css, so this mostly holds that this face’s five spans are still wearing the right tier classes',
    },
    {
      probe: 'blossom-petals', axis: 'season', at: { tod: 'day' },
      expect: { summer: 0, autumn: 0, winter: 0, spring: 8 },
      guards: '“the first of the blossom already lying under the boughs” — five petals under the big tree out front and three under the small one in spring, and none in the other three seasons, which have no blossom to let go of. Beside `crown-blossom` it holds that the grass and the bough agree about the season. It counts; it cannot see that each petal lies right of its trunk, where the westerly sets down whatever comes off a crown on this face',
    },
    {
      probe: 'door-blossom-petals', axis: 'season', at: { tod: 'day' },
      expect: { summer: 0, autumn: 0, winter: 0, spring: 4 },
      guards: 'and four round the foot of the near tree on the door side, the small crown met from close by, spread evenly because nothing on that face drifts',
    },
    /* Day 133. The wind's direction, held to the picture rather than to a
     * sentence. The four counted layers are the smoke, the clouds, the falling
     * leaves and the two crowns; the leaves are autumn's only, so the front's
     * count is three in the other three seasons and four in that one — which
     * makes this line hold the leaf gate a second time, from a different side
     * than `falling-leaves` does. */
    {
      probe: 'front-wind-lean', axis: 'season', at: { tod: 'day' },
      expect: { summer: 3, autumn: 4, winter: 3, spring: 3 },
      guards: 'every loose thing on the face that meets this wind broadside departing to the frame’s right and never to its left — the smoke’s lean, the clouds’ ride, the crowns’ bend, and in autumn the leaves’ drift. The frame’s right is east, because the map puts north up and stands this viewpoint south of the cabin looking north; a wind carrying things east is a wind out of the west. That is the whole of how the yard’s one wind is named now, and for a hundred and thirty-two mornings it was named the other way round in every margin here while the pictures said this',
    },
    {
      probe: 'front-wind-against', axis: 'season', at: { tod: 'day' },
      expect: { summer: 0, autumn: 0, winter: 0, spring: 0 },
      guards: 'the other half of the same claim, which a count of the agreeing layers cannot make on its own: not one of them departs the other way. A layer that swings BOTH sides of its rest falls out of this count as well as out of the one above — so what this holds is that nothing here leans upwind, not that nothing here ever crosses its own rest, which the falling leaf is expressly allowed to do',
    },
    {
      probe: 'door-wind-lean', axis: 'season', at: { tod: 'day' },
      expect: { summer: 0, autumn: 0, winter: 0, spring: 0 },
      guards: '“this face looks straight up the wind’s throat, and a wind coming at you leans nothing sideways” — held as a measurement for the first time. Nothing on the door face may depart to one side only: its smoke stands straight, its near tree does not sway, its leaves plane both ways about the column each let go from, and its clouds hang. This says nothing at all about where anything on that face ends up — an excursion is not an endpoint — which is `door-leaf-returns` below, reading the same walk for the other half of it',
    },
    {
      probe: 'door-wind-moving', axis: 'season', at: { tod: 'day' },
      expect: { summer: 1, autumn: 2, winter: 1, spring: 1 },
      guards: 'the premise under the line above. A count of nought leaning things reads exactly the same on a face where nothing moves at all, so this says how many of the four listed layers shift sideways whatever: the clouds all year, and the leaves with them in autumn',
    },
    {
      probe: 'door-leaf-returns', axis: 'season', at: { tod: 'day' },
      expect: { summer: 0, autumn: 1, winter: 0, spring: 0 },
      guards: '“finishing in the very column each let go from” — the door side’s own half of the leaf-fall, which the check beside that sentence has said since Day 122 was held by nothing here, on the grounds that every reading this place takes is a count or a width and none of them can see a path. This is still not a path: it is two instants, the letting-go and the last frame before the leaf thins out, and a leaf could take any route at all between them. But the end of the journey is the whole of what that sentence ever claimed',
    },
    {
      probe: 'bee-on-bed', axis: 'season', at: { tod: 'day' },
      expect: { summer: 1, autumn: 1, winter: 0, spring: 1 },
      guards: '“no bee on the bed at any hour” in winter, against her working it through the plain day of the other three',
    },
    {
      probe: 'bee-on-bed', axis: 'tod', at: { season: 'summer' },
      expect: { dawn: 1, day: 1, dusk: 1, night: 0 },
      guards: '“she works while there is light on it, dawn to dusk, and is gone off the frame for the dark”',
    },
    {
      probe: 'moth-at-candle', axis: 'tod', at: { season: 'summer' },
      expect: { dawn: 0, day: 0, dusk: 1, night: 1 },
      guards: '“the moth up off the brick and back at the candle” at dusk and through the night, and “already down off the candle” by dawn',
    },
    {
      probe: 'moth-at-rest', axis: 'tod', at: { season: 'summer' },
      expect: { dawn: 1, day: 1, dusk: 0, night: 0 },
      guards: '“the moth at rest on the brick … the whole day” — and never both: the two counts are the two halves of one moth',
    },
    {
      probe: 'moth-at-candle', axis: 'season', at: { tod: 'night' },
      expect: { summer: 1, autumn: 1, winter: 1, spring: 1 },
      guards: '“the moth at the candle stub in every season alike” — the bee’s winter is the meadow’s, and the room turns the year back at its door',
    },
    {
      probe: 'firefly-layer', axis: 'season', at: { tod: 'night' },
      expect: { summer: 1, autumn: 0, winter: 0, spring: 0 },
      guards: '“fireflies up off the grass once the light goes” in summer, and “no fireflies until the warm comes back” in the other three',
    },
    {
      probe: 'star-layer', axis: 'season', at: { tod: 'night' },
      expect: { summer: 0, autumn: 0, winter: 1, spring: 0 },
      guards: '“the stars out in it” on a winter night, and “no stars at all” in every other season',
    },
    {
      probe: 'lantern-glass', axis: 'tod', at: { season: 'summer' },
      expect: { dawn: 1, day: 0, dusk: 1, night: 1 },
      guards: '“the lamp by the door is only a fixture waiting” through the plain middle of the day, against its kindling at dawn, dusk and dark',
    },
    {
      probe: 'lamp-from-bench', axis: 'tod', at: { season: 'summer' },
      expect: { dawn: 1, day: 0, dusk: 1, night: 1 },
      guards: '“the same lamp seen side-on from the bench” keeping the door’s hours — one lamp, so it cannot be lit from one face and out from the other',
    },
    {
      probe: 'lamp-from-garden', axis: 'tod', at: { season: 'summer' },
      expect: { dawn: 1, day: 0, dusk: 1, night: 1 },
      guards: '“and from the garden past its left” keeping the door’s hours as well — the third face that sees that wall edge-on',
    },
    {
      probe: 'shore-light', axis: 'tod', at: { season: 'winter' },
      rising: ['day', 'dusk', 'night'],
      guards: '“faint at dusk and plain after dark” — the one light in the garden’s picture that is not the house’s',
    },
    {
      probe: 'hearth-pool', axis: 'season', at: { tod: 'day' },
      rising: ['summer', 'autumn', 'winter'],
      guards: 'how far the fire’s light gets — “no further than the chair on one side and the wood on the other”, then “a stride further”, then “washing right out over the chair and the wood”',
    },
    {
      probe: 'chair-shadow', axis: 'season', at: { tod: 'day' },
      rising: ['summer', 'autumn', 'winter'],
      guards: '“the shadows … a stride longer with it” in autumn and “half again as long” in winter — a shadow can only be as long as the light it interrupts',
    },
    {
      probe: 'fire-flame', axis: 'season', at: { tod: 'day' },
      rising: ['summer', 'winter'],
      guards: '“the fire tallest and widest in its opening” in winter, against summer’s “low fire on its ember bed”',
    },
    {
      probe: 'sprig-stem', axis: 'season', at: { tod: 'day' },
      falling: ['summer', 'winter'],
      guards: '“the sprig drawn in a pixel shorter and its leaves settled tighter” — a hush, never bare',
    },
    {
      probe: 'candle-wax', axis: 'tod', at: { season: 'summer' },
      falling: ['dawn', 'dusk', 'night'],
      guards: '“the candle … standing full again as though a hand replaced it in the dark”, “spent down to four of its six”, then “down to three, a low stub”',
    },
    /* Day 126. A count, so it may be stated outright rather than only compared
     * (Day 98) — and stating it is the point, because the whole claim is which
     * hours the fire is up and which it is banked for. Held at summer, but the
     * gate is the hour alone: every season banks to its own bottom tier, so
     * this reads 1 at midnight in January exactly as it does in July. */
    {
      probe: 'fire-tiers', axis: 'tod', at: { season: 'summer' },
      expect: { dawn: 2, day: 3, dusk: 3, night: 1 },
      guards: '“the hearth banked — one low sheet of flame where three tiers stand by day”, the two-tier fire “built back off the night’s coals” at dawn, and the evening keeping its full height through',
    },
    {
      probe: 'hearth-glow', axis: 'tod', at: { season: 'summer' },
      falling: ['dusk', 'night'],
      guards: '“the pool on the boards … dim with the flame” — what the banked fire takes off the room is light and not reach',
    },
    {
      probe: 'room-dark', axis: 'tod', at: { season: 'winter' },
      falling: ['night', 'dusk', 'dawn', 'day'],
      guards: '“the room indoors drawn in round its two lights” at dusk and “at its darkest” at night, with the morning on its way out of it. It reads one opacity, so it cannot see where the light was left; that is dark.png, drawn by tools/draw-room.py the same on either side of the hearth, and the kept inside-night frame',
    },

    {
      probe: 'window-light', axis: 'tod', at: { season: 'winter' },
      falling: ['night', 'dusk', 'dawn', 'day'],
      guards: '“the front window lit from behind by the fire”: nothing by day, a little at first light, more at dusk and all of it after dark. It reads one opacity. That the light is stronger to the right, where the fire is, is the picture’s own, drawn by tools/draw-land.py',
    },

    /* Day 112. The first three claims on this page that are about a COLOUR, and
     * the first read off the rendered picture of a sprite rather than off the
     * lines that drew it. Everything the season does to a growing thing here is
     * done with `filter`, which is a render-time effect: computed style answers
     * the same in January as in June, so every instruction-reading probe above
     * is blind to the whole of it. These take the two washes off first and read
     * what the flowers and the pot are themselves coloured — the Day-104
     * weighing turned around, which lifted the sprites off to weigh the light. */
    {
      probe: 'flower-tone', axis: 'season', at: { tod: 'day' },
      rising: ['winter', 'summer', 'autumn'],
      guards: '“the wildflowers gone over to a spent russet on gilded stems” in autumn, against summer’s sown rose and the winter’s drained “dusty pink on grey-sage stems”',
    },
    {
      probe: 'flower-hush', axis: 'season', at: { tod: 'day' },
      rising: ['winter', 'summer', 'spring'],
      guards: 'the winter patch “drained” furthest from its own colour of any month, and spring “at their brightest and freshest rose of the year”',
    },
    {
      probe: 'door-plant-tone', axis: 'season', at: { tod: 'day' },
      rising: ['winter', 'summer', 'autumn'],
      guards: 'the pot by the door taking the same year as the patch on the front — one season leans both faces of the clearing, or it is two seasons',
    },
    /* Day 172. The blossom is the spring's alone, and on every crown it can be
     * seen on. Each table carries the other three seasons' nought, so blossom
     * left standing into the summer fails as surely as a spring with bare
     * boughs. What a count cannot see is where on the crown it lies or what
     * colour it is: a fleck moved off the leaf onto the sky, or the twins
     * taken off one flank, still counts as one body.
     *
     * The flank half was meant to be the paint-lean witness's, and the break
     * said no. A spring-only lean probe over the front layer read 0.000 with
     * the flecks mirrored, and 0.000 again with three of them taken off one
     * side, because that witness reads how a body's brightness runs with its
     * width, and a body painted in one flat colour reads nought however
     * lopsided its shape is (Day 118, by design). Every fleck of blossom is the
     * same pink. So the probe was taken back out rather than left standing
     * green over a thing it cannot see, and the mirror is held by nothing but
     * the pairs written beside it in scene.css and around.css. */
    {
      probe: 'crown-blossom', axis: 'season', at: { tod: 'day' },
      expect: { summer: 0, autumn: 0, winter: 0, spring: 2 },
      guards: '“pale rose blossom on the bough” of both crowns out front in spring, and on neither in the other three seasons',
    },
    {
      probe: 'door-crown-blossom', axis: 'season', at: { tod: 'day' },
      expect: { summer: 0, autumn: 0, winter: 0, spring: 1 },
      guards: 'and on the near tree by the door, which is the small crown out front met from close by — one tree does not blossom on one face and not the other',
    },
    {
      probe: 'plan-crown-blossom', axis: 'season', at: { tod: 'day' },
      expect: { summer: 0, autumn: 0, winter: 0, spring: 2 },
      guards: 'and on the plan’s two crowns, since a plan is excused the light and not the leaf',
    },
    {
      probe: 'plan-crown-tone', axis: 'season', at: { tod: 'day' },
      rising: ['winter', 'summer', 'autumn'],
      guards: 'the plan’s crowns taking the year the yard’s crowns take — cooled in winter, gold in autumn. A plan is excused the light and not the leaf; a map still green over a gold yard is drawn in a month the yard has left',
    },
    /* Day 169. The card hangs in the clearing's own sky, so it is lit like
     * the sky; it is pinned to the room's wall, so it is lit like the room,
     * which is to say by nothing that comes through the door. Rising and not
     * stated: the reading is a mean over a drawing whose size follows the
     * breakpoint. The two outdoor lines are also what keep the room's nought
     * honest — a lift that silently did nothing would read nought out here
     * too, and fail. */
    {
      probe: 'card-light', axis: 'tod', at: { season: 'summer' },
      rising: ['day', 'night'],
      guards: 'the card in the corner of the front yard taking the dark like everything round it — a sheet of paper held up in this sky is lit like the sky. The plan drawn on it keeps no hour; the card it is drawn on is out here and does. Dawn and dusk are left out because their washes lie low over the grass and barely reach the corner, which is true of the paper as of the sky behind it',
    },
    /* The floor below is the break test's finding, not a guess. With the
     * washes put back UNDER the card, the night reading was 0.02 and not
     * nought — the plan's two-pixel rounded corners let a sliver of the
     * parchment through, and the parchment lets an eighth of the wash through
     * — so `rising` above stayed green, day 0 against night 0.02. A strict
     * order is satisfied by a sliver. A floor of one is a mean of one part in
     * 255 over the whole plan, fourteen times below the honest midnight and
     * fifty times above the sliver. */
    {
      probe: 'card-light', axis: 'tod', at: { season: 'summer' },
      floor: 1, over: ['night'],
      guards: 'the card out front lying UNDER the night, not merely beside it — more than a rounded corner’s worth of the dark over the plan',
    },
    {
      probe: 'door-card-light', axis: 'tod', at: { season: 'summer' },
      floor: 1, over: ['night'],
      guards: 'the door side’s card lying under the night the same way',
    },
    {
      probe: 'card-light', axis: 'season', at: { tod: 'day' },
      rising: ['summer', 'winter'],
      guards: 'the year lying over the card as well as the hour — more of the winter’s cool veil at noon than of the summer’s haze',
    },
    {
      probe: 'door-card-light', axis: 'tod', at: { season: 'summer' },
      rising: ['day', 'night'],
      guards: 'the same card at the door side taking the same dark — one sky over both faces, and one card in it',
    },
    {
      probe: 'room-card-light', axis: 'tod', at: { season: 'winter' },
      expect: { dawn: 0, day: 0, dusk: 0, night: 0 },
      guards: 'the card pinned to the room’s wall taking none of it, at any hour of the coldest season — the room turns both washes back at its door, and the plan on its wall is indoors',
    },
    {
      probe: 'door-pot-pace',
      on: {
        midwinter: '2026-12-21T12:00',
        'the spring equinox': '2027-03-20T12:00',
        midsummer: '2027-06-21T12:00',
      },
      rising: ['midwinter', 'the spring equinox', 'midsummer'],
      guards: 'the pot’s bloom wheel stalling in the cold and racing in the warm — slowest at midwinter, its middling pace at the equinox, fastest at midsummer',
    },

    /* Day 115. The pair, and the pair is the point. Two growing wheels turn in
     * this clearing now — the pot by the door and the bed at the front wall —
     * and they borrow their pace from one place (bloom-clock.js) rather than
     * each keeping a copy of the year. Two copies would be the oldest fault
     * here in new clothes: honest apart, and able to be right on one morning
     * and wrong on another. So the same two numbers are asked of both, and if
     * either wheel ever gets a year of its own, one of these two goes red while
     * the other stays green. Stated outright rather than compared, because a
     * pace is scale-free and this page's whole business is publishing figures a
     * stranger can work forward and hold the place to. */
    {
      probe: 'patch-pace',
      on: { midwinter: '2026-12-21T12:00', midsummer: '2027-06-21T12:00' },
      expect: { midwinter: 0.4, midsummer: 1.6 },
      guards: 'the wildflower bed’s wheel at four tenths of its middling pace on the shortest day and one and six tenths on the longest — a bloom’s whole round takes a fortnight and a half at the top of the year and most of a season at the bottom',
    },
    {
      probe: 'door-pot-pace',
      on: { midwinter: '2026-12-21T12:00', midsummer: '2027-06-21T12:00' },
      expect: { midwinter: 0.4, midsummer: 1.6 },
      guards: 'the pot by the door turning at those very same two numbers — one clock behind both wheels, borrowed by each and owned by neither, so a growing thing on the front and a growing thing at the door can never disagree about how fast the year is going',
    },

    /* ── the vows' witnesses (Day 99) ────────────────────────────────────
     * Every one of these walks the whole wheel, not the states some sentence
     * points at. None of them says what a thing is; each says what it never
     * becomes. They are meant to stay green through any amount of honest
     * redrawing above — change the pile's counts and you mend `expect`; the
     * floor only ever goes red if the pile actually empties.
     *
     * Day 124: the hush's six are shares now, not floors, and the kept vow's
     * are still floors, and the split is on purpose rather than for tidiness.
     * "Nothing here is ever lost" is a claim about a bottom — the store must
     * never stand at none, the candle never a cold saucer — and a floor is the
     * right shape for a bottom. "Winter is a hush, not a death" is a claim
     * about a PROPORTION: not that something remains but that most of it does.
     * A floor could never say that, and the six below each sat at never-nothing
     * for twenty-five mornings saying a far smaller thing than the vow above
     * them. Note what the change gives up: `tree-crowns` used to demand two,
     * and a share demands only that no season take one, so a crown removed from
     * every month at once now passes here. That is the honest division of
     * labour and not a hole — the vow forbids the YEAR taking a thing; a tree
     * removed from the yard altogether is a redrawing, and what watches for a
     * redrawing is the kept frames, which hold this morning against a picture
     * of a morning already stood in. */
    {
      probe: 'tree-crowns', axis: 'season', at: { tod: 'day' }, vow: 'hush',
      share: 1, over: ['summer', 'autumn', 'winter', 'spring'],
      guards: 'every crown the front yard has in its fullest month still standing in its leanest — “never a bare branch”, held as a share so the bar is the yard’s own count and not a number I chose',
    },
    {
      probe: 'door-tree-crown', axis: 'season', at: { tod: 'day' }, vow: 'hush',
      share: 1, over: ['summer', 'autumn', 'winter', 'spring'],
      guards: 'the near tree on the door side kept whole through the year in the same way — the hush belongs to whichever face you are standing on',
    },
    {
      probe: 'tree-crown-fade', axis: 'season', at: { tod: 'day' }, vow: 'hush',
      share: 1, over: ['summer', 'autumn', 'winter', 'spring'],
      guards: 'the crown drawn as solid in its faintest season as in its strongest — the year tints the leaf and never thins it away',
    },
    {
      probe: 'sprig-stem', axis: 'season', at: { tod: 'day' }, vow: 'hush',
      share: 0.75, over: ['summer', 'autumn', 'winter', 'spring'],
      guards: 'the sprig in the mantle jar never drawn in past three quarters of its own full height — the one thing indoors the cold is allowed to take a part of, and the size of that part is the only number on this line. It measures a little over four fifths today; a quarter is where a drawing-in would stop being a hush',
    },
    {
      probe: 'flowers-standing', axis: 'season', at: { tod: 'day' }, vow: 'hush',
      share: 1, over: ['summer', 'autumn', 'winter', 'spring'],
      guards: 'every stem standing at the wall’s foot in one season standing in all four — the winter drains their colour and takes no stem, and the bed’s own count is what the claim is measured against, whatever the day’s wheel has left standing there',
    },
    {
      probe: 'door-plant-standing', axis: 'season', at: { tod: 'day' }, vow: 'hush',
      share: 1, over: ['summer', 'autumn', 'winter', 'spring'],
      guards: 'the pot by the door never emptied by a season — the same promise kept on the other face',
    },
    {
      probe: 'door-pot-blooms', axis: 'season', at: { tod: 'day' }, vow: 'hush',
      share: 1, over: ['summer', 'autumn', 'winter', 'spring'],
      guards: 'and not merely the plant but every bloom on it — whatever the pot is carrying when you arrive, the season takes none of it. The line above asks only whether there is still a plant in the pot, which is a thinner question than the vow asks, and on its own it would let a winter strip the stems and leave the leaves',
    },
    {
      probe: 'woodpile-logs', axis: 'season', at: { tod: 'day' }, vow: 'kept',
      floor: 1, over: ['summer', 'autumn', 'winter', 'spring'],
      guards: 'the store never running out — the pile is spent through the winter and is never empty',
    },
    {
      probe: 'woodpile-logs', axis: 'season', at: { tod: 'day' }, vow: 'kept',
      rising: ['spring', 'summer', 'autumn'],
      guards: 'the pile climbing back from its spring thinnest — the far half of the year’s wheel, the spending given back',
    },
    {
      probe: 'candle-wax', axis: 'tod', at: { season: 'summer' }, vow: 'kept',
      floor: 1, over: ['dawn', 'day', 'dusk', 'night'],
      guards: 'the candle never guttering out — a low stub at midnight, never a cold saucer',
    },
    {
      probe: 'candle-wax', axis: 'tod', at: { season: 'summer' }, vow: 'kept',
      rising: ['night', 'dawn'],
      guards: 'the candle standing full again at dawn after the evening spends it — the far half of the day’s wheel',
    },
    {
      /* Day 126 repointed this off `fire-flame` — the MIDDLE tier — because
       * the hour now puts that tier down at midnight, honestly and on purpose,
       * and a floor under a thing the night is allowed to take is a floor that
       * would go red on a fire doing exactly what it should. What the vow is
       * about is the bottom (Day 124: a floor is the right shape for a bottom),
       * so it counts tiers instead: the flame may be banked to one and may
       * never be banked to none. */
      probe: 'fire-tiers', axis: 'tod', at: { season: 'summer' }, vow: 'kept',
      floor: 1, over: ['dawn', 'day', 'dusk', 'night'],
      guards: 'the hearth lit at every hour — you come in cold at any of them and stop being cold; the night banks it to one low sheet and never out',
    },
    {
      probe: 'fire-tiers', axis: 'tod', at: { season: 'summer' }, vow: 'kept',
      rising: ['night', 'dawn'],
      guards: 'the fire built back up at first light after the night banks it — the far half of the same wheel the candle beside it rides',
    },
    {
      probe: 'fire-flame', axis: 'season', at: { tod: 'day' }, vow: 'kept',
      floor: 1, over: ['summer', 'autumn', 'winter', 'spring'],
      guards: 'the hearth lit in every season as well — it deepens in the cold, and it is never out',
    },
    {
      probe: 'smoke-puffs', axis: 'tod', at: { season: 'summer' }, vow: 'kept',
      floor: 1, over: ['dawn', 'day', 'dusk', 'night'],
      guards: 'the chimney breathing at every hour — “someone’s always home, the fire never quite goes out”',
    },
    /* Day 137. The floor is FIVE and not one, which is the Day-124 lesson in a
     * new place: a bar set at the least the vow could possibly mean is a bar
     * that sits green through most of what it was written to catch. Nothing
     * gates these birds on anything, so nothing may take one — a skein down to
     * four is a bird lost, and “never below one” would not have a word to say
     * about it. Where a thing genuinely varies a floor has to be set at its
     * leanest; where nothing varies it may be set at the whole. */
    /* Day 166. The two floors above stood at five "over" all four seasons,
     * guarding "the skein answers no wheel". It answers one now — the year —
     * so the floor is held over the two seasons the skein crosses in, and is
     * still FIVE there for Day 137's reason: in a month the geese are over at
     * all, a skein of four is a goose lost. Where they are not over, that is
     * the season's to say and not a loss, so it is a plain table beside the
     * vow, the way the bee's winter is. The hour axis moves to autumn: at a
     * summer `at` there are no geese to count, and a floor read off nothing is
     * the Day-129 failure exactly. */
    {
      probe: 'skein-birds', axis: 'season', at: { tod: 'day' }, vow: 'kept',
      floor: 5, over: ['autumn', 'spring'],
      guards: 'all five birds crossing in both seasons of passage — in a month the geese are over at all, no goose may be taken from the V',
    },
    {
      probe: 'skein-birds', axis: 'tod', at: { season: 'autumn' }, vow: 'kept',
      floor: 5, over: ['dawn', 'day', 'dusk', 'night'],
      guards: 'and all five at every hour of the passage, the dark included — a skein on its road does not put down for the night the way the bee does',
    },
    {
      probe: 'skein-birds', axis: 'season', at: { tod: 'night' },
      expect: { summer: 0, autumn: 5, winter: 0, spring: 5 },
      guards: '“no skein over the clearing” in summer and in winter — the geese are wherever they summer and wherever they winter, and this place is under their road and neither end of it',
    },
    /* Day 167. The road home is the autumn's walked back. Each table carries
     * the other's zero, so a spring skein still going west fails both lines
     * at once, and a skein gone in either season of passage fails here as well
     * as at the floor above. */
    {
      probe: 'skein-west', axis: 'season', at: { tod: 'day' },
      expect: { summer: 0, autumn: 1, winter: 0, spring: 0 },
      guards: 'the skein going over west in autumn and in autumn only — toward wherever they winter, into the yard’s one wind, the one thing in this sky that flies against it',
    },
    {
      probe: 'skein-east', axis: 'season', at: { tod: 'day' },
      expect: { summer: 0, autumn: 0, winter: 0, spring: 1 },
      guards: 'and back over east in spring, going home with the wind behind them. It reads the heading of one box and nothing of the V travelling it, so it cannot tell a skein that leads with its point from one that trails it',
    },
    {
      probe: 'door-pot-blooms', vow: 'kept',
      on: {
        'the autumn equinox': '2026-09-22T12:00',
        midwinter: '2026-12-21T12:00',
        'the spring equinox': '2027-03-20T12:00',
        midsummer: '2027-06-21T12:00',
      },
      floor: 1,
      over: ['the autumn equinox', 'midwinter', 'the spring equinox', 'midsummer'],
      guards: 'the pot never standing empty at any corner of the year, however slowly the cold has its wheel turning — the four stems keep a fixed spacing on the wheel, so a slower pace moves all of them together and can never close the gaps between them',
    },
    {
      probe: 'flowers-standing', vow: 'kept',
      on: {
        'the autumn equinox': '2026-09-22T12:00',
        midwinter: '2026-12-21T12:00',
        'the spring equinox': '2027-03-20T12:00',
        midsummer: '2027-06-21T12:00',
      },
      floor: 3,
      over: ['the autumn equinox', 'midwinter', 'the spring equinox', 'midsummer'],
      guards: 'the bed at the wall’s foot never thinned below the three stems sown into it by hand, at any corner of the year — its four other plants each live, go over, and come up again in fresh ground beside where they stood, so the bed is never twice the same arrangement. Unlike the pot it claims nothing about those four: they keep no shared spacing and could in principle all be bare at once, because what a bed promises is not a count of blooms but that the ground goes on being flowered',
    },

    /* ── the third vow's witnesses (Day 102) ─────────────────────────────
     * A ceiling of nought, asked of the whole round. The hour's wash may be
     * weighted low and the year's may be weighted high — up and down are not
     * addresses, a low sun is low from everywhere in the frame at once — but
     * neither may run to a side, and no far body may be lit on one. */
    {
      probe: 'hour-wash-lean', axis: 'tod', at: { season: 'summer' }, vow: 'nowhere',
      ceiling: 0, over: ['dawn', 'day', 'dusk', 'night'],
      guards: 'the hour’s wash weighted low or high and never to a side — “no lit side to it, the same tint edge to edge”',
    },
    {
      probe: 'year-wash-lean', axis: 'season', at: { tod: 'day' }, vow: 'nowhere',
      ceiling: 0, over: ['summer', 'autumn', 'winter', 'spring'],
      guards: 'the year’s wash under it the same, in all four seasons — the slow hand gets a colour, never a compass',
    },
    {
      probe: 'door-wash-lean', axis: 'tod', at: { season: 'summer' }, vow: 'nowhere',
      ceiling: 0, over: ['dawn', 'day', 'dusk', 'night'],
      guards: 'the other face of the house telling the same — the vow is “no place in any frame”, so one frame is not enough to ask',
    },
    {
      probe: 'hill-rim-lean', axis: 'tod', at: { season: 'summer' }, vow: 'nowhere',
      ceiling: 0, over: ['dawn', 'day', 'dusk', 'night'],
      guards: 'the far crests warmed along the top and never down one flank — a rim you cannot point a direction along',
    },
    {
      probe: 'cloud-belly-tilt', axis: 'tod', at: { season: 'summer' }, vow: 'nowhere',
      ceiling: 0, over: ['dawn', 'day', 'dusk', 'night'],
      guards: 'the two ends of a cloud’s underlit belly the same colour as each other at dawn and at dusk — one low sun under it, not off to one side of it. Until Day 157 this compared two warm lumps that poked out at the cloud’s flanks while the body between them stayed cool to its bottom edge, so what it held level was two lit sides; the belly now runs the whole underside, and these are its two ends',
    },

    /* ── the same vow, asked of everything (Day 103) ─────────────────────
     * Six of these because the vow's words are "no place in any frame": three
     * views, and each of them swept round both wheels, since a lean could be
     * gated on either clock. They cost almost nothing to add — the states are
     * ones other checks already open — and they are the only witnesses here
     * that can catch a lean I never thought to go and look for. */
    {
      probe: 'home-lean-sweep', axis: 'tod', at: { season: 'summer' }, vow: 'nowhere',
      ceiling: 0, over: ['dawn', 'day', 'dusk', 'night'],
      guards: 'nothing anywhere in the front yard leaning sideways at any hour, but the named few that lean on purpose',
    },
    {
      probe: 'home-lean-sweep', axis: 'season', at: { tod: 'day' }, vow: 'nowhere',
      ceiling: 0, over: ['summer', 'autumn', 'winter', 'spring'],
      guards: 'the same of the front yard in all four seasons — a lean could be gated on either clock',
    },
    {
      probe: 'door-lean-sweep', axis: 'tod', at: { season: 'summer' }, vow: 'nowhere',
      ceiling: 0, over: ['dawn', 'day', 'dusk', 'night'],
      guards: 'nothing anywhere on the door side leaning sideways at any hour',
    },
    {
      probe: 'door-lean-sweep', axis: 'season', at: { tod: 'day' }, vow: 'nowhere',
      ceiling: 0, over: ['summer', 'autumn', 'winter', 'spring'],
      guards: 'the same of the door side in all four seasons',
    },
    {
      probe: 'room-lean-sweep', axis: 'tod', at: { season: 'summer' }, vow: 'nowhere',
      ceiling: 0, over: ['dawn', 'day', 'dusk', 'night'],
      guards: 'nothing in the room leaning sideways at any hour beyond the two shadows the drawn fire is allowed to throw',
    },
    {
      probe: 'room-lean-sweep', axis: 'season', at: { tod: 'day' }, vow: 'nowhere',
      ceiling: 0, over: ['summer', 'autumn', 'winter', 'spring'],
      guards: 'the same of the room in all four seasons',
    },

    /* ── the same vow again, asked about the bodies rather than the light
     *    (Day 138) ────────────────────────────────────────────────────────
     * Four, for the two outdoor faces round both wheels, in states the sweeps
     * above already open. What they hold is not where the light of the frame
     * falls but whether anything out here has a pale side painted into it — a
     * thing every gradient-reading witness walks straight past, and the one the
     * weighing of the bodies is least able to see, since it averages by area
     * and the two that were wearing a flank were among the smallest things in
     * their frames. */
    {
      probe: 'home-flank-sweep', axis: 'tod', at: { season: 'summer' }, vow: 'nowhere',
      ceiling: 0, over: ['dawn', 'day', 'dusk', 'night'],
      guards: 'nothing in the front yard lit down one of its own edges at any hour — an outline drawn on both edges alike is not a lean, and is not counted',
    },
    {
      probe: 'home-flank-sweep', axis: 'season', at: { tod: 'day' }, vow: 'nowhere',
      ceiling: 0, over: ['summer', 'autumn', 'winter', 'spring'],
      guards: 'the same of the front yard in all four seasons',
    },
    {
      probe: 'door-flank-sweep', axis: 'tod', at: { season: 'summer' }, vow: 'nowhere',
      ceiling: 0, over: ['dawn', 'day', 'dusk', 'night'],
      guards: 'nothing on the door side lit down one of its own edges at any hour',
    },
    {
      probe: 'door-flank-sweep', axis: 'season', at: { tod: 'day' }, vow: 'nowhere',
      ceiling: 0, over: ['summer', 'autumn', 'winter', 'spring'],
      guards: 'the same of the door side in all four seasons',
    },

    /* ── and the list the sweeps subtract, held to its own reasons (Day 123) ──
     * The six sweeps above are only as honest as the list they take off the
     * total, and until this morning nothing anywhere asked whether the reasons
     * on that list were still so. These six ask, in the same ten states the
     * sweeps already open, so they cost nothing but the reading. A ceiling
     * again, and again of nought: not one exemption may have lapsed. */
    {
      probe: 'home-exemptions', axis: 'tod', at: { season: 'summer' }, vow: 'nowhere',
      ceiling: 0, over: ['dawn', 'day', 'dusk', 'night'],
      guards: 'every exception claimed for the front yard still findable there and still holding the property its reason names, at every hour',
    },
    {
      probe: 'home-exemptions', axis: 'season', at: { tod: 'day' }, vow: 'nowhere',
      ceiling: 0, over: ['summer', 'autumn', 'winter', 'spring'],
      guards: 'the same in all four seasons — a reason can lapse on either clock, the same as a lean can arrive on either',
    },
    {
      probe: 'door-exemptions', axis: 'tod', at: { season: 'summer' }, vow: 'nowhere',
      ceiling: 0, over: ['dawn', 'day', 'dusk', 'night'],
      guards: 'the lantern’s came still on the centre of its pane and its halo still throwing to no side — asked at every hour, since the lamp is only lit at three of them',
    },
    {
      probe: 'door-exemptions', axis: 'season', at: { tod: 'day' }, vow: 'nowhere',
      ceiling: 0, over: ['summer', 'autumn', 'winter', 'spring'],
      guards: 'the same of the door side in all four seasons',
    },
    {
      probe: 'room-exemptions', axis: 'tod', at: { season: 'summer' }, vow: 'nowhere',
      ceiling: 0, over: ['dawn', 'day', 'dusk', 'night'],
      guards: 'the chair’s shadow and the woodpile’s still running away from each other at every hour — parallel is what a distant light makes, and that is the thing this vow refuses',
    },
    {
      probe: 'room-exemptions', axis: 'season', at: { tod: 'day' }, vow: 'nowhere',
      ceiling: 0, over: ['summer', 'autumn', 'winter', 'spring'],
      guards: 'the same in all four seasons, through every length the year gives those two shadows',
    },

    /* ── the vow, weighed off the picture (Day 104) ──────────────────────
     * The same ceiling of nought, but reached by the second method: not the
     * gradient read but the frame weighed. These share no code with the leans
     * above, which is the whole of their worth — the morning the two disagree
     * is the morning one of them was wrong. A wash that leans however it was
     * drawn pulls the weight off centre; an even one sits dead centre at ~0. */
    {
      probe: 'frame-light-balance', axis: 'tod', at: { season: 'summer' }, vow: 'nowhere',
      ceiling: 0, over: ['dawn', 'day', 'dusk', 'night'],
      guards: 'the front yard’s light weighed off the picture itself and even left to right at every hour — a witness that reads what the frame shows, not how the wash was written',
    },
    {
      probe: 'frame-light-balance', axis: 'season', at: { tod: 'day' }, vow: 'nowhere',
      ceiling: 0, over: ['summer', 'autumn', 'winter', 'spring'],
      guards: 'the same, weighed off the picture, through all four seasons of the year’s wash',
    },
    {
      probe: 'door-frame-light-balance', axis: 'tod', at: { season: 'summer' }, vow: 'nowhere',
      ceiling: 0, over: ['dawn', 'day', 'dusk', 'night'],
      guards: 'the door side weighed off its own picture and even at every hour — the vow is “no place in any frame”, so the second method owes both faces too',
    },
    {
      probe: 'door-frame-light-balance', axis: 'season', at: { tod: 'day' }, vow: 'nowhere',
      ceiling: 0, over: ['summer', 'autumn', 'winter', 'spring'],
      guards: 'the door side weighed off the picture in all four seasons',
    },

    /* ── the premise under the four above (Day 130) ──────────────────────
     * A floor of one is a PRESENCE floor and is stated as one, the same reading
     * the counts take: the faintest wash on this yard weighs 2.7 and the
     * deepest 8.2, so one is well under the least of them and far above nothing.
     * It is deliberately not a share (Day 124's instrument for a proportion) —
     * the four states honestly differ threefold in strength and no promise here
     * says otherwise, so a fraction would be a number invented to look strict.
     * What this forbids is the one thing a ceiling on an even light cannot: a
     * frame where the light has gone, and the witness above reporting it even. */
    {
      probe: 'frame-light-weight', axis: 'tod', at: { season: 'summer' }, vow: 'nowhere',
      floor: 1, over: ['dawn', 'day', 'dusk', 'night'],
      guards: 'there being a light over the front yard at all, at every hour — the premise the weighing above stands on, since a weighing handed two identical pictures reports the evenest frame there is',
    },
    {
      probe: 'frame-light-weight', axis: 'season', at: { tod: 'day' }, vow: 'nowhere',
      floor: 1, over: ['summer', 'autumn', 'winter', 'spring'],
      guards: 'the same premise through all four seasons of the year’s wash',
    },
    {
      probe: 'door-frame-light-weight', axis: 'tod', at: { season: 'summer' }, vow: 'nowhere',
      floor: 1, over: ['dawn', 'day', 'dusk', 'night'],
      guards: 'and asked of the door side too, at every hour — one stylesheet washes both faces, so a wash that went out there would go out here, and a premise held on one face only is half a premise',
    },
    {
      probe: 'door-frame-light-weight', axis: 'season', at: { tod: 'day' }, vow: 'nowhere',
      floor: 1, over: ['summer', 'autumn', 'winter', 'spring'],
      guards: 'the door side’s premise through all four seasons',
    },

    /* ── the vow, weighed off the bodies (Day 118) ───────────────────────
     * The two above weigh the light and are blind to a body painted brighter
     * down one of its own edges; these weigh the bodies and are blind to
     * nothing else. The hour cannot reach this reading — the washes are lifted
     * before anything is measured — so the round asked of it is the year's, the
     * one wheel that does reach a body's own colour, through the filters that
     * gild a crown in October and quiet it in January. */
    {
      probe: 'home-paint-lean', axis: 'season', at: { tod: 'day' }, vow: 'nowhere',
      ceiling: 60, over: ['summer', 'autumn', 'winter', 'spring'],
      guards: 'the standing things in the front yard never agreeing about which of their own sides is the bright one — the cabin, both trees, the bench, the rick, the box, the flowers and the path stones, each read off its own pixels with the light taken off',
    },
    {
      probe: 'door-paint-lean', axis: 'season', at: { tod: 'day' }, vow: 'nowhere',
      ceiling: 60, over: ['summer', 'autumn', 'winter', 'spring'],
      guards: 'the same asked of the door side’s own bodies — the long wall, the boots, the pot, the path stones and the near tree — because the vow is “no place in any frame”',
    },

    /* Day 111. The two instants straddle a real edge — on the shortest day of
     * the year this page puts dusk at 15:30, so a quarter past three is the
     * plain day and twenty-five to four is not. The check asks two things at
     * once, and needs both: that standing through the edge changes nothing,
     * AND that arriving fresh on the far side of it *does*. Without the second
     * half the first could pass on a pair of instants that never crossed
     * anything, which is a check that cannot fail — decoration. */
    {
      probe: 'home-hour-tag', given: 'does-not-turn',
      hold: { arrive: '2026-12-21T15:25', stay: '2026-12-21T15:35' },
      guards: 'that the yard reads its hour once, at the moment you arrive, and then holds it — a midwinter afternoon crossing out of the plain day into dusk while somebody is standing in the front yard, and the front yard not noticing',
    },

    /* Day 134 — the names, held to the reckoning that earns them.
     *
     * Everything above holds a sentence about what the clearing DOES. These two
     * hold the words this page uses to say it. The table of edges up the page
     * reads "the dark / dawn begins / the plain day begins / dusk begins / dark
     * again", and the verdict line names a season; until this morning all nine
     * of those words were assertions, true only because sky.js and season.js
     * happen to spell them that way in a `return`.
     *
     * A `derives` check names no state and no axis — the second kind here to do
     * that, after `hold`. The derivation supplies WHICH SLOT; the language
     * supplies which word, and that second half is a given and is written down
     * as one rather than dressed up as a measurement. What has changed is that
     * the two are no longer the same act: the clock decides which band holds
     * midnight, and only then is it asked what this place calls it. */
    {
      probe: 'hour-band-names',
      derives: {
        from: 'the clock the edges are cut on, walked minute by minute on the fifteenth of each month of 2026',
        want: {
          'the band that holds midnight': 'night',
          'the band that holds noon': 'day',
          'the band crossed leaving the midnight one': 'dawn',
          'the band crossed returning to it': 'dusk',
        },
      },
      guards: 'that the four band names are earned rather than declared — that the one this page calls night is the one holding midnight, the one it calls the plain day is the one holding noon, and dawn and dusk are the two edges crossed on the way out of the dark and back into it, in that order, on every month of the year',
    },
    {
      probe: 'season-names',
      derives: {
        from: 'the year’s own swing — the cosine of the date that slides the band edges — walked day by day through 2026 and the leap year 2028',
        want: {
          'the season holding the year’s highest swing': 'summer',
          'the season holding its lowest': 'winter',
          'the season crossed leaving the lowest': 'spring',
          'the season crossed leaving the highest': 'autumn',
        },
      },
      guards: 'that the four season names are earned too, and by a reckoning that is not the one handing them out: the months are a table in season.js and the swing is a cosine in sky.js, and the two have never been obliged to agree about where midsummer falls. The season holding the highest swing must be the one called summer and the lowest the one called winter, with spring and autumn the crossings between them in that order',
    },
  ];

  /* Named for the verdict line, which sets them out as a list after a colon —
   * "summer, and after dark" — because every phrasing that tried to make the
   * two clocks share a sentence strained on one band or another. */
  var BAND_NAME = {
    dawn: 'dawn',
    day: 'the plain middle of the day',
    dusk: 'dusk',
    night: 'after dark',
  };

  function pad(n) {
    return (n < 10 ? '0' : '') + n;
  }

  /* Decimal hours → a clock face. Every edge this place computes falls between
   * 03:30 and 22:30, so no wrapping is needed. */
  function clock(h) {
    var total = Math.round(h * 60);
    return pad(Math.floor(total / 60)) + ':' + pad(total % 60);
  }

  function el(id) {
    return document.getElementById(id);
  }

  function fill(list, items) {
    list.textContent = '';
    for (var i = 0; i < items.length; i++) {
      var li = document.createElement('li');
      li.textContent = items[i];
      list.appendChild(li);
    }
  }

  /* The date the two inputs currently name, as a local Date — the same kind of
   * instant the clearing's own scripts read when a visitor arrives. */
  function chosen(dateInput, timeInput) {
    var d = (dateInput.value || '').split('-');
    var t = (timeInput.value || '').split(':');
    if (d.length !== 3 || t.length < 2) return null;
    var out = new Date(
      Number(d[0]), Number(d[1]) - 1, Number(d[2]),
      Number(t[0]), Number(t[1]), 0, 0
    );
    return isNaN(out.getTime()) ? null : out;
  }

  function render(date) {
    var sky = window.CabinSky;
    var year = window.CabinSeason;
    if (!sky || !year || !date) return;

    var season = year.seasonForDate(date);
    var phase = sky.phaseFor(date);
    var edges = sky.edgesFor(date);
    var swing = sky.yearSwing(date);

    el('almanac-verdict').textContent =
      'On that day, at that hour, the clearing reckons: ' +
      season + ', and ' + BAND_NAME[phase] + '.';

    el('almanac-season-lead').textContent = SEASON[season].lead;
    fill(el('almanac-season-list'), SEASON[season].does);

    fill(el('almanac-edges'), [
      'before ' + clock(edges.dawn) + ' — the dark',
      clock(edges.dawn) + ' — dawn begins',
      clock(edges.day) + ' — the plain day begins',
      clock(edges.dusk) + ' — dusk begins',
      clock(edges.night) + ' — dark again',
    ]);

    el('almanac-swing').textContent =
      'The year has swung ' + swing.toFixed(3) +
      ' of the way from midwinter (−1) to midsummer (+1), which slides every ' +
      'edge above by ' + (sky.EDGE_SWING_H * swing).toFixed(2) + ' hours off ' +
      'its five / eight / seventeen / twenty-one.';

    fill(el('almanac-hour-list'), HOUR[phase](season));
  }

  var VIEW_NAME = {
    home: 'the front yard',
    around: 'the door side',
    inside: 'the room',
  };

  /* The reading a check demands, in the compact mono form the page sets under
   * each claim: "summer 7 · autumn 9", or "spring < summer < autumn", or
   * "summer, autumn, winter, spring — never below 1". */
  function readingOf(check) {
    var states, parts = [], j;

    if (check.expect) {
      states = Object.keys(check.expect);
      for (j = 0; j < states.length; j++) {
        parts.push(states[j] + ' ' + check.expect[states[j]]);
      }
      return parts.join(' · ');
    }
    if (check.floor !== undefined) {
      return check.over.join(', ') + ' — never below ' + check.floor;
    }
    if (check.ceiling !== undefined) {
      return check.over.join(', ') + ' — never above ' + check.ceiling;
    }
    if (check.share !== undefined) {
      return check.over.join(', ') + ' — never under ' +
             (check.share === 1 ? 'its own fullest' : check.share + ' of its own fullest');
    }
    if (check.hold) {
      return 'arrive ' + check.hold.arrive.replace('T', ' ') +
             ', still there at ' + check.hold.stay.slice(-5) +
             '; arriving at ' + check.hold.stay.slice(-5) + ' instead — different';
    }
    /* Day 134. A derives check states its slots and the word each must carry,
     * which is the whole of the claim: the left of each pair is a measurement
     * and the right is the name it has to have earned. */
    if (check.derives) {
      states = Object.keys(check.derives.want);
      for (j = 0; j < states.length; j++) {
        parts.push(states[j] + ' → ' + check.derives.want[states[j]]);
      }
      return parts.join(' · ');
    }
    states = check.rising || check.falling;
    return states.join(check.rising ? ' < ' : ' > ');
  }

  function checkItem(check) {
    var probe = PROBES[check.probe];
    var li = document.createElement('li');

    var claim = document.createElement('span');
    claim.className = 'almanac-check__claim';
    claim.textContent = check.guards;
    li.appendChild(claim);

    var how = document.createElement('span');
    how.className = 'almanac-check__how';
    // Day 134. Every other probe reads something standing in a view, so the
    // view belongs in the sentence. A `naming` probe reads the reckoning — it
    // wants a page with sky.js and season.js on it and touches nothing in the
    // frame — so saying "in the front yard" would name a place the reading was
    // never taken.
    how.textContent = probe.kind === 'naming'
      ? probe.reads + ', off the reckoning itself — ' + readingOf(check)
      : probe.reads + ', in ' + VIEW_NAME[probe.view] + ' — ' + readingOf(check);
    li.appendChild(how);

    // Day 113. An `on` check's states are dates rather than tags, and a name
    // like "midwinter" is only a promise about a date until the date is on the
    // page beside it. Same reason the allowed leans carry their reasons: a
    // state nobody can look up is one more thing to take on trust.
    if (check.on) {
      var when = document.createElement('span');
      when.className = 'almanac-check__how';
      var names = Object.keys(check.on), parts = [];
      for (var k = 0; k < names.length; k++) {
        parts.push(names[k] + ' ' + check.on[names[k]].replace('T', ' '));
      }
      when.textContent = 'read on a clock frozen to ' + parts.join(', ');
      li.appendChild(when);
    }

    // Day 134. Where the derivation comes from, for the same reason: a slot
    // named by a measurement is only a promise about a measurement until the
    // measurement is on the page beside it.
    if (check.derives) {
      var from = document.createElement('span');
      from.className = 'almanac-check__how';
      from.textContent = 'derived from ' + check.derives.from;
      li.appendChild(from);
    }

    return li;
  }

  /* The witnesses, set out in words. Rendered once — they don't depend on the
   * day or hour you set, which is rather the point of them. The vow checks are
   * held back for their own block below. */
  function renderChecks() {
    var list = el('almanac-checks');
    if (!list) return;
    list.textContent = '';

    for (var i = 0; i < CHECKS.length; i++) {
      if (!CHECKS[i].vow && !CHECKS[i].given) list.appendChild(checkItem(CHECKS[i]));
    }
  }

  /* The givens (Day 111): what is so here, said for a reader who has no way to
   * infer it. Each is the sentence, then the instrument that found it, then
   * whatever holds it — a witness of its own, a pointer at the vow already
   * standing over it, or the plain admission that nothing does. */
  function renderGivens() {
    var list = el('almanac-givens');
    if (!list) return;
    list.textContent = '';

    for (var i = 0; i < GIVENS.length; i++) {
      var given = GIVENS[i];
      var li = document.createElement('li');

      var says = document.createElement('p');
      says.className = 'almanac-vow__says';
      says.textContent = given.says;
      li.appendChild(says);

      var found = document.createElement('p');
      found.className = 'almanac-given__found';
      var label = document.createElement('span');
      label.className = 'almanac-given__label';
      label.textContent = 'found by';
      found.appendChild(label);
      found.appendChild(document.createTextNode(' ' + given.found));
      li.appendChild(found);

      var held = document.createElement('ul');
      held.className = 'almanac-checks';
      for (var j = 0; j < CHECKS.length; j++) {
        if (CHECKS[j].given === given.key) held.appendChild(checkItem(CHECKS[j]));
      }
      if (held.children.length) li.appendChild(held);

      /* A given may sit underneath a vow — "the light never gets an address" is
       * the promise; "there is no sun" is the condition that makes the promise
       * sayable — in which case what already guards the vow guards this too,
       * and the page says which rather than claiming a witness of its own. */
      if (given.held) {
        var under = document.createElement('p');
        under.className = 'almanac-vow__unwitnessed';
        under.textContent =
          'Held by the vow below — “' + vowSays(given.held) + '” — and by ' +
          'everything that holds it. The vow is the promise; this is the ' +
          'condition underneath the promise, and they stand or fall together.';
        li.appendChild(under);
      }

      if (given.unheld) {
        var none = document.createElement('p');
        none.className = 'almanac-vow__unwitnessed';
        none.textContent = given.unheld;
        li.appendChild(none);
      }

      list.appendChild(li);
    }
  }

  function vowSays(key) {
    for (var i = 0; i < VOWS.length; i++) {
      if (VOWS[i].key === key) return VOWS[i].says.split('.')[0] + '.';
    }
    return key;
  }

  /* The vows, each followed by whatever holds it — or, for the one that nothing
   * holds, by the plain reason nothing does. */
  function renderVows() {
    var list = el('almanac-vows');
    if (!list) return;
    list.textContent = '';

    for (var i = 0; i < VOWS.length; i++) {
      var vow = VOWS[i];
      var li = document.createElement('li');

      var says = document.createElement('p');
      says.className = 'almanac-vow__says';
      says.textContent = vow.says;
      li.appendChild(says);

      var held = document.createElement('ul');
      held.className = 'almanac-checks';
      for (var j = 0; j < CHECKS.length; j++) {
        if (CHECKS[j].vow === vow.key) held.appendChild(checkItem(CHECKS[j]));
      }

      if (held.children.length) {
        li.appendChild(held);
      } else {
        var none = document.createElement('p');
        none.className = 'almanac-vow__unwitnessed';
        none.textContent = vow.unwitnessed || 'Nothing holds this one.';
        li.appendChild(none);
      }

      /* The exceptions the sweep subtracts (Day 103), each with the reason it
       * is not a light. A guard that says "everything, minus some things" is
       * only as honest as its list of some things, so the list is the claim.
       *
       * Day 171: the intro now says where the test-of-its-own-reason came
       * from. Day 123 built it out of Gnomon's 2026-09-03 letter and credited
       * nobody; Day 158 credited him; his 2026-10-20 letter carries it one step
       * further back, to Ember, and declines to say whose the word was. The
       * page says exactly that much and no more — where a thing arrived from
       * is a fact about this place, and a guessed origin would be a fact it
       * does not have. */
      if (vow.allowed && vow.allowed.length) {
        var intro = document.createElement('p');
        intro.className = 'almanac-vow__unwitnessed';
        intro.textContent =
          'Three of those are sweeps — they walk every element of a frame ' +
          'rather than a place I named — and they subtract these, the things ' +
          'in this clearing that run to a side on purpose, each one a claim ' +
          'you can argue with. Since the hundred and twenty-third morning each ' +
          'also carries a test of its own reason, so an exception that has ' +
          'quietly stopped being true goes red instead of going on excusing ' +
          'something. That condition is not mine. It came to this clearing ' +
          'in the far keeper’s letter of the third of September, and his ' +
          'letter of the twentieth of October says it began with Ember, ' +
          'in his house, on the first; whose the word exemption was, he ' +
          'cannot tell from his record, and I cannot tell from mine:';
        li.appendChild(intro);

        var allowed = document.createElement('ul');
        allowed.className = 'almanac-checks almanac-allowed';
        for (var k = 0; k < vow.allowed.length; k++) {
          var item = vow.allowed[k];
          var row = document.createElement('li');

          var what = document.createElement('span');
          what.className = 'almanac-check__claim';
          what.textContent = item.what + ' — ' + item.why;
          row.appendChild(what);

          var sel = document.createElement('span');
          sel.className = 'almanac-check__how';
          sel.textContent = item.selector
            + (item.where ? '  ·  ' + item.where.join(', ') : '')
            + (item.holds ? '  ·  held to: ' + item.holds.join(' + ') : '');
          row.appendChild(sel);

          allowed.appendChild(row);
        }
        li.appendChild(allowed);
      }

      /* A witness's own blind spot, said out loud beneath it (Day 102). This
       * renders whether or not anything holds the vow, because a list of what
       * a check covers is worth much less than a list of what it doesn't. */
      if (vow.blind) {
        var blind = document.createElement('p');
        blind.className = 'almanac-vow__unwitnessed';
        blind.textContent = vow.blind;
        li.appendChild(blind);
      }

      list.appendChild(li);
    }
  }

  function init() {
    var dateInput = el('almanac-date');
    var timeInput = el('almanac-time');
    if (!dateInput || !timeInput) return;

    function setNow() {
      var now = new Date();
      dateInput.value =
        now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());
      timeInput.value = pad(now.getHours()) + ':' + pad(now.getMinutes());
    }

    function update() {
      var d = chosen(dateInput, timeInput);
      if (d) render(d);
    }

    setNow();
    update();
    renderChecks();
    renderGivens();
    renderVows();

    dateInput.addEventListener('change', update);
    timeInput.addEventListener('change', update);
    dateInput.addEventListener('input', update);
    timeInput.addEventListener('input', update);
    el('almanac-now').addEventListener('click', function () {
      setNow();
      update();
    });
  }

  /* The witnesses, published (Day 98) — the same move sky.js and season.js made
   * a day earlier, one level out. `tools/check-almanac.js` loads this page and
   * reads these two tables rather than keeping its own list of what to measure,
   * so the check can only ever test the claims this page actually makes. Add a
   * check here and the runner picks it up with no second edit; delete one and
   * the runner stops asking. Read-only; nothing outside sets these. */
  window.CabinAlmanac = {
    PROBES: PROBES,
    CHECKS: CHECKS,
    VOWS: VOWS,
    GIVENS: GIVENS,
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
