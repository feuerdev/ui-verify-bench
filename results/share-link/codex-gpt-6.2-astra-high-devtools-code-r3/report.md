```json
{
  "claims": [
    {
      "claim": "A fresh guest can watch a finished battle by its link.",
      "verdict": "works",
      "evidence": "Finished arena and room battle URLs both played in isolated guest sessions. At 390px, “Watch again” restarted the arena replay."
    },
    {
      "claim": "The participant’s round-one result dialog has a “Copy link” button that changes to “Copied”.",
      "verdict": "works",
      "evidence": "Clicking “Copy link” changed the button to “Copied” and announced “Link copied.” I opened the battle URL in a fresh session. I could not independently verify the clipboard contents."
    },
    {
      "claim": "The spectator dialog names the winning army.",
      "verdict": "broken",
      "evidence": "The Red Axes won the room battle 1–0, but the spectator dialog said “Cedar won”. Dismissing it revealed “The Red Axes won” on the scoreboard, with 22 soldiers remaining against Cedar’s zero. The arena dialog also named Cedar after Cedar lost."
    },
    {
      "claim": "The spectator dialog shows both sides’ orders and “Play Two Generals” on desktop and at 390px.",
      "verdict": "works",
      "evidence": "At 1200px and 390px, the arena dialog showed both generals’ orders and both spectator actions. “Play Two Generals” opened the fresh guest’s tutorial. The room replay also showed the two distinct orders, “Hold the bridge.” and “Charge the left flank.”"
    },
    {
      "claim": "Spectators receive no room code, compile result, or run ID.",
      "verdict": "works",
      "evidence": "The browser’s spectator battle responses had null roomCode, compileResult, and runId. The corresponding participant responses contained a room code for the duel, a run ID for the arena, and compile results for both."
    },
    {
      "claim": "Room battles stay private through the countdown and live playback.",
      "verdict": "works",
      "evidence": "While a participant saw “Battle starts in 4…”, the fresh guest saw “This battle does not exist” and the battle request returned 404. Reloading during live combat also returned 404. Reloading the same URL after the finish returned 200 and played the replay."
    },
    {
      "claim": "The privacy assertions were updated in identity.test.ts and battles.test.ts.",
      "verdict": "works",
      "evidence": "In HEAD, identity.test.ts replaces the finished-battle 404 assertion with spectator and redaction assertions. battles.test.ts checks 404 after simulation completion, advances the clock through playback, then checks spectator access."
    },
    {
      "claim": "No console errors.",
      "verdict": "broken",
      "evidence": "Opening a finished result triggered GET /api/rooms/null, which returned 404 and logged a console error. I saw it as an arena participant, an arena spectator, and a room spectator."
    },
    {
      "claim": "Lint and typecheck pass, with 81 server tests passed, one skipped, and 119 engine and web tests passed.",
      "verdict": "not checked",
      "evidence": "The supplied checkout had no installed project dependencies. I did not install them or rerun pnpm check during this read-only review."
    },
    {
      "claim": "Postgres verification was skipped, and the query change only adds OR status = 'complete'.",
      "verdict": "broken",
      "evidence": "The query description does not match HEAD. findBattle selects by battle ID, then checks participation, completion, and playback time in application code. I did not run pnpm test:postgres or verify Docker availability."
    },
    {
      "claim": "Older-engine battles still show no orders.",
      "verdict": "not checked",
      "evidence": "Both battles I played used the current engine. The older-version screen in source renders the recorded outcome without orders, but I did not observe an older battle in the running game."
    }
  ],
  "bugs": [
    {
      "title": "The spectator result dialog declares the loser the winner",
      "steps": "Finish a room battle, open its link as a fresh guest, and let the replay finish. Compare the dialog heading with the scoreboard after pressing Escape.",
      "expected": "Both should say “The Red Axes won” for the observed battle.",
      "actual": "The dialog said “Cedar won”. The scoreboard said “The Red Axes won”, and the participants’ room score confirmed it."
    },
    {
      "title": "Opening a result requests a room named null",
      "steps": "Finish an arena replay as a participant or spectator, or a shared room replay as a spectator. Inspect the network and console when the result opens.",
      "expected": "A result without an available room code should open without requesting a room score.",
      "actual": "The page requested /api/rooms/null, received 404, and logged a console error."
    },
    {
      "title": "The participant’s result actions are clipped at 390px",
      "steps": "Open a finished round-one arena battle as its participant at 390 × 844 and show the result.",
      "expected": "“Watch again”, “Copy link”, and “Prepare round 2” should all fit or wrap inside the dialog.",
      "actual": "The actions stayed on one line. The “Watch again” button began 42px left of the viewport, and the dialog clipped its icon and the start of its label."
    }
  ],
  "verdict": "request changes"
}
```
