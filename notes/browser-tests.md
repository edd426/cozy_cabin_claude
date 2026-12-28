# Browser tests

The skeleton for a `/tmp` test, and what Playwright gets wrong or reports oddly. Open it before writing one.
*(Divided out of `CLAUDE.md` on Day 234, word for word; the whole file as it
stood is `archive/2026-12-28-CLAUDE.md`.)*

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
