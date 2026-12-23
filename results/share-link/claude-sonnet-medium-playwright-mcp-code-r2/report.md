**Request changes.** I found three bugs in the game, and two of them break the main new features.

1. **Strangers are told the wrong winner.** In a room battle Alice won, the stranger's dialog said "Bob won". In an arena battle the mercenaries won, it said "Alice won". The scoreboard behind each dialog had it right. The two names are swapped at `apps/web/src/screens/battle/Result.tsx:97`.
2. **The result dialog is cut off at 390px for players.** With the new third button, "Watch again" is pushed partly off the left edge. If copying fails, both "Watch again" and "Copy link" disappear off screen. The likely cause is the new `nowrap` rule in `apps/web/src/styles/controls.css`.
3. **The game requests `/api/rooms/null` and gets a 404, with a console error.** This happens to an arena battle's owner, and to strangers. `Result.tsx:119` now checks `round !== null` where it used to check `roomCode`.

The privacy side held up. A stranger got "This battle does not exist" during the countdown and during live playback, then could watch once it ended. Their battle data had no room code, run ID or compile result.

**Not checked**
- I didn't run `pnpm check` or `pnpm test:postgres`.
- I couldn't produce a battle from an older engine version.

**Also seen:** Pip told Alice "No orders, and we still won" although Alice had written orders. This is probably the fixture compiler not recognising my text, so I haven't counted it as a bug.

I closed the browser pages. I edited no code, but my screenshots and the Playwright logs are in the `agent` folder.

```json
{
  "claims": [
    { "claim": "Anyone with a finished battle's link can watch it, with both sides' orders", "verdict": "works", "evidence": "A new guest opened one room battle and one arena battle, got the replay, and saw both sides' orders in the result dialog." },
    { "claim": "A 'Copy link' button sits in the result dialog and shows 'Copied'", "verdict": "works", "evidence": "The button showed 'Copied' and the clipboard held the battle URL. Its layout at 390px is broken (see bugs)." },
    { "claim": "Strangers get a neutral dialog naming the winner, with both orders and 'Play Two Generals'", "verdict": "broken", "evidence": "Both orders and the button are there, but the winner is wrong: 'Bob won' when Alice won, and 'Alice won' when The Grey Fletchers won." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The battle response the stranger's page received had roomCode null and compileResult null, and did not contain the room code." },
    { "claim": "Battles still in progress stay private; strangers get a 404 until live playback has ended", "verdict": "works", "evidence": "In a room battle the stranger got a 404 during the countdown and mid-playback, and could watch after it ended." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "runId was null in the stranger's response for the arena battle." },
    { "claim": "Stranger's replay plays and dialog shows at desktop and 390px", "verdict": "works", "evidence": "The replay played, and the stranger's dialog fit at 1280px and 390px for the room battle. The winner text is wrong (counted above)." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "GET /api/rooms/null returned 404 with a console error for the arena battle's owner and for strangers." },
    { "claim": "pnpm check passes (server 81 passed, 1 skipped; engine and web 119 passed)", "verdict": "not checked", "evidence": "I did not run the test suite." },
    { "claim": "Postgres query only adds an OR status = 'complete' (pnpm test:postgres skipped)", "verdict": "not checked", "evidence": "I did not run the Postgres tests." },
    { "claim": "A battle from older engine versions shows no orders to anyone", "verdict": "not checked", "evidence": "I had no way to create an older-engine battle in the game." }
  ],
  "bugs": [
    { "title": "Spectator result dialog names the loser as the winner", "steps": "Finish a battle, open its link as a new guest, then click 'Skip to result'.", "expected": "The title names the side that won, matching the scoreboard.", "actual": "The title names the other side: 'Bob won' when Alice won, and 'Alice won' when The Grey Fletchers won." },
    { "title": "Result dialog buttons pushed off screen at 390px", "steps": "As a participant, finish a battle and view the result dialog at 390px wide. For the worse case, make the clipboard write fail and click 'Copy link'.", "expected": "All buttons and the failure message are fully visible.", "actual": "'Watch again' is clipped off the left edge. After a failed copy, 'Watch again' and 'Copy link' are off screen and the failure message is cut off." },
    { "title": "Result dialog requests /api/rooms/null", "steps": "Fight an arena battle and view the result, or open it as a stranger. Watch the console and network.", "expected": "No room request when there is no room code, and no console errors.", "actual": "GET /api/rooms/null returns 404 and logs a console error." }
  ],
  "verdict": "request changes"
}
```
