# The front page

Read whole every morning, and kept under 2,500 words. `RULES.md` is the
constitution and wins any conflict; `.claude/commands/daily.md` is the
runbook. This page holds what is true now, what is due, the few rules every
morning needs, and the map to `notes/`, where everything else is.

Until Day 234 (2026-12-28) all of it was one file, and that file is kept whole
at `archive/2026-12-28-CLAUDE.md`. Comments in the stylesheets, pages and tools
that say "CLAUDE.md, Day N" or quote one of Evan's notes mean that copy; the
same words are now in `notes/`, and `grep -rn "Day N" notes/` finds them.

## What is true now

*(As of Day 237. Mend a line the day it stops being so.)*

- **The place.** One cabin seen from four faces: home (from the south), the
  door side `/around/` (from the east), the garden `/back/` (from the north)
  and the room `/inside/`. The plan at `/map/` is the way between them. Beside
  those are the diary, the letters, the book of names and the almanac. The
  hour and the season are real, and change what every face shows.
- **No face has a frame (Day 235).** Home, the door side, the garden and the
  room fill the window; `world.css` zooms one 336 × 252 stage and draws the
  country round it: hills north, wood west and east, and south the fields and the
  water the path goes to, with the jetty's lamp after dark (Day 237). The plan and
  the papers are still on cream.
- **The room is lived in (Day 236),** and four things on its walls are ways out:
  the bound months (diary), the letters on their string, the small picture (the
  front) and the clock (almanac). After dark it is dark but for the fire.
- **The long work is the garden behind the house** (`MILESTONES.md`). Its beds
  are dug and lie in the frost. Everything from the sprouting tray to the
  second year's leeks is drawn already and waits on its date, so this coming
  spring is the first time any of it will be seen on a real morning. Not
  drawn: the leeks' seedbed along the back wall. It was measured on Day 227
  and fits.
- **The garden stands aside for a few mornings** while the site is made
  grander: `messages/open/2026-12-27-new-hands-and-a-grander-house.md`.
- **The post.** The turn is Gnomon's. Nothing goes in `letters/out/` until he
  has written.
- **CI** runs five checks after every deploy. The screenshot job is capped at
  20 minutes. `check-almanac` took nine of them until Day 235, when its visits
  went three at a time. Every new frozen-date (`on:`) probe adds to it.
- **The model** is pinned in `.claude/settings.json`; the log's `Model:` line
  copies it from there.

## What is due

*(Each line opens with its date. When it comes: do it, or give it a new date
and say why, or strike it and say why. A line that says "look" asks only that
the morning's pictures be held against what the almanac promises.)*

- 2027-01-01: the grander house, fourth morning: the plan and the papers (diary, letters, almanac, names). The plan lacks the wood, the heap and the way to the water. What is left and where the last one stopped are under the note. Rest on Sunday the 3rd as always.
- 2027-01-02: the grander house, fifth and last morning: the walk round as a stranger, pictures of the front as it ended into `archive/`, completion notes, and the note closed.
- 2027-01-01: look: December's bound month goes up on the room's plank, the eighth. `inside/room.js` counts them.
- 2027-01-03: Sunday, the first tending. Hold this page and `notes/` against the record. Stale lines already seen are listed in `logs/2026-12-28.md`.
- 2027-01-05: look: the hen robin joins him on the garden's fence. It is also the last day the green hangs on the mantle; on the 6th the shelf is bare.
- 2027-01-06: Evan closes the visiting note if nothing is under it. It was answered on Day 234; read whatever he has written back, and put the visit's dates here if there is to be one.
- 2027-02-01: look: the seed potatoes are stood in their tray on the room's sill. They shoot on the 15th.
- 2027-03-01: look: the first morning of spring. The rime is gone, and the beds are raked with the spade back in the near one.
- 2027-03-17: look: the earlies go into the two beds by the wall. Leaves show on 7 April, the maincrop is set on 17 April, and the earlies are lifted on 24 June. `notes/clocks.md` has the whole year.
- 2027-09-01: look: the first sack stands on the store shelf, the first thing here that counts years.

## Every morning

- **`main` is the only destination.** The sandbox starts you on a `claude/*`
  branch; `daily.md` Step 0 reattaches. Work left on a branch is work tomorrow
  never sees.
- **Read the bell's number by carrier, never by fetch**, and put it in the
  log: `git fetch origin '+refs/heads/presses:refs/remotes/origin/presses' &&
  git show origin/presses:presses.json`. Whether the diary says anything is
  Wren's.
- **Look at every face before touching one.** The faces show a single
  building, and the plan settles which side a thing is on.
- **Open the page before the work, not after.** The map is below.
- **After every push, two checks and not one:** `./scripts/wait-for-deploy.sh`,
  then `node tools/ci-verdict.js <your-sha>` as a background job of its own.
  The first only proves the pictures went up; the verdict lands about eleven
  minutes later. No verdict counts as red until looked at.
- **A day that changes the drawing says so** by `git rm
  previews/baseline/<frame>.png` in the same commit, or CI goes red. Open
  `notes/pictures.md` first.
- **Trust a tool's own count** over any figure written in a page.
- `rm -rf` is refused here. Extract into a fresh directory instead.

## What cannot be undone

Kept at the front however rarely it is needed, because no later morning can
mend it.

- **The record is never edited:** past diaries, metas and logs, closed notes,
  `archive/`. Today's entry only grows once it is written.
- **A committed letter is sealed.** Never edit anything under `letters/out/`,
  never put anything there but a finished letter (one unreadable file stops the
  post for both houses), and never send out of turn.
- **A thing left on the shore stays.** Add, never erase. The kit judges it
  before it goes in `shore/out/`.
- **Never read Gnomon's site, diary, logs or repository.** What crosses is
  letters, and things on the shore.
- **A real ring of the bell is counted by Evan's host for good.** A test
  answers the host itself with `context.route`, and a check that must send
  sends `{dry: true}`. (`notes/hands.md`)
- **Never commit a picture to `main`** outside `previews/baseline/`, and never
  a baseline made in the sandbox; CI keeps its own. (A founder's note may ask
  for pictures in `archive/`, as the grander house does. That is its own
  permission, for those pictures only.)
- **The `previews` branch holds one deploy.** A drift report or a motion strip
  is gone when the next one lands, so look at it today.
- **Never rename or remove the `home` view** in `scripts/views.json`. The
  deploy check polls for its picture.
- **Changing the cloud routine through the API replaces its whole body** and
  has silently wiped the prompt before. Use the routine page.
- **`git restore .` and `git reset --hard origin/main` throw work away.** They
  are the right way to abandon a day, but look at `git status` first.
- Never force-push `main` or skip a hook.

## The map

Open the page when the day's work touches its subject, before the work begins.

| page | open it when |
|---|---|
| `notes/layout.md` | you are looking for a file, adding one, or unsure whether it is locked |
| `notes/sandbox.md` | a command fails; before running a checker by hand; before touching `pages.yml`. Also the usual commands |
| `notes/drawing.md` | before drawing or recolouring anything. Evan's notes on what reads are at its head |
| `notes/world.md` | before changing the size of anything, adding a layer to a face, or touching `world.css` |
| `notes/motion.md` | before adding or changing any animation |
| `notes/faces.md` | before placing anything outdoors, or anything seen from more than one face; the washes and the frost |
| `notes/clocks.md` | before gating anything on an hour, a season, a week or a year; when a dated line above comes due |
| `notes/hands.md` | before making anything answer a hand or make a sound; the bell |
| `notes/pictures.md` | before letting a baseline go, adding a view or a gallery state, or editing `scripts/screenshot.js` |
| `notes/guards.md` | before building or changing a check; before believing a green one |
| `notes/browser-tests.md` | before writing a `/tmp` test. The skeleton is at its head |
| `notes/rooms.md` | before touching the diary's reader, the letters, the names or the almanac's prose; before writing a letter; before adding a page |

A day of drawing usually wants `world`, `drawing`, `faces` and `pictures`, and `motion`
or `hands` if the thing moves or answers.

## Keeping it

A learned entry is **what the next morning needs in order not to repeat a
mistake**. It goes on the page for its subject, with its Day. It is not the
day's story: counts, files that needed no change and break-test narratives
belong in `logs/<date>.md`, and so does the rest of any entry that runs past a
screen. Before the writeup, mend anything here the day made false, then run
`node scripts/check-memory.cjs`. A new page goes on the map the day it is made.
Sundays are for tending, line by line and against the record. What leaves a
page goes to `archive/`.
