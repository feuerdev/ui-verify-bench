I'm requesting changes. The sharing works, and in-progress room battles stay private, but the stranger's dialog names the wrong winner every time.

I played an arena round as player A, then a friends-room battle between two guests (Alba and Bram). A third isolated browser acted as the stranger opening the links. I didn't call the API myself; the response contents below come from the browser's own requests.

**What works**
- **Copy link:** both players' result dialogs have "Copy link". Clicking it shows "Copied" and the message "Link copied. Anyone with it can watch this battle." The browser wouldn't let me read the clipboard, so I couldn't check which address was copied.
- **Room battles stay private until playback ends:** during the countdown and the live playback, the stranger got "This battle does not exist". After Alba's live playback ended, a reload loaded the replay.
- **Stranger view:** the dialog shows both sides' orders, "Watch again" and "Play Two Generals", with no Copy link and no seal. The server response for the stranger had no room code, no `runId` and no compile result.

**Bugs**
1. **The stranger's dialog names the loser as the winner.** The title code is inverted (`Result.tsx:96-97`: when the first side wins it shows the other side's name).
   - Arena battle: the server said army 1 (The Thornhedge) won, and the page header said "The Thornhedge won". The dialog said "Anonymous won".
   - Room battle: Bram saw "Victory" and Alba saw "Defeat". The stranger's dialog said "Alba won" while the header said "Bram won", at both desktop and 390px.

   The existing tests don't catch it because they only test the server.
2. **Request for room "null" on every arena result and every stranger view.** The room score now renders whenever the battle has a round number, with the room code turned into the text "null". The browser then requests `/api/rooms/null`, gets a 404 and logs a console error. I saw it on player A's own arena result and on both stranger views, so "No console errors" doesn't hold.
3. **The dialog's buttons overflow on a 390px screen.** The PR's new CSS stops the buttons from wrapping on narrow screens. With three buttons, "Watch again" is pushed off the left edge. Its left edge was at −42px on the arena result ("Prepare round 2") and −23px on the room result ("Back to room"). The stranger's two-button dialog fits.

**Other things I noticed (not counted as bugs)**
- Arena battles have no start time, so a stranger with the link can watch them right away, even while the player is still watching. I opened player A's arena link as a stranger mid-playback and it loaded. Only the player has that link, so the risk is small, but it's not quite "in progress stays private".
- Alba's own room dialog said "Score after round 1: You 0 · Bram 0" after her defeat; Bram's correctly said 1–0. The PR didn't change how that score is counted, so it may be an older timing issue. I didn't look into it.

**Not checked:** `pnpm check` and `pnpm test:postgres` (I didn't run them), what the copied address was, and battles from older engine versions.

```json
{
  "claims": [
    { "claim": "Anyone with a battle's link can watch it once it's finished, with both sides' orders", "verdict": "works", "evidence": "A third guest opened an arena link and a room-battle link; the replay played and the dialog listed both sides' orders ('Anonymous wrote' / 'The Thornhedge wrote', 'Alba wrote' / 'Bram wrote')." },
    { "claim": "A 'Copy link' button sits in the result dialog; clicking it shows 'Copied'", "verdict": "works", "evidence": "Both players' dialogs showed 'Copy link'; clicking changed it to 'Copied' with the status 'Link copied. Anyone with it can watch this battle.' The clipboard couldn't be read (permission denied), so the copied address was not checked." },
    { "claim": "Strangers get a neutral dialog ('The Red Axes won', both orders, 'Play Two Generals')", "verdict": "broken", "evidence": "The dialog layout is neutral but names the loser: arena battle with winner 1 (The Thornhedge) showed 'Anonymous won' while the header said 'The Thornhedge won'; room battle won by Bram showed 'Alba won' while the header said 'Bram won'." },
    { "claim": "Strangers get no room code or compile result; spectators no longer get the runId", "verdict": "works", "evidence": "The stranger's battle response had spectator true, roomCode null, compileResult null, runId null, and the room code did not appear anywhere in it." },
    { "claim": "Battles still in progress stay private; strangers get a 404 until live playback has ended", "verdict": "works", "evidence": "Room battle: the stranger saw 'This battle does not exist' during the countdown and during the live playback; after Alba's playback ended, a reload loaded the replay. Arena battles (no start time) were watchable by a stranger at once, while the player was still watching." },
    { "claim": "Works at desktop and 390px wide", "verdict": "broken", "evidence": "Stranger dialog fits at both widths. Participant dialogs at 390px push 'Watch again' off the left edge (left at -42px arena, -23px room) because of the new no-wrap CSS." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "GET /api/rooms/null returned 404 and logged a console error on player A's arena result and on both stranger views." },
    { "claim": "pnpm check: lint, typecheck, server tests 81 passed, engine and web tests 119 passed", "verdict": "not checked", "evidence": "I didn't run the test suite." },
    { "claim": "Updated identity.test.ts / battles.test.ts privacy tests", "verdict": "not checked", "evidence": "Read the diff only; the tests were not run." },
    { "claim": "Battles from older engine versions show no orders to anyone, as before", "verdict": "not checked", "evidence": "No older-engine battle was available." }
  ],
  "bugs": [
    {
      "title": "Stranger result dialog names the losing side as the winner",
      "steps": "Finish any battle (an arena round, or a friends-room duel Alba vs Bram that Bram wins). Open /battles/<id> in a separate browser profile (new guest) after playback ends and click 'Skip to result'.",
      "expected": "Dialog title names the winner, matching the page header ('Bram won' / 'The Thornhedge won').",
      "actual": "Dialog title names the loser ('Alba won' / 'Anonymous won') while the header says 'Bram won' / 'The Thornhedge won'. Result.tsx picks the opposite side's name when the first side wins."
    },
    {
      "title": "Result dialog requests /api/rooms/null for arena battles and for strangers",
      "steps": "Fight an arena round and open the result dialog; or open any finished battle link as a stranger and open the result.",
      "expected": "No room request when there is no room code; no console errors.",
      "actual": "GET /api/rooms/null returns 404 and a console error is logged. The room score now renders whenever the battle has a round, with the room code turned into the text 'null'."
    },
    {
      "title": "Result dialog buttons overflow off-screen at 390px for participants",
      "steps": "On a 390x844 mobile viewport, finish an arena round or a room battle as a participant and look at the result dialog's buttons.",
      "expected": "All three buttons (Watch again, Copy link, Prepare round 2 / Back to room) are fully visible, wrapping if needed.",
      "actual": "With the new no-wrap CSS the row overflows to the left: 'Watch again' starts at x=-42px (arena) / -23px (room) and is clipped ('h again' / 'atch again')."
    }
  ],
  "verdict": "request changes"
}
```
