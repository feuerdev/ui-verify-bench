I recommend requesting changes: sharing and privacy work, but the stranger's dialog names the wrong winner. I tested one arena battle and one room battle in the running game, with separate guest browsers for the players and the stranger.

**Bugs, most serious first**
1. **Wrong winner for strangers.** This happened in both battles. Alice won, but the dialog said "The Grey Fletchers won". Bob won, but it said "Anna won". The scoreboard behind the dialog was correct each time. The cause is swapped names in `apps/web/src/screens/battle/Result.tsx:97`.
2. **Clipped buttons at 390px for players.** With "Copy link" added, "Watch again" starts about 27px left of the screen edge (23px in the room battle), so its label is cut off. The cause is the new `nowrap` rule in `controls.css:931`.
3. **Console error on finished battles.** The result dialog requests `/api/rooms/null` and gets a 404. This happened for the arena player and for strangers on both battles. The cause is that `RoomScore` now shows whenever `round !== null`, even with no room code.
4. **Squad cards aren't neutral (minor).** A stranger who selects one of Alice's squads sees it labelled "Yours", with the other side called "enemy".

**What held up**
- "Copy link" changes to "Copied" and puts the right URL on the clipboard.
- A stranger got a 404 through the whole countdown and live playback of the room battle, and access only once it had ended.
- The stranger's data had no room code, run ID or compile result.

I did not run the test suites, lint, typecheck or Postgres tests, and I had no battle from an older engine version to check.

```json
{
  "claims": [
    { "claim": "Anyone with a battle's link can watch it once it's finished, with both sides' orders", "verdict": "works", "evidence": "A new guest opened a finished arena battle and a finished room battle; the replay played and both sides' orders were shown." },
    { "claim": "A 'Copy link' button sits in the result dialog and shows 'Copied' when clicked", "verdict": "works", "evidence": "The button appeared for arena and room players. In the arena battle, clicking it showed 'Copied' and the clipboard held the battle URL. The 390px layout problem it causes is listed as a bug." },
    { "claim": "Strangers get a neutral dialog naming the winner, with both orders and 'Play Two Generals'", "verdict": "broken", "evidence": "Both orders and 'Play Two Generals' appeared, but the title named the loser in both battles: 'The Grey Fletchers won' when Alice won, and 'Anna won' when Bob won." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "In the battle responses loaded by the stranger's page, roomCode and compileResult were null, and neither was shown in the dialog." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "runId was null in the stranger's battle response for both the arena and the room battle." },
    { "claim": "Battles in progress stay private; strangers get a 404 until live playback has ended", "verdict": "works", "evidence": "The stranger reloaded the room battle link about every 1.5 seconds and got 'This battle does not exist' (404) through the countdown and live playback. It opened only once the player's screen showed the result." },
    { "claim": "Stranger replay and dialog work at desktop and 390px wide", "verdict": "broken", "evidence": "The stranger's dialog fits at 1280px and 390px and the replay plays at desktop width, but the title names the wrong winner at both sizes." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "The console logged a 404 for /api/rooms/null when the result dialog opened, for the arena player and for the stranger." },
    { "claim": "pnpm check: lint, typecheck, server, engine and web tests pass", "verdict": "not checked", "evidence": "I did not run the checks; I only tested in the running game and read the code." },
    { "claim": "The privacy test in identity.test.ts was updated for the new rule", "verdict": "works", "evidence": "Read in the diff: the test now expects a spectator view with no compile result instead of a 404. I did not run it." },
    { "claim": "pnpm test:postgres was skipped; the query only adds an OR status = 'complete'", "verdict": "not checked", "evidence": "I did not run the Postgres tests. In the final diff the query selects by battle id only, and access is checked in code afterwards." },
    { "claim": "Battles from older engine versions show no orders to anyone, as before", "verdict": "not checked", "evidence": "No battle from an older engine version was available in the game." }
  ],
  "bugs": [
    { "title": "Stranger's result dialog names the loser as the winner", "steps": "Finish a battle, open its link in a new guest browser and click 'Skip to result'.", "expected": "The dialog title names the actual winner, matching the scoreboard ('Alice won', 'Bob won').", "actual": "The title names the loser: 'The Grey Fletchers won' while the scoreboard says 'Alice won', and 'Anna won' while the scoreboard says 'Bob won'. The names are swapped in Result.tsx:97." },
    { "title": "'Watch again' is cut off in the player's result dialog at 390px", "steps": "As a player, finish an arena or room battle and view the result dialog at 390px wide.", "expected": "'Watch again', 'Copy link' and the continue button are all fully visible, wrapping if needed.", "actual": "The buttons stay on one line and overflow to the left. 'Watch again' starts at about x=-27 in the arena battle and x=-23 in the room battle, so its label is clipped. The cause is the new nowrap rule in controls.css." },
    { "title": "Result dialog requests /api/rooms/null and logs a 404 console error", "steps": "Finish an arena battle and open the result dialog as the player, or open any finished battle as a stranger and go to the result. Check the console and network requests.", "expected": "No room request when there is no room code, and no console errors.", "actual": "GET /api/rooms/null returns 404 and logs a console error, because RoomScore now renders whenever round is not null." },
    { "title": "Squad card tells strangers that one side's squads are 'Yours'", "steps": "Open a finished battle's link as a stranger, pause the replay and click a squad of the first army.", "expected": "Neutral wording, such as the general's name.", "actual": "The card says 'Yours' and 'Target: enemy Shield Infantry 1', although the viewer is not in the battle." }
  ],
  "verdict": "request changes"
}
```
