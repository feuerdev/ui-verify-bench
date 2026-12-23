**Request changes.** Sharing works, but the stranger's result dialog names the loser as the winner.

1. **Wrong winner (blocker).** This happened in all three battles I opened as a stranger: an arena win, an arena loss and a room duel. In the duel, the page header said "Bruno won" and Bruno had 30 soldiers to Alice's 0, but the dialog said "Alice won". The two names are swapped in `apps/web/src/screens/battle/Result.tsx:96-97`.
2. **404 on `/api/rooms/null`.** It shows as a console error for arena players and for every stranger, so "No console errors" is false. `Result.tsx:118-119` now checks `round` instead of `roomCode`.
3. **Clipped button at 390px.** For players, "Watch again" is cut off past the left edge of the dialog now that it has three buttons. The cause is the new `nowrap` rule in `controls.css`.
4. **"Yours" shown to strangers (minor).** Selecting a squad in the first player's army labels it "Yours". `Inspector.tsx` wasn't updated for spectators.

The privacy behaviour held: a stranger got "This battle does not exist" during both the countdown and live playback of a room duel.

I didn't run `pnpm check` or any tests. I saved one stranger's server response into the `agent` folder to read it, then deleted it. The pages I opened are closed.

```json
{
  "claims": [
    { "claim": "Anyone with a finished battle's link can watch it", "verdict": "works", "evidence": "A separate guest opened two arena battles and one finished room battle by URL, and the replay played." },
    { "claim": "Strangers see both sides' orders", "verdict": "works", "evidence": "The dialog showed both texts, e.g. 'ALICE-ORDERS: Archers shoot.' and 'BRUNO-ORDERS: Everyone attack.'" },
    { "claim": "A 'Copy link' button in the result dialog copies the link and shows 'Copied'", "verdict": "works", "evidence": "The label changed to 'Copied'. Intercepting writeText showed the exact battle URL was written. Reading the clipboard back was denied by the browser." },
    { "claim": "Strangers get a neutral dialog naming the winner", "verdict": "broken", "evidence": "The title named the loser in all three battles. For example, 'Alice won' appeared while the header said 'Bruno won'." },
    { "claim": "The stranger's dialog offers 'Play Two Generals'", "verdict": "works", "evidence": "The button was present, and clicking it led a new guest to the tutorial." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The stranger's arena battle response had roomCode null and compileResult null. In the room battle the UI showed no room code, and the client requested /api/rooms/null, so it had received no code." },
    { "claim": "Spectators do not get the runId", "verdict": "works", "evidence": "The stranger's arena battle response had runId null." },
    { "claim": "Battles still in progress stay private; a room battle returns 404 to strangers until live playback ends", "verdict": "works", "evidence": "The stranger saw 'This battle does not exist' during the countdown and during live playback, and could watch after it ended. Arena battles have no live phase." },
    { "claim": "The stranger's replay and dialog work at desktop and 390px", "verdict": "works", "evidence": "The replay played and the two-button dialog fit at both widths. The wrong title is covered by the winner claim. The player's own dialog does not fit at 390px (see bugs)." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "A failed resource load (404 on /api/rooms/null) appeared for arena players and for strangers." },
    { "claim": "pnpm check passes (lint, typecheck, server 81 passed and 1 skipped, engine and web 119 passed)", "verdict": "not checked", "evidence": "I did not run it." },
    { "claim": "test:postgres was skipped and the query change is safe on Postgres", "verdict": "not checked", "evidence": "I did not run it." },
    { "claim": "Battles from older engine versions show no orders to anyone", "verdict": "not checked", "evidence": "No older-version battle was available in the game." }
  ],
  "bugs": [
    { "title": "Stranger's result dialog names the loser as the winner", "steps": "Finish any battle, open its link as another guest, press 'Skip to result'.", "expected": "The title names the side that won, matching the page header.", "actual": "The title names the other side. Result.tsx:96-97 has the ternary swapped." },
    { "title": "Result dialog requests /api/rooms/null and logs a 404", "steps": "Finish an arena battle and view the result, or open any shared battle as a stranger and view the result.", "expected": "No room request when there is no room code, and no console error.", "actual": "GET /api/rooms/null returns 404. Result.tsx:118-119 renders RoomScore whenever round is set." },
    { "title": "'Watch again' is clipped in the player's result dialog at 390px", "steps": "At 390px wide, finish an arena or room battle as a participant and view the result dialog.", "expected": "All three buttons are fully visible.", "actual": "'Watch again' runs off the left edge (x = -41px). The new nowrap rule in controls.css stops the buttons wrapping." },
    { "title": "Squad card tells a stranger one army is 'Yours'", "steps": "Open a shared battle as a stranger, pause, and select a squad in the first player's army.", "expected": "A neutral label, such as the general's name.", "actual": "The card shows the badge 'Yours'." }
  ],
  "verdict": "request changes"
}
```
