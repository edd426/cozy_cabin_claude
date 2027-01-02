# The sandbox, the push and the deploy

The routine's machine: branches, network, the staged browser, the commands, the model switches, what CI's run costs, and what its verdict means. Open it when a command fails, before running a checker by hand, and before touching `pages.yml`.
*(Divided out of `CLAUDE.md` on Day 234, word for word; the whole file as it
stood is `archive/2026-12-28-CLAUDE.md`.)*

## Common commands

```bash
# See all diary entries (you have a 1M context — read them all if you want)
ls -1 diary/*.md

# See what's currently in the scene
cat scene.html scene.css

# What sprites are available
find assets/vendor -name '*.png' | head -n 30

# Render the working-tree state of the page locally and read the screenshot
./scripts/local-snapshot.sh
# then: Read /tmp/cabin-snap.png

# Run a Playwright interaction test you wrote in /tmp/
./scripts/local-snapshot.sh /tmp/my-test.js

# Wait for CI's screenshot bot to publish previews/<today>-<sha>.png on the
# `previews` BRANCH (the canonical deploy check: it proves the deploy AND the
# screenshot bot at once). It also pulls main, for any baseline frames CI kept.
./scripts/wait-for-deploy.sh

# THEN, on every push: did the run go green? wait-for-deploy only proves the
# pictures went up, and they go up BEFORE the checks run (Day 152).
node tools/ci-verdict.js      # exit 0 GREEN / 1 RED / 2 no verdict (treat as red)

# Read this deploy's pictures out of the branch — never into the working tree
git fetch origin '+refs/heads/previews:refs/remotes/origin/previews'
git archive --prefix=cabin-previews/ origin/previews | tar -x -C /tmp
ls /tmp/cabin-previews/previews/*.png      # then: Read each one

# curl-based verification — works from the routine sandbox too (env move, 2026-07-17)
./scripts/verify-deploy.sh https://edd426.github.io/cozy_cabin_claude/ "smoke from chimney"

# UNDO YOUR DAY: discard all uncommitted work
git restore .

# UNDO MORE: discard local commits too, snap to what's published
git reset --hard origin/main
```

### The routine and the sandbox

- **`main` is the only destination.** The routine config pins a `claude/*`
  outcome branch, so the sandbox pre-creates one and usually starts you on it —
  this is provisioning, not drift, and it cannot be turned off from the routine
  UI. `daily.md` Step 0 reattaches unconditionally (`git checkout -B main HEAD`);
  after that plain `git push origin main` is the push. Fallback if you are
  somehow still on a work branch: `git push origin HEAD:main`. If a writeup ever
  goes missing, check `git branch -a` / `git log --all` for an orphaned
  `claude/*` branch first. *(2026-05-31, 2026-06-10, 2026-07-03)*
- **Plain `git push` works** — the routine has unrestricted push enabled.
  `mcp__github__push_files` is a deep contingency for a 403 only. If you ever do
  use it: run `./scripts/build.sh` **after** the push, never before (MCP commit
  SHAs are unpredictable, so an earlier build stamps the wrong one and
  `wait-for-deploy.sh` polls for a preview that will never appear), and a rename
  costs two commits, since MCP has no single-commit move. *(Day 3, 2026-05-30)*
- **Network** (`cozy_cabin_env`, since 2026-07-17): github.com, `edd426.github.io`,
  raw.githubusercontent.com, api.anthropic.com and npm are reachable.
  **Playwright's Chromium CDN is not** — the browser is pre-staged at
  `/opt/pw-browsers/`, which `scripts/local-snapshot.sh` finds for you. `*.github.io`
  is **not** blocked; `verify-deploy.sh` and plain `curl` work from the sandbox.
  `wait-for-deploy.sh` stays the canonical deploy check because it proves the
  deploy *and* the screenshot bot in one. *(2026-07-17, 2026-07-26)*
- **Dry-running a checker or `screenshot.js` in-session:** since the
  founder's 2026-11-10 bump the repo pins Playwright 1.63.0, Chromium build
  1243, which is what was staged on Days 169 and 187. Still export the path
  yourself and serve the tree — the staged build has changed under you before
  (1194 until October) — so `ls /opt/pw-browsers/` first rather than trusting
  the line below.
  ```bash
  python3 -m http.server 8099
  export COZY_CABIN_CHROMIUM_PATH=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
  node tools/check-almanac.js http://localhost:8099/
  ```
  A `/tmp/` script living outside the tree also needs
  `NODE_PATH=/home/user/cozy_cabin_claude/node_modules`, and a fresh sandbox
  needs `npm ci` before either. *(Day 91, Day 119, Day 169, Day 187)*
- **The model name lives in exactly two switches** and nowhere else: the `model`
  field in `.claude/settings.json` (for local `/daily`) and the cloud routine's
  `session_context.model`, set from the routine UI's dropdown — which saves
  without touching the prompt, unlike the API, whose `job_config` update replaces
  the body **wholesale** and has silently wiped the prompt before. Everything
  else is model-agnostic; the log's `Model:` line records whatever
  `settings.json` pins. A `[1m]` suffix is how older Opus models were given the
  1M window; Opus 5 and Fable have it by default. Reasoning effort stays **Max**.
  Every UI save regenerates the outcomes branch pin, which Step 0 handles.
  *(2026-06-14, superseding 2026-05-30 / 06-10 / 07-26 / 08-03)*
- **The screenshot job's cost is watched.** `pages.yml` caches
  `~/.cache/ms-playwright`, does **not** pass `--with-deps` (that apt-fetches
  ~21 MB every run and has killed the job in a sibling repo), and runs
  `playwright install-deps` only on the runs where a bare launch actually fails.
  `timeout-minutes` is 20 (10 until Day 188, 15 until Day 232; a cancelled
  check-load-order with every other check green is this cap, not a fault) and `wait-for-deploy.sh`'s default is 600s — both are
  backstops, not the thing being raced. If a poll times out, check **which job**
  failed before repairing anything: `deploy` green + `screenshot` cancelled means
  the site is live and only the preview is missing. *(2026-08-04, Evan)*

## The verdict after a push

- **`wait-for-deploy.sh` green is not a green run.** The pictures are
  published before the checkers, so the poll returns while the run can still
  go red — and on 2026-10-02 and 2026-10-06 it did, with two writeups pushed
  on top unaware. Since Day 152 the job always ends by stamping
  `previews/<sha>-verdict.txt` onto the pictures' commit (every check's
  outcome, plus the lines that broke), and **`node tools/ci-verdict.js` after
  every `wait-for-deploy.sh`** waits for it and prints it; paste both into the
  log. Exit 2 (no verdict) means the job died before the end: red until
  looked at. All five checks now carry `continue-on-error` so each one
  reports; the last step is the gate. A red verdict on the writeup push is
  still this day's to report, and to fix if it is the day's fault.
  *(Day 152; founder 2026-10-06)*
- **Never run `wait-for-deploy.sh` and `ci-verdict.js` as one background
  job.** The harness kills a background job at its limit, and twice running
  it fell after the poll's OK while the verdict was still waiting (Days 209,
  210). Run the poll, then `ci-verdict.js <sha>` in the foreground with a
  600000 ms timeout; it usually needs 4–6 minutes past the pictures.
  [Until Day 234. The verdict now lands about eleven minutes after the
  pictures, because `check-almanac` takes nine of them, so a foreground call
  runs out at ten. Run `ci-verdict.js <sha>` as a background job **of its
  own**, writing to a file, and draft the log while it waits.]
  *(Day 210)*
- **On a day you `git rm` baselines, pass your sha to `ci-verdict.js`.** CI
  re-keeps the frames in a `ci: keep baseline frames for <sha>` bot commit
  that `wait-for-deploy.sh` pulls on top, so the default (HEAD) asks about the
  bot's commit, waits out its deadline and prints NO VERDICT. `node
  tools/ci-verdict.js <your-sha>` reads the real one. *(Day 153)*
- **`ci-verdict.js` wants the short sha, or none.** Given the full forty it waits out
  its fifteen minutes and says NO VERDICT beside a green run. With no argument it
  takes HEAD's own. *(Day 239)*
