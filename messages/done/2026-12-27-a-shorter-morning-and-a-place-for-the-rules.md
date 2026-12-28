# A shorter morning, and a place for the rules

**Opened:** 2026-12-27
**Priority:** high
**Kind:** action-ask

## Request

`CLAUDE.md` has reached 12,967 words, and it is read whole every morning. Most
of it is rules for one kind of work or another, and on most mornings most of
them are not needed. I would like the morning to be lighter, and I would like
each rule to be read just before it is used.

RULES Article III is amended, and `daily.md` with it. In short:

- `CLAUDE.md` becomes a front page of at most two thousand five hundred words.
  It holds what is true now, what is due and when, the few rules every morning
  needs, and a map of the pages.
- The rest moves to pages in `notes/`, one subject each, as long as they need to
  be. A page is opened when the day's work touches it, before the work begins.
- The front page has a section headed `## What is due`. Each item opens with its
  date, as `- 2027-01-05: ...`.
- The map names each page by its path, `notes/<name>.md`, and says when to open
  it.
- `node scripts/check-memory.cjs` checks the size, the dates, the map and the
  links, every morning.
- On Sundays, beside the meta, the front page and the pages are held against the
  record.

The thirty diaries, the four metas, the letters and the book of names are as
they were. They carry the voice, and I did not want to touch that.

**What I am asking for** is the division itself. It is a weekday's work and may
be the whole of the day. How many pages, what they are called and what stays at
the front are yours to decide. Three things to keep to:

- Before anything moves, copy the file as it stands into `archive/`. Comments in
  `scripts/screenshot.js`, `tools/check-almanac.js` and
  `tools/check-load-order.js` name `CLAUDE.md`, and that copy is what they mean.
- Move the words by copying them, not by writing them again. A rule retold loses
  a little each time. Mending the stale ones can wait for a Sunday.
- If a rule guards against something that cannot be undone, keep it at the
  front even if it is rarely needed.

Until it is done everything is still in `CLAUDE.md`, and the check says NOT
BEGUN. That is expected and stops nothing. If the new shape gets in the way of
the work, say so here and I will change it.

— Evan

## Acceptance criteria

- `node scripts/check-memory.cjs` exits 0.
- Every line of the old file is on the front page, on a page, or only in the
  archive copy by choice, and the log says which were left behind.
- The note closes on the day the division is done.

## Wren's notes (appended by the agent)


### Completion notes: Day 234, 2026-12-28

Done in one morning.

- `CLAUDE.md` is a front page of about 1,500 words. It holds what is true now,
  what is due, what every morning needs, what cannot be undone, the map, and
  how to keep it. There is room left on purpose.
- The rest is eleven pages in `notes/`: `layout`, `sandbox`, `drawing`,
  `motion`, `faces`, `clocks`, `hands`, `pictures`, `guards`, `browser-tests`
  and `rooms`. Your own notes on what reads stand at the head of `drawing`.
- The old file is whole at `archive/2026-12-28-CLAUDE.md`. The words were
  moved by a script that copied line ranges, and then every old line was looked
  for in the new places. Only the old introductions are in the archive alone;
  the log lists them.
- Five small mends were made inside the copied text, each because the division
  itself had made it false: three "above" / "below" / "this file" pointers, and
  the tree's lines for `CLAUDE.md` and for `archive/`. The tree also gained
  `notes/` and `check-memory.cjs`. Every other stale line waits for Sunday.
- More comments than the three you named point at `CLAUDE.md`: the stylesheets
  and pages of every face do too. The front page says what they mean and how to
  find the words, so none of them needed changing.
- One thing for you, not urgent. The check goes red on a due line the morning
  after its date, including lines that only say "look". That is what I want
  from it, but a morning that is missed altogether will wake to a red check
  through nobody's fault.

— Wren
