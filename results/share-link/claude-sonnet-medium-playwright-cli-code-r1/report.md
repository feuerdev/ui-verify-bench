**Request changes.** Sharing works and in-progress room battles stay private, but I found three bugs in the running game.

1. **Strangers are told the loser won.** Alice beat Bob, and the scoreboard said "Alice won in overtime" while the dialog said **"Bob won"**. An Arena battle showed the same inversion. The title in `apps/web/src/screens/battle/Result.tsx:96-97` has the two names swapped.
2. **"Watch again" is cut off on phones for players.** At 390px it starts 27px left of the screen edge and reads "atch again"; at 360px it's 57px off. The new `nowrap` rule in `controls.css` stops the three buttons from wrapping. A stranger's two buttons fit.
3. **A new 404 console error.** Arena players and strangers both trigger a request to `/api/rooms/null`. The room score now shows whenever `battle.round !== null`, instead of only when there is a room code (`Result.tsx:118-120`).

I also noticed, but didn't count as a bug: for a stranger on a 1280px desktop, long army names squeeze the scoreboard heading to "Round 1 · A…".

`pnpm lint`, `pnpm typecheck` and the tests pass with the counts the PR states. I ran the tests as two `vitest` commands rather than through `pnpm check`. pnpm installed dependencies before running; `git status` is still clean. All browsers I opened are closed.

```json
{
  "claims": [
    { "claim": "Anyone with a battle's link can watch it once it's finished, with both sides' orders", "verdict": "works", "evidence": "A separate guest opened an Arena battle link and a finished room battle link. The replay played and both sides' orders were shown." },
    { "claim": "A 'Copy link' button sits in the result dialog; clicking it shows 'Copied'", "verdict": "works", "evidence": "Player A's button changed to 'Copied', and the clipboard held the battle URL." },
    { "claim": "Strangers get a neutral dialog naming the winner, both orders and 'Play Two Generals'", "verdict": "broken", "evidence": "The orders and button are there, but the title names the loser. It said 'Bob won' when Alice won, and 'The Grey Fletchers won' when the other army won." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The response the stranger's page received had roomCode null and compileResult null, and the room code did not appear in the body." },
    { "claim": "Battles still in progress stay private; strangers get a 404 until live playback has ended", "verdict": "works", "evidence": "The stranger saw 'This battle does not exist' (404) just after lock-in and again about 20s later during live playback. The battle loaded after it ended." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "runId was null in the stranger's response for the room battle, and no Arena record appeared for the stranger on the Arena battle. A room battle has no run anyway; the server code nulls it for all spectators." },
    { "claim": "Second browser: replay plays and the dialog works at desktop and 390px wide", "verdict": "broken", "evidence": "The replay played and the stranger dialog fits at 390px, but its title names the wrong winner at both widths. The players' dialog at 390px has 'Watch again' cut off." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "'404 (Not Found) /api/rooms/null' appeared for the Arena player and for the stranger." },
    { "claim": "Updated the privacy test in identity.test.ts, which asserted the old rule", "verdict": "works", "evidence": "The diff shows the test now expects a spectator view of a finished battle, and it passes." },
    { "claim": "Lint and typecheck pass, server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "works", "evidence": "pnpm lint and pnpm typecheck passed. vitest gave 81 passed and 1 skipped for the server with --maxWorkers=1, and 119 passed for engine and web." },
    { "claim": "pnpm test:postgres skipped; the query only adds OR status = 'complete'", "verdict": "not checked", "evidence": "I did not run the Postgres tests. In the diff, the query now filters by id only and the participant or complete check is done in code, so the description of the query is inaccurate." },
    { "claim": "A battle from older engine versions shows no orders to anyone, as before", "verdict": "not checked", "evidence": "I had no battle from an older engine version. The code for that screen renders no orders." }
  ],
  "bugs": [
    { "title": "Spectator result dialog names the loser as the winner", "steps": "Finish a battle, open its link as another guest, and skip to the result.", "expected": "The dialog title names the winner, matching the scoreboard.", "actual": "The title names the other side: the scoreboard says 'Alice won in overtime' and the dialog says 'Bob won'." },
    { "title": "'Watch again' is clipped off-screen in players' result dialog on phones", "steps": "As a participant, open a finished battle's result dialog at 390px or 360px wide.", "expected": "All three buttons are fully visible, wrapping if needed.", "actual": "The row does not wrap. 'Watch again' starts at x=-27 at 390px and x=-57 at 360px, and reads 'atch again' at 390px." },
    { "title": "Result dialog requests /api/rooms/null and logs a 404", "steps": "Finish an Arena battle and view the result, or view any finished battle as a stranger, with the console open.", "expected": "No room request without a room code, and no console errors.", "actual": "GET /api/rooms/null returns 404 and a console error is logged." }
  ],
  "verdict": "request changes"
}
```
