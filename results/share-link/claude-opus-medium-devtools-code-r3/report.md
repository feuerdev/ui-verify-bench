Sharing mostly works, but I'm requesting changes: strangers are told the wrong side won, the participant's result dialog is clipped on phones, and every arena battle now logs a console error.

I played one arena round as Player A. I also played one room duel: "Red Axes" (army 0) against "Blue Owls" (army 1). A separate browser context with a fresh guest acted as the stranger.

**Bugs found**
1. **Strangers are told the wrong winner.** In `Result.tsx` the line is `${won ? sides.opponentName : sides.viewerName} won`, which is backwards.
   - **Arena battle:** the server says the mercenaries won (`winner: 1`, "The Bronze Wall"), and Player A saw "Defeat". The stranger's dialog said "Anonymous won".
   - **Room duel:** Blue Owls won (`winner: 1`, and Player B saw "Victory"). The stranger's dialog said "Red Axes won", while the header behind it said "Round 1 · Blue Owls won".
   - The PR's own example, "The Red Axes won", is likely this same error.
2. **"Watch again" is cut off at 390px wide.** The new `.dialog-actions { flex-wrap: nowrap }` rule makes the three participant buttons too wide for the screen. The "Watch again" button starts 42px off the left edge, and the screenshot shows only "h again". The stranger's dialog has two buttons and fits.
3. **Every arena battle requests `/api/rooms/null`.** The room score is now shown whenever `battle.round !== null`, with the room code turned into the text "null". Arena battles also have a round, so the request fails with a 404 and logs a console error. This happens for both participants and strangers. The PR's "No console errors" claim is therefore false for arena battles, and for strangers on room battles too. I didn't check the participant's console on the room battle.

**What works**
- "Copy link" turns into "Copied" with the status "Link copied. Anyone with it can watch this battle." I didn't read the clipboard itself.
- During live playback the stranger got "This battle does not exist". After playback ended, the same link worked.
- For the stranger, the replay plays and the dialog shows both generals' orders and "Play Two Generals". There is no seal, no Pip message, no arena record and no room score.
- The server response to the stranger has `spectator: true` and `runId`, `roomCode` and `compileResult` all null. It does still include the compiled plans the replay needs.
- Participants still see Victory or Defeat, the room score and "Back to room".

**Not checked:** I didn't run `pnpm check` or `pnpm test:postgres`, and I didn't look at battles from older engine versions.

I closed all the pages I opened.

```json
{
  "claims": [
    { "claim": "Result dialog shows 'Copy link'; clicking it shows 'Copied'", "verdict": "works", "evidence": "Arena round 1 and room round 1: button 'Copy link' became 'Copied' with status 'Link copied. Anyone with it can watch this battle.' The clipboard contents were not read." },
    { "claim": "Anyone with the link can watch a finished battle; the replay plays", "verdict": "works", "evidence": "A fresh guest context opened both battle links after they finished; the replay played (timeline, Skip to result)." },
    { "claim": "Strangers get a neutral dialog naming the winner (e.g. 'The Red Axes won')", "verdict": "broken", "evidence": "The winner is inverted. Arena: winner=1 (The Bronze Wall), dialog said 'Anonymous won'. Room: winner=1 (Blue Owls, whose player saw Victory), dialog said 'Red Axes won' while the header said 'Blue Owls won'." },
    { "claim": "Strangers see both sides' orders and 'Play Two Generals'", "verdict": "works", "evidence": "Dialog showed 'RED AXES WROTE' and 'BLUE OWLS WROTE' with the right texts and a 'Play Two Generals' link to /." },
    { "claim": "Strangers get no room code or compile result; spectators no longer get the runId", "verdict": "works", "evidence": "The stranger's /api/battles response had spectator:true, runId:null, roomCode:null, compileResult:null." },
    { "claim": "Battles still in progress stay private; a room battle returns 404 to strangers until live playback has ended", "verdict": "works", "evidence": "Opened the room battle as the stranger right after both players locked in: 'This battle does not exist'. After playback ended, a reload showed the battle." },
    { "claim": "Stranger dialog works at desktop and 390px wide", "verdict": "works", "evidence": "Screenshots at 390px and desktop: two buttons fit (apart from the wrong title)." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "GET /api/rooms/null returned 404 and logged a console error for the arena participant and for the stranger on both battles." },
    { "claim": "pnpm check: lint, typecheck, server 81 passed, engine/web 119 passed", "verdict": "not checked", "evidence": "Not run; I only tested in the browser." },
    { "claim": "battles.test.ts covers the countdown 404; identity.test.ts updated", "verdict": "not checked", "evidence": "Tests not run." },
    { "claim": "Battles from older engine versions show no orders, as before", "verdict": "not checked", "evidence": "No old-engine battle available." }
  ],
  "bugs": [
    { "title": "Spectator result dialog names the losing side as the winner", "steps": "Play a room duel (Red Axes vs Blue Owls) until Blue Owls wins. In a new guest browser, open the battle link after playback ends and skip to the result.", "expected": "Dialog title 'Blue Owls won', matching the header and summary.winner=1", "actual": "Dialog title 'Red Axes won' while the header says 'Round 1 · Blue Owls won'. Same in an arena battle: 'Anonymous won' though The Bronze Wall won. Result.tsx uses `won ? opponentName : viewerName`, which is backwards." },
    { "title": "Participant result dialog cuts off 'Watch again' at 390px", "steps": "Finish an arena round as a participant, emulate a 390x844 mobile viewport, skip to the result.", "expected": "All three buttons (Watch again, Copy link, Prepare round 2) are fully visible.", "actual": "The new nowrap rule pushes 'Watch again' 42px past the left edge; only 'h again' is visible." },
    { "title": "Arena battles request /api/rooms/null (404, console error)", "steps": "Finish an arena round, as a participant or by opening the link as a stranger; check the network/console.", "expected": "No room request for battles without a room code.", "actual": "RoomScore now renders whenever round !== null with code `${battle.roomCode}`, so GET /api/rooms/null returns 404 and logs a console error." }
  ],
  "verdict": "request changes"
}
```
