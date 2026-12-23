I'm requesting changes: sharing a battle by its link works, but the stranger's dialog names the wrong winner, and the PR caused two other problems.

I tested two battles with the fixture compiler. One was an arena battle, where I lost to the mercenary army "The Siege Guild". The other was a room battle between two guests, "Alpha" and "Bravo", which Alpha won. A third, separate browser played the stranger with the link.

**What works**
- **Copy link:** the button shows in the result dialog and changes to "Copied" when clicked. I couldn't read the clipboard back (the browser blocked reading it), so I didn't confirm what was copied.
- **What strangers see:** the replay plays, and "Watch again" restarts it. The dialog shows both sides' orders and a "Play Two Generals" button, with no seal, no messenger line and no run summary. The server response has no room code, run id or compile result, and contains no player ids.
- **Live room battles stay private:** while the room battle was still playing, the stranger got "This battle does not exist". After playback ended, the same link opened.
- **The two players' own dialogs** in the room battle look right: Victory/Defeat, "Score after round 1", "Copy link" and "Back to room".

**Bugs**
1. **The stranger's dialog names the loser as the winner.** In `Result.tsx` the title is `won ? sides.opponentName : sides.viewerName`, which is backwards. Two cases I saw:
   - Arena battle: the scoreboard said "The Siege Guild won" and the server said `winner: 1`, but the dialog said "Anonymous won".
   - Room battle: the scoreboard said "Alpha won" and the server said `winner: 0`, but the dialog said "Bravo won".
   The PR's own example of "The Red Axes won" may have shown the loser.
2. **A request for `/api/rooms/null` fails with a 404 console error.** The room score box now renders whenever `battle.round !== null`, with the code written as `` `${battle.roomCode}` ``. That gives `null` both on players' arena battles and on any battle a stranger watches. So the "No console errors" claim doesn't hold.
3. **"Watch again" is cut off at 390px for players.** The new `flex-wrap: nowrap` rule squeezes Watch again, Copy link and the continue button onto one row. "Watch again" then runs off the left edge of the dialog (it spans x −27 to 103). The stranger's dialog has only two buttons, so it fits.

**Not checked:** `pnpm check`, the test counts, the `identity.test.ts` change and `pnpm test:postgres` (I didn't run anything), and older-engine battles.

Screenshots and the two server responses are saved in the agent folder: `arena-dialog-desktop.png`, `stranger-390.png`, `player-390.png`, `stranger-battle.json` and `stranger-room-battle.json`. I closed all browser pages.

```json
{
  "claims": [
    { "claim": "A \"Copy link\" button sits in the result dialog; clicking it shows \"Copied\"", "verdict": "works", "evidence": "Arena round 1 Defeat dialog showed Copy link; clicking changed it to 'Copied' with status 'Link copied. Anyone with it can watch this battle.' Also present for both players in a room battle. Clipboard contents could not be read back (read permission denied)." },
    { "claim": "Anyone with a battle's link can watch it once it's finished, with both sides' orders (replay plays)", "verdict": "works", "evidence": "New isolated guest opened /battles/<id> for an arena battle and a room battle: replay loaded at 0:23/0:24, Watch again restarted playback, both 'X wrote' blocks shown with the right orders." },
    { "claim": "Strangers get a neutral dialog naming the winner (\"The Red Axes won\"), both orders, \"Play Two Generals\"", "verdict": "broken", "evidence": "The dialog names the loser. Arena: scoreboard 'The Siege Guild won', server winner 1, dialog 'Anonymous won'. Room: scoreboard 'Alpha won', server winner 0, dialog 'Bravo won'. Both orders and 'Play Two Generals' are shown, seal and messenger line hidden." },
    { "claim": "Strangers get no room code or compile result (spectators no longer get runId)", "verdict": "works", "evidence": "Stranger's GET /api/battles response: runId null, roomCode null, compileResult null, spectator true; only UUID in the body is the battle id." },
    { "claim": "Battles still in progress stay private; a room battle returns 404 to strangers until live playback has ended", "verdict": "works", "evidence": "Stranger opened the room battle link during live playback: 'This battle does not exist'. After playback ended for Alpha, the same link loaded the replay." },
    { "claim": "Works at desktop and 390px wide", "verdict": "broken", "evidence": "Stranger dialog fits at 390px. Player dialog at 390px: the new nowrap rule pushes 'Watch again' off the left edge (button spans x -27 to 103)." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "'Failed to load resource: 404 /api/rooms/null' on a player's own arena battle and on every stranger view." },
    { "claim": "Room battle participants keep their room dialog (score, Back to room)", "verdict": "works", "evidence": "Alpha: Victory, 'Score after round 1 You 1 · Bravo 0'. Bravo: Defeat, 'You 0 · Alpha 1', Copy link, 'Back to room' to /r/2T5CBBB1." },
    { "claim": "pnpm check passes; server tests 81 passed (1 skipped), engine and web 119 passed", "verdict": "not checked", "evidence": "Did not run tests." },
    { "claim": "Updated privacy test in identity.test.ts", "verdict": "not checked", "evidence": "Read the diff only, did not run it." },
    { "claim": "pnpm test:postgres skipped", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "Battles from older engine versions show no orders to anyone, as before", "verdict": "not checked", "evidence": "No older-engine battle available." }
  ],
  "bugs": [
    { "title": "Stranger's result dialog names the loser as the winner", "steps": "Finish any battle (e.g. lose an arena round 1 to The Siege Guild), open its /battles/<id> link in a new guest browser, wait for the result dialog.", "expected": "Title names the winner, matching the scoreboard ('The Siege Guild won' / 'Alpha won').", "actual": "Title names the loser ('Anonymous won' / 'Bravo won'); Result.tsx uses `won ? sides.opponentName : sides.viewerName`, which is backwards." },
    { "title": "Request for /api/rooms/null fails with a 404 console error", "steps": "Fight an arena round as a player and wait for the result dialog, or open any finished battle as a stranger; watch network/console.", "expected": "No room request when there is no room code; no console errors.", "actual": "GET /api/rooms/null returns 404 and logs a console error, because RoomScore now renders whenever battle.round !== null, with code `${battle.roomCode}`." },
    { "title": "Player's result dialog buttons overflow at 390px", "steps": "Set the viewport to 390x844 and open a finished arena battle as its player.", "expected": "All dialog actions (Watch again, Copy link, Prepare round 2) fully visible.", "actual": "The new flex-wrap: nowrap / white-space: nowrap rule pushes 'Watch again' off the dialog's left edge (x -27 to 103)." }
  ],
  "verdict": "request changes"
}
```
