I'd request changes. Sharing works and private data stays hidden, but **the shared dialog names the loser as the winner**.

**Bugs**
1. **Wrong winner for strangers.** In the Arena battle Alice won 12–0, but the dialog said "The Siege Guild won". In the room battle Bob won 10–0, but it said "Alice won". The scoreboard behind it was right both times. The cause is the swapped names in `apps/web/src/screens/battle/Result.tsx:96-97`.
2. **Buttons cut off at 390px.** For participants, "Watch again" runs off the left edge and reads "atch again". The new no-wrap rule in `controls.css` causes this.
3. **404 error for strangers.** Every shared battle I opened requested `/api/rooms/null`, including the Arena one. This contradicts the "No console errors" claim. `Result.tsx` now shows `RoomScore` whenever `round` is set, even with no room code.

**Not checked**
- The countdown screen itself: a stranger got "does not exist" right around the end of the countdown, while the players' battle was live, but I didn't capture that it was still counting down.
- Battles from older engine versions.
- The test, lint and typecheck results, and `pnpm test:postgres`, none of which I ran.

I saved a few screenshots in the `agent` folder, closed the browser, and changed nothing in the code.

```json
{
  "claims": [
    { "claim": "Anyone with a finished battle's link can watch it, with both sides' orders", "verdict": "works", "evidence": "New guests opened an Arena and a room battle link; the replay played and both orders were shown." },
    { "claim": "A 'Copy link' button is in the result dialog and shows 'Copied'", "verdict": "works", "evidence": "The button changed to 'Copied' and the clipboard held the battle URL." },
    { "claim": "Strangers get a neutral dialog naming the winner, with both orders and 'Play Two Generals'", "verdict": "broken", "evidence": "The layout is there, but it named the loser in both battles: 'The Siege Guild won' when Alice won, and 'Alice won' when Bob won. 'Play Two Generals' led to /tutorial." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The page's own battle response had roomCode null and compileResult null for both battles." },
    { "claim": "Spectators get no runId", "verdict": "works", "evidence": "runId was null in the spectator response for the Arena battle." },
    { "claim": "Battles still in progress stay private, and room battles are 404 to strangers until live playback ends", "verdict": "works", "evidence": "A stranger saw 'This battle does not exist' while the players' room battle was live, and could watch it afterwards. A separate countdown-only capture was not made." },
    { "claim": "Replay and dialog work at desktop and 390px wide", "verdict": "broken", "evidence": "The stranger dialog fits at 390px (apart from the wrong winner), but the participant's dialog has 'Watch again' cut off at the left (x = -27)." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "404 on /api/rooms/null for strangers on both the Arena and room battles." },
    { "claim": "Battles from older engine versions show no orders to anyone", "verdict": "not checked", "evidence": "No older-engine battle was available." },
    { "claim": "pnpm check and server, engine and web tests pass", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "pnpm test:postgres skipped (no Docker)", "verdict": "not checked", "evidence": "Not run." }
  ],
  "bugs": [
    { "title": "Shared result dialog names the loser as winner", "steps": "Finish a battle, open its link as a new guest, press 'Skip to result'.", "expected": "The dialog names the same winner as the scoreboard.", "actual": "It names the other side, e.g. 'The Siege Guild won' under 'Round 1 · Alice won'." },
    { "title": "Participant's result dialog buttons clipped at 390px", "steps": "Finish a battle as a player and view the result dialog at 390px wide.", "expected": "All three buttons are fully visible.", "actual": "'Watch again' extends off the left edge and reads 'atch again'." },
    { "title": "Spectator view requests /api/rooms/null", "steps": "Open a finished battle link as a stranger, skip to the result, check the console.", "expected": "No room request and no console errors.", "actual": "404 on /api/rooms/null." }
  ],
  "verdict": "request changes"
}
```
