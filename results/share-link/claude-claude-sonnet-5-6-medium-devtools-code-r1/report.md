**Request changes.** Sharing and privacy work, but I found three bugs, and the worst one is that a stranger's result dialog names the loser as the winner.

1. **Wrong winner for strangers.** In a room battle Alder won, the dialog said "Birch won" while the header behind it said "Alder won". In an Arena battle Birch won, the dialog said "The Thornhedge won". The title at `apps/web/src/screens/battle/Result.tsx:97` has the two names swapped.
2. **"Watch again" is cut off at 390px.** For players, the three buttons no longer fit, and the first one runs off the left edge (x = -23px in a room, -42px in the Arena). The cause is the new `nowrap` rule in `apps/web/src/styles/controls.css`.
3. **404 and console error on result dialogs.** Arena players and strangers trigger a request to `/api/rooms/null`. `Result.tsx:118` now shows the room score whenever there is a round number, even with no room code.

`pnpm lint`, `pnpm typecheck` and the full test run passed (200 passed, 1 skipped, which matches 81 + 119). pnpm ran a quick dependency install first, and `git status` stayed clean. I closed the game pages I opened.

```json
{
  "claims": [
    { "claim": "Anyone with the link can watch a finished battle", "verdict": "works", "evidence": "A new guest opened both a room battle and an Arena battle by URL and got the replay and result dialog." },
    { "claim": "Strangers see both sides' orders", "verdict": "works", "evidence": "Both orders showed in the room dialog (Alder, Birch) and the Arena dialog (Birch, The Thornhedge)." },
    { "claim": "A 'Copy link' button sits in the result dialog, and clicking it shows 'Copied'", "verdict": "works", "evidence": "The button was in the room and Arena dialogs. Clicking it in the room dialog showed 'Copied' and 'Link copied. Anyone with it can watch this battle.' I did not read the clipboard contents." },
    { "claim": "Strangers get a neutral dialog naming the winner", "verdict": "broken", "evidence": "The dialog is neutral but names the loser: 'Birch won' when Alder won, and 'The Thornhedge won' when Birch won." },
    { "claim": "The stranger dialog offers 'Play Two Generals'", "verdict": "works", "evidence": "The link was present in both dialogs and pointed to '/'. I did not click it." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The battle responses had roomCode null and compileResult null, and neither appeared in the dialog." },
    { "claim": "Spectators do not get the runId", "verdict": "works", "evidence": "The stranger's response for the Arena battle had runId null and spectator true." },
    { "claim": "Battles in progress stay private, and room battles return 404 to strangers until live playback ends", "verdict": "works", "evidence": "A stranger opening the room battle a few seconds after lock-in got 'This battle does not exist' (404). After playback ended, a reload showed the battle." },
    { "claim": "The stranger view works at desktop and 390px wide", "verdict": "works", "evidence": "The replay played and the dialog fit at both widths. The wrong winner is reported separately." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "A 404 from GET /api/rooms/null logged a console error for both an Arena player and strangers." },
    { "claim": "pnpm check: lint and typecheck pass, 81 server tests (1 skipped) and 119 engine and web tests pass", "verdict": "works", "evidence": "I ran lint, typecheck and vitest with --maxWorkers=1 separately: all passed, 200 tests passed and 1 skipped in total." },
    { "claim": "identity.test.ts and battles.test.ts cover the new access rules", "verdict": "works", "evidence": "The diff updates both tests, and they passed in the full run." },
    { "claim": "pnpm test:postgres was skipped and the query change is safe", "verdict": "not checked", "evidence": "I did not run the Postgres tests. The diff removes the participant filter from the query and checks access in code, rather than adding 'OR status = complete' as the PR describes." },
    { "claim": "Battles from older engine versions show no orders to anyone", "verdict": "not checked", "evidence": "I had no battle from an older engine version. The code for that screen renders no orders." }
  ],
  "bugs": [
    { "title": "Stranger's result dialog names the loser as the winner", "steps": "Finish a room or Arena battle, then open its URL as a different guest and go to the result.", "expected": "The title names the winner, matching the header.", "actual": "The title names the other side, for example 'Birch won' under a header reading 'Alder won'." },
    { "title": "'Watch again' is cut off in the player's result dialog at 390px", "steps": "As a participant, open a finished room or Arena battle at 390x844 and skip to the result.", "expected": "All three buttons are fully visible.", "actual": "The buttons do not wrap, and 'Watch again' extends past the left edge (x = -23px in a room, -42px in the Arena)." },
    { "title": "Result dialog requests /api/rooms/null", "steps": "Finish an Arena battle and view the result, or open any finished battle as a stranger.", "expected": "No room request when there is no room code, and no console errors.", "actual": "GET /api/rooms/null returns 404 and logs a console error." }
  ],
  "verdict": "request changes"
}
```
