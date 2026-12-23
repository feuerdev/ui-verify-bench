**Request changes.** Sharing and privacy mostly work, but strangers are told the wrong side won, and I found three other bugs.

I tested one Arena battle and one friend-room battle, with separate guests as Alice, Bob and a stranger.

**Bugs, worst first**

1. **Strangers see the wrong winner.** The result dialog says "Alice won" when Alice lost, while the header behind it names the real winner. It happened in both battles. The cause is a swapped ternary at `apps/web/src/screens/battle/Result.tsx:97`.
2. **"Watch again" is cut off at 390px for players.** With three buttons on one line, its left edge is off screen. This comes from the new `nowrap` rule in `controls.css`.
3. **A 404 console error on the result dialog.** The app requests `/api/rooms/null` for strangers in both battle types, and for the player in an Arena battle. The score line now renders whenever `round` is set, even with no room code (`Result.tsx:118`).
4. **Strangers are treated as one of the players in squad cards.** The cards show "Yours", "Enemy" and "Target: your Shield Infantry 1" (`Inspector.tsx`).

`pnpm check` passed: lint, typecheck, and 200 tests with 1 skipped, which matches the PR's 81 + 119. None of the four bugs is caught by it.

**About "read only":** running `pnpm check` also installed dependencies into the repository's `node_modules`. `git status` stayed clean. I saved screenshots in the `agent` folder and closed all the browser pages.

```json
{
  "claims": [
    { "claim": "Anyone with the link can watch a finished battle, with both sides' orders", "verdict": "works", "evidence": "A separate guest opened an Arena link and a room link; the replay loaded and both sides' orders showed." },
    { "claim": "A 'Copy link' button sits in the result dialog; clicking shows 'Copied'", "verdict": "works", "evidence": "Showed 'Copied' for the Arena player and both room players. In the Arena case the clipboard held the battle URL. The copy-failure message was not checked." },
    { "claim": "Strangers get a neutral dialog ('The Red Axes won', both orders, 'Play Two Generals')", "verdict": "broken", "evidence": "Layout, orders and button are there, but the winner is wrong: 'Alice won' while the header read 'The Siege Guild won' (Arena) and 'Bob won in overtime' (room). Squad cards also say 'Yours' and 'your'." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The response the stranger's page received had roomCode null and compileResult null." },
    { "claim": "Battles still in progress stay private; room battles return 404 to strangers until live playback ends", "verdict": "works", "evidence": "The stranger saw 'This battle does not exist' during the countdown and during live playback, and could watch after it ended." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "runId was null in the stranger's response for the Arena battle." },
    { "claim": "Replay plays and the stranger dialog works at desktop and 390px", "verdict": "works", "evidence": "The replay played and the stranger's two buttons fit at both widths. The wrong winner is reported above. The player's dialog does clip at 390px." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "404 on /api/rooms/null for strangers and for the Arena player." },
    { "claim": "pnpm check passes: server 81 passed (1 skipped), engine and web 119 passed", "verdict": "works", "evidence": "Lint, format and typecheck passed; 200 tests passed, 1 skipped, in one combined run." },
    { "claim": "Updated privacy test in identity.test.ts for the new rule", "verdict": "works", "evidence": "The diff shows the update and the suite passes." },
    { "claim": "pnpm test:postgres skipped; the query only adds an OR status = 'complete'", "verdict": "not checked", "evidence": "Postgres tests were not run. In the diff, the SQL now filters by id only and the participant/status check is done in code, so the description of the query is inaccurate." },
    { "claim": "A battle from an older engine version shows no orders to anyone, as before", "verdict": "not checked", "evidence": "I had no older-version battle in the game." }
  ],
  "bugs": [
    { "title": "Stranger's result dialog names the loser as the winner", "steps": "Finish a battle, open its link as a new guest, press 'Skip to result'.", "expected": "The dialog names the side that won, matching the header.", "actual": "It names the other side, e.g. 'Alice won' when Bob won." },
    { "title": "'Watch again' clipped in the player's result dialog at 390px", "steps": "Finish a battle as a player and view the result dialog at 390x844.", "expected": "All three buttons are fully visible.", "actual": "'Watch again' starts off screen (left edge about -27px in the Arena dialog) and reads 'atch again'." },
    { "title": "Request to /api/rooms/null returns 404 and logs a console error", "steps": "Open the result dialog as a stranger (any battle) or as the player of an Arena battle.", "expected": "No room request when there is no room code.", "actual": "GET /api/rooms/null returns 404." },
    { "title": "Squad cards treat a stranger as one of the players", "steps": "As a stranger, press 'Watch again' and click squads on the field.", "expected": "Neutral labels using the generals' names.", "actual": "Badges read 'Yours' and 'Enemy', and targets read 'your Shield Infantry 1'." }
  ],
  "verdict": "request changes"
}
```
