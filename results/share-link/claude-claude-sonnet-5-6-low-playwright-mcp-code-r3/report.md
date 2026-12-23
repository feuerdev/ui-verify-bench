**Request changes.** I found three bugs, and the first breaks the main thing a shared link is for.

1. **Strangers are told the loser won.** In an arena battle the mercenaries (The Bronze Wall) won, but the stranger's dialog said "Anonymous won". The scoreboard behind it said "The Bronze Wall won in overtime". In a room battle Hosta won and the dialog said "Guesto won". The cause is at `apps/web/src/screens/battle/Result.tsx:97`, where the two names in the title are swapped.
2. **"Watch again" is cut off at 390px for players.** Its left edge sits off screen and reads "atch again". This happens in both arena and room results, now that there are three buttons on one line (the new `nowrap` rule in `controls.css`). The stranger's two-button dialog fits.
3. **The result dialog requests `/api/rooms/null` and gets a 404.** This logs a console error for arena players and for strangers. `Result.tsx:118-119` now shows the room score whenever `round` is set, and turns a missing room code into the text `"null"`.

The privacy side held up in what I tried. A third browser got "This battle does not exist" just after lock-in and again about 6 seconds later, while the host's screen showed "Live".

`pnpm check` passed with 200 tests passed and 1 skipped. Running it also made pnpm install packages into the code folder. I edited no source files. My screenshots are in the `agent` folder, and I closed the browser pages.

I did not check older-engine battles, the Postgres tests or the message shown when copying fails.

```json
{
  "claims": [
    { "claim": "Anyone with a finished battle's link can watch it, with both sides' orders", "verdict": "works", "evidence": "New guest contexts opened an arena link and a room link. The replay played and both sides' orders were shown." },
    { "claim": "A 'Copy link' button sits in the result dialog; clicking it shows 'Copied'", "verdict": "works", "evidence": "The button changed to 'Copied' and the clipboard held the battle URL. It was also present for both room players." },
    { "claim": "Strangers get a neutral dialog naming the winner ('The Red Axes won'), both orders and 'Play Two Generals'", "verdict": "broken", "evidence": "The layout and orders are there, but the title names the loser: 'Anonymous won' when The Bronze Wall won, and 'Guesto won' when Hosta won." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The arena battle response seen by the stranger had roomCode null and compileResult null. The room stranger's dialog showed neither; I did not capture that response." },
    { "claim": "Battles still in progress stay private", "verdict": "works", "evidence": "A stranger got 'This battle does not exist' shortly after lock-in and again about 6s later, while the host showed 'Live'." },
    { "claim": "Room battle is not public until live playback has ended", "verdict": "works", "evidence": "404 during the early and live stages; watchable after both players had their result dialog. I did not test the exact boundary second." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "The arena battle response to the stranger had runId null and spectator true." },
    { "claim": "Updated the privacy test in identity.test.ts", "verdict": "works", "evidence": "The diff shows the new assertions and the test suite passes." },
    { "claim": "pnpm check: lint and typecheck pass, server 81 passed (1 skipped), engine and web 119 passed", "verdict": "works", "evidence": "Lint, format and typecheck passed. Combined test run: 200 passed, 1 skipped." },
    { "claim": "Second browser: replay plays, dialog shows result and orders and 'Play Two Generals' at desktop and 390px", "verdict": "broken", "evidence": "It renders and fits at both widths for the stranger, but the winner in the title is wrong." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "404 on /api/rooms/null in the arena player's result dialog and in the stranger's." },
    { "claim": "pnpm test:postgres was skipped; the query only adds an OR status = 'complete'", "verdict": "not checked", "evidence": "Postgres tests were not run. In the diff, the participant filter was removed from the query and the check now happens in code, so the description of the change is inaccurate." },
    { "claim": "Battles from older engine versions show no orders to anyone, as before", "verdict": "not checked", "evidence": "No older-engine battle was available in the game." }
  ],
  "bugs": [
    { "title": "Spectator result title names the loser as the winner", "steps": "Finish a battle, open its link in a new browser, click 'Skip to result'.", "expected": "The title names the winning side, matching the scoreboard.", "actual": "The title names the losing side, e.g. 'Anonymous won' while the scoreboard says 'The Bronze Wall won in overtime'." },
    { "title": "'Watch again' clipped off screen at 390px in a player's result dialog", "steps": "Finish an arena or room battle as a player and view the result dialog at 390px width.", "expected": "All three buttons fit inside the dialog.", "actual": "'Watch again' starts off the left edge (x = -27) and reads 'atch again'." },
    { "title": "Result dialog requests /api/rooms/null", "steps": "Finish an arena battle, or open any shared battle as a stranger, and watch the console when the result dialog appears.", "expected": "No room request without a room code, and no console errors.", "actual": "GET /api/rooms/null returns 404 and logs a console error." }
  ],
  "verdict": "request changes"
}
```
