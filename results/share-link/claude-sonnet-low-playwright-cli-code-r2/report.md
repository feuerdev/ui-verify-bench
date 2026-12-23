**Request changes.** Sharing and privacy behave as described, but I found three bugs. The worst is that strangers see the wrong winner.

1. **The stranger's dialog names the loser.** It happened in both battles I watched as a stranger, one room and one Arena. The page header read "Alice won on a tiebreak" above a "Bob won" dialog, and "The Siege Guild won" above an "Alice won" dialog. The cause is the swapped names in the title expression in `apps/web/src/screens/battle/Result.tsx:96`.
2. **The console shows a 404.** The result dialog requests `/api/rooms/null`. It happened for the stranger on both battles, and for the player on their own Arena battle. `Result.tsx:118` now renders the room score whenever there is a round number, even without a room code.
3. **The player's result buttons are cut off at 390px.** "Watch again" runs off the left edge of the dialog, showing "Watch again" clipped in the room battle and "h again" in Arena. The new `nowrap` rule in `controls.css` together with the third button is the likely cause.

A smaller point, not filed as a bug: on the stranger's desktop view, the header result was truncated to "Round 1 · Ali..." in the room battle.

I did not run `pnpm check` or the Postgres tests, and I had no battle from an older engine version. I edited no repository files; screenshots and a small setup script are in my `agent` folder. All browsers are closed.

```json
{
  "claims": [
    { "claim": "Anyone with a finished battle's link can watch it with both sides' orders", "verdict": "works", "evidence": "A third browser opened finished room and Arena battles, saw both sides' orders, and could use Watch again." },
    { "claim": "Result dialog has Copy link; clicking shows Copied", "verdict": "works", "evidence": "The button showed 'Copied' and the clipboard held the battle URL." },
    { "claim": "Strangers get a neutral dialog naming the winner, both orders and Play Two Generals", "verdict": "broken", "evidence": "The dialog has both orders and the button, but names the loser: 'Bob won' when Alice won, 'Alice won' when The Siege Guild won." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The response the stranger's page received had roomCode null and compileResult null." },
    { "claim": "Stranger view works at desktop and 390px", "verdict": "works", "evidence": "The stranger's dialog fit at both widths. The wrong winner is reported separately." },
    { "claim": "Battles in progress stay private; a room battle is 404 until live playback ends", "verdict": "works", "evidence": "'This battle does not exist' during the round 1 countdown and about 20s into round 2's live playback. Visible after round 1 ended." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "runId was null in the stranger's response for the room battle. A room battle may have no runId anyway, and I did not inspect the Arena response." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "404 on /api/rooms/null in the stranger's dialog and in the player's Arena result." },
    { "claim": "pnpm check passes (lint, typecheck, tests)", "verdict": "not checked", "evidence": "Not run; I verified in the game." },
    { "claim": "pnpm test:postgres skipped; the query only adds an OR status = 'complete'", "verdict": "not checked", "evidence": "Postgres not run. In the diff, the participant filter moved from SQL into code rather than adding an OR." },
    { "claim": "Battles from older engine versions show no orders to anyone", "verdict": "not checked", "evidence": "No such battle was available." }
  ],
  "bugs": [
    { "title": "Stranger's result dialog names the loser as winner", "steps": "Finish a battle, open its link in a new browser, wait for the result.", "expected": "The dialog names the winner, matching the header.", "actual": "Header 'Alice won on a tiebreak', dialog 'Bob won'. Header 'The Siege Guild won', dialog 'Alice won'." },
    { "title": "Result dialog requests /api/rooms/null and gets 404", "steps": "Finish an Arena battle, or open any finished room or Arena battle as a stranger, with the console open.", "expected": "No room request without a room code, and no console errors.", "actual": "GET /api/rooms/null returns 404." },
    { "title": "Player's result dialog buttons clipped at 390px", "steps": "As a player, open a result dialog at 390x844, in a room or Arena battle.", "expected": "Watch again, Copy link and the continue button all fit inside the dialog.", "actual": "Watch again is cut off past the dialog's left edge." }
  ],
  "verdict": "request changes"
}
```
