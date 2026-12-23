**Request changes.** Sharing works, but strangers are told the wrong side won, and I found four other bugs.

1. **Wrong winner for strangers (most serious).** Alice beat Bruno, and the stranger's dialog said "Bruno won". In an Arena battle The Red Axes beat Alice, and it said "Alice won". The top line behind the dialog was right both times. The two names are swapped in the title at `apps/web/src/screens/battle/Result.tsx:97`.
2. **Result dialog clipped at 390px.** For a player, adding "Copy link" pushes "Watch again" off the left edge of the dialog. The new `flex-wrap: nowrap` rule in `controls.css` causes this.
3. **Console error for strangers.** Every room or Arena battle I opened as a stranger and watched to the result requested `/api/rooms/null` and got a 404. The cause is `Result.tsx:118-119`.
4. **Strangers see "Yours" on squads.** Alice's squad card is tagged "Yours", and an enemy's target reads "your Cavalry 2".
5. **A copied link can be dead at first.** With "Watch on my own", a player reaches "Copy link" while the live battle is still running. The dialog says anyone with the link can watch, but a stranger got "This battle does not exist" about 3 seconds later. It worked after a reload about 20 seconds later.

Lint and typecheck pass, and the full test run gave 200 passed, 1 skipped. Running those made pnpm install dependencies in the repository first; `git status` stayed clean, and I edited no files. All browser sessions are closed.

```json
{
  "claims": [
    { "claim": "Anyone with a battle's link can watch it once it's finished, with both sides' orders", "verdict": "works", "evidence": "A new guest opened room and Arena battle links; the replay played and both orders were shown. The winner title is wrong (see bugs)." },
    { "claim": "A 'Copy link' button sits in the result dialog; clicking it shows 'Copied'", "verdict": "works", "evidence": "The button showed 'Copied' and the clipboard held the battle URL. See the bugs for the 390px layout and early copying." },
    { "claim": "Strangers get a neutral dialog ('The Red Axes won', both orders, 'Play Two Generals')", "verdict": "broken", "evidence": "Both orders and 'Play Two Generals' appear (the link led to /tutorial), but when The Red Axes won the title said 'Alice won'." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The battle response the stranger's page received had roomCode null and compileResult null. The replay inputs, including both armies, are still sent." },
    { "claim": "Battles still in progress stay private", "verdict": "works", "evidence": "A stranger got 'This battle does not exist' while two room battles were in their countdown or live playback." },
    { "claim": "Updated the privacy test in identity.test.ts", "verdict": "works", "evidence": "The diff changes the test to expect a spectator view, and the test run passed." },
    { "claim": "pnpm check: lint and typecheck pass, server 81 passed (1 skipped), engine and web 119 passed", "verdict": "works", "evidence": "I ran lint, typecheck and vitest (maxWorkers=1) separately: lint and typecheck passed, 200 tests passed, 1 skipped." },
    { "claim": "A second browser sees the replay and dialog at desktop and 390px wide", "verdict": "works", "evidence": "The stranger's dialog fit at 1280px and 390px and the replay played. The title text is wrong, and the player's own dialog is clipped at 390px." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "404 on /api/rooms/null in the stranger's console." },
    { "claim": "Room battle is not public during countdown or live playback; strangers get 404 until it ends", "verdict": "works", "evidence": "404 during the countdown or live playback, and the battle was visible afterwards." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "runId was null in the spectator's response for an Arena battle." },
    { "claim": "pnpm test:postgres was skipped; the query only adds an OR status = 'complete'", "verdict": "not checked", "evidence": "I did not run the Postgres tests. In the diff, the participant filter moved from SQL into code rather than adding an OR to the query." },
    { "claim": "A battle from older engine versions shows no orders to anyone, as before", "verdict": "not checked", "evidence": "I had no older-engine battle. The code for that screen renders no orders." }
  ],
  "bugs": [
    { "title": "Stranger's result dialog names the loser as winner", "steps": "Finish a battle, open its link as a new guest and wait for the result dialog.", "expected": "The title names the winner, matching the top line.", "actual": "Alice beat Bruno: 'Bruno won'. The Red Axes beat Alice: 'Alice won'." },
    { "title": "Player's result dialog buttons clipped at 390px", "steps": "As a player in a room battle, view the result dialog at 390x844.", "expected": "All three buttons fit inside the dialog.", "actual": "'Watch again' starts at x = -8 and is cut off by the dialog edge." },
    { "title": "Spectator view requests /api/rooms/null", "steps": "Open a finished room or Arena battle as a stranger and watch to the result.", "expected": "No room request and no console errors.", "actual": "GET /api/rooms/null returns 404 and logs a console error." },
    { "title": "Spectator sees squads labelled as their own", "steps": "As a stranger, click Watch again, pause, and click squads on the field.", "expected": "Neutral labels using the generals' names.", "actual": "Alice's squad is tagged 'Yours', and an enemy's target reads 'your Cavalry 2'." },
    { "title": "Link copied before live playback ends shows 'does not exist'", "steps": "In a room battle click 'Watch on my own', 'Skip to result', then 'Copy link', and open the link as a stranger straight away.", "expected": "The link works, or the player or stranger is told it becomes available when the battle ends.", "actual": "The player is told anyone with the link can watch, but the stranger gets 'This battle does not exist' until playback ends and they reload." }
  ],
  "verdict": "request changes"
}
```
