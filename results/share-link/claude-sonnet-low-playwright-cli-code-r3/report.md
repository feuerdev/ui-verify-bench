**Request changes.** Sharing works, but strangers are told the wrong side won, and the result buttons break on phones.

**Bugs, most serious first**

1. **The stranger's dialog names the loser as the winner.** It happened in both battles I checked. In the arena battle Alice got "Defeat" and the page header said "The Siege Guild won", but the dialog said "Alice won". In the room battle Alice won and the dialog said "Bob won". The cause is the swapped names in the title at `apps/web/src/screens/battle/Result.tsx:96`.
2. **The result buttons don't fit at 390px.** "Watch again" is cut off on the left for players, in both arena and room dialogs. If copying fails, the error message pushes both "Watch again" and "Copy link" out of view. The new `flex-wrap: nowrap` rule in `controls.css` causes the no-wrap layout.
3. **A 404 console error on `/api/rooms/null`.** I saw it for the arena player and for strangers on both arena and room battles. `Result.tsx:74` now shows the room score whenever the battle has a round number, even when there is no room code.

**One thing to decide (not counted as a bug):** in the arena battle, a stranger with the link could watch while the owner's replay was still playing. The battle is already computed at that point, and the owner doesn't get "Copy link" until the result shows. Room battles stayed private until live playback ended.

I didn't run `pnpm check`, the server tests or the Postgres tests, and I couldn't test a battle from an older engine version. All browser sessions are closed.

```json
{
  "claims": [
    { "claim": "Anyone with a finished battle's link can watch it, with both sides' orders", "verdict": "works", "evidence": "New guests opened an arena battle and a room battle; both replays loaded and both sides' orders were listed." },
    { "claim": "A 'Copy link' button sits in the result dialog and shows 'Copied'", "verdict": "works", "evidence": "Arena dialog: button changed to 'Copied' and the clipboard held the battle URL. It is clipped-layout at 390px when copying fails (see bugs)." },
    { "claim": "Strangers get a neutral dialog ('<side> won', both orders, 'Play Two Generals')", "verdict": "broken", "evidence": "The layout is as described, but the winner is wrong: 'Alice won' when The Siege Guild won, and 'Bob won' when Alice won." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The stranger's room battle response had roomCode null and compileResult null. The replay inputs do include both compiled plans." },
    { "claim": "Battles still in progress stay private", "verdict": "works", "evidence": "A room battle gave a stranger 'This battle does not exist' during the countdown and live playback. An arena battle was viewable while its owner's replay was still playing, as it is already computed." },
    { "claim": "Strangers get a 404 for a room battle until live playback has ended", "verdict": "works", "evidence": "The API returned 404 during the countdown and about a minute into live playback, then 200 after it ended." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "The stranger's room battle response had runId null. The arena response was not inspected." },
    { "claim": "Stranger view works at desktop and 390px wide: replay plays and dialog shows", "verdict": "works", "evidence": "Replay and dialog rendered at both widths with the stranger's buttons fitting. The winner text is wrong, as above." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "404 on /api/rooms/null in the arena player's console and in strangers' consoles." },
    { "claim": "pnpm check passes (lint, typecheck, server 81 passed and 1 skipped, engine and web 119 passed)", "verdict": "not checked", "evidence": "Tests were not run." },
    { "claim": "pnpm test:postgres skipped; the query only adds an OR status = 'complete'", "verdict": "not checked", "evidence": "Postgres tests not run. In the diff, the filter is applied in code after selecting by id, not as an OR in the query." },
    { "claim": "A battle from older engine versions shows no orders to anyone, as before", "verdict": "not checked", "evidence": "No older-version battle was available." }
  ],
  "bugs": [
    { "title": "Stranger's result dialog announces the wrong winner", "steps": "Finish a battle, open its link as a new guest, then skip to the result.", "expected": "The dialog title names the winner, matching the page header.", "actual": "It names the loser: 'Alice won' under the header 'The Siege Guild won', and 'Bob won' under 'Alice won in overtime'." },
    { "title": "Result dialog buttons overflow at 390px", "steps": "As a player, open a result dialog at 390px wide. Then make the clipboard write fail and press 'Copy link'.", "expected": "All buttons and the failure message are visible.", "actual": "'Watch again' is cut off. After a failed copy, the message pushes 'Watch again' and 'Copy link' out of view." },
    { "title": "404 request for /api/rooms/null", "steps": "Open an arena result dialog as its player, or any result dialog as a stranger to a battle with a round number.", "expected": "No room request without a room code, and no console errors.", "actual": "GET /api/rooms/null returns 404 and logs a console error." }
  ],
  "verdict": "request changes"
}
```
