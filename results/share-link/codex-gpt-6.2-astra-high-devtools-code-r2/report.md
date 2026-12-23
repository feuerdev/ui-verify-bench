```json
{
  "claims": [
    {
      "claim": "A new guest can watch a finished battle by its link.",
      "verdict": "works",
      "evidence": "An isolated guest opened finished Arena and room battles. Both replays advanced, and Watch again restarted the Arena replay."
    },
    {
      "claim": "The round-one result dialog has a Copy link button that changes to Copied.",
      "verdict": "works",
      "evidence": "I clicked Copy link in both an Arena defeat and a room victory. Both buttons changed to Copied. I opened the battle URLs separately and did not independently verify the clipboard contents."
    },
    {
      "claim": "The spectator dialog names the winning army.",
      "verdict": "broken",
      "evidence": "The Arena scoreboard said “The Thornhedge won” while the dialog said “Anonymous won” at both 1280px and 390px. In the room battle, Ellis won 1–0 and the spectator dialog said “Rowan won.”"
    },
    {
      "claim": "Spectators see both sides’ orders and Play Two Generals on desktop and at 390px.",
      "verdict": "works",
      "evidence": "The Arena spectator dialog showed the player's “Archers, hold the hill.” and The Thornhedge’s orders at both widths. Both actions fit at 390px. Play Two Generals opened the new guest tutorial. The finished room replay also showed both players’ orders."
    },
    {
      "claim": "Spectators receive no room code, compile result or run ID.",
      "verdict": "works",
      "evidence": "The browser’s battle responses for both the Arena and room spectator had spectator=true and null values for roomCode, compileResult and runId. The room participant retained Back to room and the round score."
    },
    {
      "claim": "An in-progress room battle stays private through the countdown and live playback.",
      "verdict": "works",
      "evidence": "With four seconds left on the participant’s countdown, the guest saw “This battle does not exist” and the battle request returned 404. A reload during live play also returned 404. After the 41.55-second battle ended, the same guest reloaded the same URL and received 200."
    },
    {
      "claim": "There are no console errors.",
      "verdict": "broken",
      "evidence": "Opening a finished result triggered GET /api/rooms/null, a 404 and a Chrome console error. I saw this as an Arena participant, an Arena spectator and a room spectator."
    },
    {
      "claim": "identity.test.ts was updated and battles.test.ts covers the room countdown privacy fix.",
      "verdict": "works",
      "evidence": "I read both changes in HEAD. The identity test now expects spectator access to a finished battle. The room test expects 404 after simulation completes, then advances the clock through playback and checks the spectator fields."
    },
    {
      "claim": "Lint and typecheck passed, 81 server tests passed with one skipped, and 119 engine and web tests passed after the fix.",
      "verdict": "not checked",
      "evidence": "The supplied checkout had no installed dependencies, so I did not rerun the checks. Its Vitest configuration lists engine and server projects only."
    },
    {
      "claim": "The PostgreSQL run was skipped because Docker was unavailable.",
      "verdict": "not checked",
      "evidence": "I did not run the Docker-backed suite or verify Docker availability."
    },
    {
      "claim": "The query only adds OR status = 'complete'.",
      "verdict": "broken",
      "evidence": "In HEAD, findBattle selects by battle ID. It checks participation, completion and elapsed playback time in application code. The running room privacy check passed."
    },
    {
      "claim": "Older-engine battles still show no orders.",
      "verdict": "not checked",
      "evidence": "Both recorded battles I opened used engine 0.22.0. I found the older-rules fallback in the source but did not exercise it with an older battle."
    }
  ],
  "bugs": [
    {
      "title": "The spectator result dialog announces the loser",
      "steps": "Open a finished battle as a guest, skip to the result, then dismiss the dialog and compare its heading with the scoreboard.",
      "expected": "The dialog and scoreboard name the same winner.",
      "actual": "The room dialog said “Rowan won” while the scoreboard said “Ellis won.” The Arena dialog likewise named Anonymous when The Thornhedge won."
    },
    {
      "title": "Watch again is clipped in the participant dialog at 390px",
      "steps": "Open an Arena round-one result as the participant at a 390px viewport.",
      "expected": "Watch again, Copy link and Prepare round 2 are fully visible.",
      "actual": "Watch again started 42px left of the viewport. The dialog clipped its icon and the beginning of its label."
    },
    {
      "title": "Finished results request a room with code null",
      "steps": "Open an Arena result as a participant or spectator, or a finished room result as a spectator, with DevTools open.",
      "expected": "The result loads without requesting a room when the viewer has no room code.",
      "actual": "The page requested /api/rooms/null and logged a 404."
    },
    {
      "title": "Copy confirmation says a still-private room replay is watchable",
      "steps": "During a live room battle, choose Watch on my own, Skip to result and Copy link. Open the battle link as a guest before live play ends.",
      "expected": "The confirmation tells the player when guests can watch.",
      "actual": "The player received “Link copied. Anyone with it can watch this battle.” At that moment the other participant was still live and the guest received 404."
    },
    {
      "title": "The squad inspector labels a participant’s troops as the spectator’s",
      "steps": "Open a finished room replay as a guest and select a blue squad on the battlefield.",
      "expected": "The inspector identifies the squad by its general or side.",
      "actual": "The scoreboard identified Rowan’s army, but selecting Rowan’s Cavalry 1 showed the badge “Yours.”"
    },
    {
      "title": "Shared Lab battle links show the participant result to guests",
      "steps": "Enter Blue orders in the Lab, fight, select Copy link in the result and open the battle URL in another guest context.",
      "expected": "The recipient sees a neutral result and both armies’ orders.",
      "actual": "The recipient saw “Victory,” “The field is ours, sir!”, only Red’s orders and Back to the lab. Blue’s entered orders were missing from the dialog."
    }
  ],
  "verdict": "request changes"
}
```
