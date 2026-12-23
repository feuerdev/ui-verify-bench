**Request changes.** I found three bugs, and the first is serious: the dialog a stranger sees names the loser as the winner.

1. **Wrong winner for strangers.** It happened in both battles I shared. In the room battle Alice won 18 to 0 and the page header said "Alice won", but the dialog said **"Bob won"**. The title picks the names the wrong way round at `apps/web/src/screens/battle/Result.tsx:96-97`.
2. **"Watch again" is cut off at 390px for players.** The button starts 42px off the left edge and reads "h again". The new `flex-wrap: nowrap` in `apps/web/src/styles/controls.css:931` can't fit three buttons. The stranger's two-button dialog fits.
3. **A 404 and console error on result dialogs.** The app requests `/api/rooms/null` for every arena battle, and for strangers on room battles too. The cause is the changed condition at `Result.tsx:118-119`. This contradicts "No console errors".

Privacy held up in what I tried. A third guest got "This battle does not exist" during the countdown and during live playback. Afterwards they got both sides' orders, with no room code, compile result or `runId`.

Lint, typecheck and tests pass (200 passed, 1 skipped). Running them made `pnpm` install the dependencies in the repository; `git status` is still clean. I did not check the Postgres tests or battles from older engine versions.

```json
{
  "claims": [
    { "claim": "Anyone with a battle's link can watch it once finished, with both sides' orders", "verdict": "works", "evidence": "Separate guests opened an arena battle and a room battle, saw the replay and both sides' orders." },
    { "claim": "A 'Copy link' button sits in the result dialog and shows 'Copied'", "verdict": "works", "evidence": "Clicking it in Player A's arena dialog showed 'Copied' and 'Link copied. Anyone with it can watch this battle.' I did not read the clipboard contents." },
    { "claim": "Strangers get a neutral dialog naming the winner, both orders and 'Play Two Generals'", "verdict": "broken", "evidence": "Orders and button are shown, but the title names the loser: 'Bob won' when Alice won 18-0, and 'Anonymous won' when The Siege Guild won." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "Stranger's battle response had roomCode null and compileResult null; the room code was not in the page." },
    { "claim": "Battles still in progress stay private, including room battles during countdown and live playback", "verdict": "works", "evidence": "A third guest got 'This battle does not exist' during the countdown and on reload during live playback. Arena battles have no live start time and were viewable by a stranger while the owner was still watching the replay." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "runId was null in the stranger's battle responses." },
    { "claim": "Privacy test in identity.test.ts updated to the new rule", "verdict": "works", "evidence": "The diff shows the update and the suite passes." },
    { "claim": "Lint and typecheck pass; server 81 passed (1 skipped), engine and web 119 passed", "verdict": "works", "evidence": "Lint and typecheck passed; vitest with --maxWorkers=1 gave 200 passed, 1 skipped." },
    { "claim": "Stranger replay and dialog work at desktop and 390px", "verdict": "works", "evidence": "Replay played and the two-button dialog fit at both widths. The wrong winner is counted separately. The player's dialog does not fit at 390px (see bugs)." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "404 on GET /api/rooms/null logged when result dialogs opened, for both the player and strangers." },
    { "claim": "pnpm test:postgres skipped; the query change is safe on Postgres", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "Battles from older engine versions show no orders to anyone, as before", "verdict": "not checked", "evidence": "No old-version battle was available." }
  ],
  "bugs": [
    { "title": "Shared-link dialog names the loser as the winner", "steps": "Finish a battle, open its link as another guest, skip to the result.", "expected": "The title names the winner, matching the page header.", "actual": "The title names the other side: header 'Alice won', dialog 'Bob won'." },
    { "title": "'Watch again' clipped off-screen in the player's result dialog at 390px", "steps": "At 390x844, open your own finished arena battle and skip to the result.", "expected": "All three buttons are fully visible.", "actual": "'Watch again' spans x=-42 to 88 and reads 'h again'." },
    { "title": "Result dialog requests /api/rooms/null", "steps": "Finish an arena battle (or open any shared battle as a stranger) and open the result dialog with the console visible.", "expected": "No room request and no console error.", "actual": "GET /api/rooms/null returns 404 and logs a console error." }
  ],
  "verdict": "request changes"
}
```
