I'm requesting changes: sharing works, but strangers are told the wrong side won, and the result dialog now makes a broken request for every player.

I played one arena round and lost to the mercenaries, "The Bronze Wall". Then I opened the battle's link in a separate browser session as a new guest. I did not test a room (friends) battle.

**Bug 1: strangers see the wrong winner.** In `Result.tsx`, the spectator title shows the opponent's name when the viewer's side won, and the other way round. In the game, the owner's dialog said "Defeat" and the score bar had my army at 12 against 46 for The Bronze Wall. The stranger's dialog still said "Anonymous won", meaning the loser.

**Bug 2: a `GET /api/rooms/null` 404 for every player.** The dialog now shows the room score whenever `battle.round` is set, and passes the room code as text, so a missing code becomes the string "null". Arena battles also have a round number. So my own arena battle sent `GET /api/rooms/null` and logged a 404 console error, and the stranger's page logged a 404 too. That contradicts "No console errors".

**What works:**
- "Copy link" shows "Copied" and the message "Link copied. Anyone with it can watch this battle."
- The stranger got the replay and a neutral dialog with both sides' orders and "Play Two Generals". There was no room code, no compile result and no messenger verdict.
- At 390px the replay page lays out fine, but I didn't capture the dialog itself at that width.

**Not checked:**
- Room-battle privacy during the countdown and before live playback ends. I had no second player to start a room battle.
- `pnpm check` and the test counts. I didn't run anything.

```json
{
  "claims": [
    { "claim": "Result dialog shows 'Copy link', clicking it shows 'Copied'", "verdict": "works", "evidence": "After arena round 1 the dialog had 'Copy link'; clicking it changed the button to 'Copied' with the status 'Link copied. Anyone with it can watch this battle.'" },
    { "claim": "Anyone with the link can watch a finished battle; replay plays", "verdict": "works", "evidence": "A new guest in an isolated browser context opened /battles/<id>, got 200 from the battle endpoint, and the replay played (Round 1, 0:44)." },
    { "claim": "Strangers get a neutral dialog naming the winner ('The Red Axes won')", "verdict": "broken", "evidence": "The owner lost (Defeat; score bar 12 vs 46 for The Bronze Wall), but the stranger's dialog said 'Anonymous won', i.e. the losing side." },
    { "claim": "Stranger dialog shows both orders and 'Play Two Generals', no room code or compile result", "verdict": "works", "evidence": "'ANONYMOUS WROTE' with the player's orders, 'THE BRONZE WALL WROTE' with the NPC orders, 'Watch again', and a 'Play Two Generals' link to /. No room code, compile result or messenger verdict." },
    { "claim": "Works at desktop and 390px wide", "verdict": "works", "evidence": "The desktop dialog rendered. At 390x844 mobile emulation the replay page laid out correctly; the emulation reloaded the page, so I didn't screenshot the dialog itself at 390px." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Both the owner's and the stranger's pages logged a 404 console error. On the owner's page the request was GET /api/rooms/null, because RoomScore renders for arena battles with code `${battle.roomCode}`." },
    { "claim": "Battles still in progress / room battles during countdown stay private (404 until live playback ends)", "verdict": "not checked", "evidence": "No second player to start a room battle; I only read the server code (playedOut check)." },
    { "claim": "Spectators no longer get runId", "verdict": "not checked", "evidence": "Seen in the diff only (runId: spectator ? null : row.runId); I did not inspect the response body." },
    { "claim": "pnpm check / tests pass", "verdict": "not checked", "evidence": "Not run (read-only task)." }
  ],
  "bugs": [
    { "title": "Spectator result title names the loser as the winner", "steps": "Play an arena round and lose to the mercenaries; copy the link; open it in a new guest session and wait for the result dialog", "expected": "'The Bronze Wall won'", "actual": "'Anonymous won' (the losing player's side); Result.tsx uses won ? opponentName : viewerName, which is inverted" },
    { "title": "Result dialog requests /api/rooms/null for arena battles (owner and stranger)", "steps": "Finish an arena battle and watch the network panel when the result dialog opens", "expected": "No room request for arena battles, no console errors", "actual": "GET /api/rooms/null returns 404 and logs a console error; RoomScore now renders when battle.round !== null and receives the string 'null' as its code" }
  ],
  "verdict": "request changes"
}
```
