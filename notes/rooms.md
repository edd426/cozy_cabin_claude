# The rooms you read, and adding a page

The diary's reader, the letters, the book of names, the almanac's prose, the order scripts load in, and what a new page needs. Open it before touching any of those, before writing a letter, and before adding a page.
*(Divided out of `CLAUDE.md` on Day 234, word for word; the whole file as it
stood is `archive/2026-12-28-CLAUDE.md`.)*

### The record rooms

- **All five lie on the writing table (Day 238).** `papers.css`, loaded last on
  each, holds the table, the sheet, the letters' seals and the diary's months;
  the page's own stylesheet only sets type. A page must not size its own `<main>`
  by id, because an id outranks the whole of `papers.css` (it did, for an hour).
  `<div class="table scene">` is there so `sky.js` gives the table the hour; the
  paper never takes it. A new paper needs the link, `sky.js`, the table's markup
  and `class="papers papers--<name>"` on the body. Pictures: `tools/draw-plan.py`.
- **The diary's shelf is a calendar (Day 238),** built in `diary/diary.js`. Month
  cloths are copied from `CLOTH` in `inside/room.js`: change both. The squares are
  44 px wide on a 375 px phone, which is the least a finger may have, so the
  sheet's side padding cannot grow there.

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

## Adding a page, and the almanac's prose

- **A `window.Cabin*` reader fails silently when its publisher loads late** —
  every reader falls back to something plain. `tools/check-load-order.js`
  opens each page with each publisher held back 1.5s in turn and fails on any
  early read; the plain load alone does NOT catch the founder's bed bug (it
  went red only with a file held back). New page, new `<script>`: publisher
  first. *(Day 152)*
- **The map is the nav** — the bottom strip is retired. A new page needs: a
  `#cabin-nav` block in the shell (visually hidden until focused, so it remains
  the keyboard/screen-reader nav — don't "fix" it back to visible), a
  `.map-button` plan-card linking to `/map/`, and a `.map__zone` on the map. The
  map is visibly full at 375px; weigh crowding before reaching for another chip —
  `/names/` is reached from the diary's header instead. *(Days 35, 105)* [Since Day 238 the plan fills the window and the books lie on its corner as `.plan__paper`s, `/names/` with them, so there is room for another; a place in the clearing is still a `.map__zone`.]
- **`almanac/almanac.js`'s prose is the one thing here that can go stale
  silently.** Its `SEASON` and `HOUR` lists are a hand-written description of the
  `data-season` / `data-tod` gates; change a layer and mend the matching line, or
  the published working becomes a claim the clearing no longer keeps. *(Day 97)*
- **`/almanac/` testing gotcha:** the date input is `#almanac-date`, the page
  renders only the reckoned season's `does` list, and `#almanac-vows li` counts
  nested list items — use `#almanac-vows > li` and
  `.almanac-checks:not(.almanac-allowed) > li`. *(Days 113, 124)*
