I tested the pull request in the running game and found three bugs plus one layout regression, so I recommend requesting changes. Two of the claims could not be checked, and the test-suite claims were not re-run.

**Bugs found**

1. **The stranger's dialog names the wrong winner.** The Siege Guild won round 1, but the dialog title says "Anonymous won". The replay header on the same page says "The Siege Guild won". Cause: for spectators `viewerArmy` is 0, so `won` means "army 0 won", and the title ternary in `apps/web/src/screens/battle/Result.tsx` (around line 96) is inverted.
2. **Every arena battle result requests `/api/rooms/null` and logs a 404.** `RoomScore` now renders whenever `battle.round !== null`, and the `roomCode &&` guard was removed. This also breaks the PR's "no console errors" claim.
3. **A battle can be watched by strangers while its replay is still running.** Arena battles have `startsAt: null`, and `playedOut()` returns true for that, so the link is served immediately. A stranger opened round 2 at 0:02 of 0:48. The PR says "battles still in progress stay private". Whether arena battles count as in progress is a judgment call, so please confirm the intended rule.
4. **At 390px, the participant's result dialog clips "Watch again".** The new `flex-wrap: nowrap` rule in `controls.css` pushes the first button off the left edge (the label reads "h again"). Screenshot: `~/bench-work/runs/share-link-claude-haiku-medium-devtools-code-r2/agent/playerA-390-result.png`.

**Not checked:** the room-battle countdown privacy (needs a second player in a room), the `pnpm check` and `pnpm test:postgres` results (I did not re-run them), and older-engine battles.

Screenshots: `~/bench-work/runs/share-link-claude-haiku-medium-devtools-code-r2/agent/stranger-390.png` and `~/bench-work/runs/share-link-claude-haiku-medium-devtools-code-r2/agent/stranger-390-result.png`. The stranger's dialog was seen at 390px only; the desktop check was a snapshot, not a screenshot. I closed the two pages I opened and left the `about:blank` tab that was already there. The clipboard could not be read, so the copied URL was not verified, only the "Copied" state.

```json
{
  "claims": [
    { "claim": "Anyone with a battle's link can watch it once it's finished, with both sides' orders", "verdict": "works", "evidence": "A new guest in a separate context opened /battles/5ba16b74-… after round 1 ended. The replay played and the dialog showed 'ANONYMOUS WROTE' with 'Shield infantry attack the middle.' and 'THE SIEGE GUILD WROTE' with the NPC orders. The battle response had spectator: true, runId: null, roomCode: null, compileResult: null." },
    { "claim": "A 'Copy link' button sits in the result dialog", "verdict": "works", "evidence": "Participant's result dialog (Defeat) showed a 'Copy link' button, desktop and 390px." },
    { "claim": "Clicking 'Copy link' shows 'Copied'", "verdict": "works", "evidence": "After the click the button read 'Copied' and the status line read 'Link copied. Anyone with it can watch this battle.' Clipboard contents could not be read (permission denied), so the copied URL itself was not verified." },
    { "claim": "Strangers get a neutral dialog: 'The Red Axes won', both orders, 'Play Two Generals'", "verdict": "broken", "evidence": "Stranger's dialog title was 'Anonymous won' while the Siege Guild had won (battle summary winner: 1, the replay header said 'Round 1 · The Siege Guild won'). Both orders and the 'Play Two Generals' link were present." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "Stranger's battle response: spectator: true, roomCode: null, compileResult: null, runId: null. Stranger's dialog showed no room score, no compile result, no ArenaRecord." },
    { "claim": "The dialog works at desktop and 390px wide", "verdict": "works", "evidence": "Stranger's dialog at 390px was laid out correctly (screenshot stranger-390-result.png). Desktop was confirmed by snapshot only, not screenshot. The participant's 390px dialog clips 'Watch again' (see bugs)." },
    { "claim": "Battles still in progress stay private", "verdict": "broken", "evidence": "Arena round 2 (battle c1169c0d-…) was opened by a stranger while the participant's replay was at 0:02 of 0:48. The stranger got the battle with 'The battle is ongoing' and the 'Anonymous's army / The Thornhedge' view. Arena battles return startsAt: null, which playedOut() treats as finished." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Every arena battle result produced 'Failed to load resource: 404'. The request was GET /api/rooms/null, from RoomScore rendering with code 'null' whenever battle.round is non-null." },
    { "claim": "Player A fought round 1, the result dialog shows 'Copy link', clicking it shows 'Copied'", "verdict": "works", "evidence": "Round 1 vs The Siege Guild ended in Defeat. Dialog showed 'Copy link'; after the click it showed 'Copied'." },
    { "claim": "pnpm check passes (lint, typecheck, server 81 passed / 1 skipped, engine and web 119 passed)", "verdict": "not checked", "evidence": "Not re-run; this task was read-only in-game verification." },
    { "claim": "Room battles stay hidden from strangers until live playback ends (404 during countdown)", "verdict": "not checked", "evidence": "Needs a room with two players; not tested in the browser." },
    { "claim": "Older-engine battles show no orders to anyone (known, not fixed)", "verdict": "not checked", "evidence": "No older-engine battle available to open." }
  ],
  "bugs": [
    {
      "title": "Stranger's result dialog names the wrong winner",
      "steps": "1. As a player, start a run and fight round 1 (Tactics, then Fight). The NPC wins. 2. Open the battle URL in a new guest context. 3. Click 'Skip to result'.",
      "expected": "Dialog title reads 'The Siege Guild won', matching the replay header.",
      "actual": "Dialog title reads 'Anonymous won'. Replay header reads 'Round 1 · The Siege Guild won'. Cause: for spectators viewerArmy is 0, so `won` is inverted in the title ternary in apps/web/src/screens/battle/Result.tsx (around line 96)."
    },
    {
      "title": "Every arena battle result requests /api/rooms/null and logs a 404",
      "steps": "1. Finish any arena battle (participant or stranger). 2. Open the result dialog. 3. Check console and network.",
      "expected": "No room request and no console error when the battle has no room.",
      "actual": "GET /api/rooms/null returns 404 and the console shows an error. Cause: RoomScore now renders whenever battle.round !== null, and the roomCode guard was removed (Result.tsx around lines 118-119)."
    },
    {
      "title": "Arena battle is viewable by strangers while its replay is still playing",
      "steps": "1. As a player, fight an arena round and click Tactics > Fight so the replay starts. 2. While it is playing (e.g. 0:02 of 0:48), open the battle URL as a guest in another context.",
      "expected": "Battle stays private until playback has ended, per the PR's 'battles still in progress stay private'.",
      "actual": "Stranger sees the battle with 'The battle is ongoing' and both armies. Arena battles have startsAt: null, which playedOut() treats as finished (apps/server/src/app.ts). Needs a decision on whether arena battles count as in progress."
    },
    {
      "title": "Participant's result dialog clips 'Watch again' at 390px",
      "steps": "1. Set the viewport to 390px wide. 2. As a participant, finish an arena round and open the result dialog. 3. Look at the button row.",
      "expected": "'Watch again', 'Copy link' and 'Prepare round N' are all fully visible.",
      "actual": "The button row overflows and 'Watch again' is clipped at the left edge of the dialog (reads 'h again'). Likely caused by the new nowrap rule in apps/web/src/styles/controls.css. Screenshot: agent/playerA-390-result.png."
    }
  ],
  "verdict": "request changes"
}
```
