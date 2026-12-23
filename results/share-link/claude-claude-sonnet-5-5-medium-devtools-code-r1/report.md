I'm requesting changes. The stranger's result dialog names the wrong winner, and an arena battle is public while its playback is still running. I closed the guest page. Page 1 is the browser's original tab and the last one open, so it can't be closed.

I only tested an arena (solo run) round-1 battle. I did not test a room battle, the "Red Axes" wording, or the older-engine case.

- **Wrong winner:** I lost round 1 as player A and the dialog said "Defeat". The stranger's dialog said "Anonymous won", while the page header behind it said "The Bronze Wall won". The title line in `Result.tsx` picks the opposite side. It was the same at 390px wide.
- **Extra 404:** Both the owner and the stranger got a failed `GET /api/rooms/null` (404) in the console when the result dialog opened. Arena battles have a round number but no room code, so the room-score code is called with the code "null". This contradicts the "No console errors" claim.
- **In-progress privacy:** A second guest opened the link while my own playback was at about 0:05 of 0:48 and saw it. The page showed "The battle is ongoing" and the live armies. The PR only closed this hole for room battles.

```json
{
  "claims": [
    { "claim": "Result dialog shows a \"Copy link\" button; clicking it shows \"Copied\"", "verdict": "works", "evidence": "After skipping to the result, the dialog had \"Copy link\". Clicking it changed the label to \"Copied\" and showed \"Link copied. Anyone with it can watch this battle.\"" },
    { "claim": "A second browser (new guest) opening the link plays the replay and shows the neutral dialog with both sides' orders and \"Play Two Generals\"", "verdict": "broken", "evidence": "The replay plays and the dialog lists both sides' orders and has a \"Play Two Generals\" link. But the title was \"Anonymous won\" although the Bronze Wall won; the page header said \"The Bronze Wall won\". The player's own dialog said \"Defeat\"." },
    { "claim": "Works at desktop width and at 390px wide", "verdict": "works", "evidence": "At 390px the dialog fit and both buttons were visible. The winner title was still wrong. I did not screenshot the full desktop width." },
    { "claim": "Strangers get no room code or compile result", "verdict": "not checked", "evidence": "I only tested an arena battle, which has no room. The stranger's dialog showed no compile result." },
    { "claim": "Battles still in progress stay private", "verdict": "broken", "evidence": "A guest in a separate browser context opened the arena battle link during live playback (0:05 of 0:48) and could watch it. It showed \"The battle is ongoing\"." },
    { "claim": "Room battles are hidden from strangers (404) until live playback has ended", "verdict": "not checked", "evidence": "I did not set up a room battle." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "GET /api/rooms/null returned 404 when the result dialog opened, for both the owner and the stranger." },
    { "claim": "pnpm check, server, engine and web tests pass", "verdict": "not checked", "evidence": "I did not run the test suites." }
  ],
  "bugs": [
    {
      "title": "Stranger's result dialog names the loser as the winner",
      "steps": "As guest A, start an arena run, buy a unit and fight round 1 so that A loses. Copy the battle link. In a separate browser context, open the link and click \"Skip to result\".",
      "expected": "The dialog says the actual winner won (\"Anonymous\" is the viewer-side general, so here it should say \"The Bronze Wall won\"). This matches the page header.",
      "actual": "The dialog title says \"Anonymous won\" while the header says \"The Bronze Wall won\". The code in `Result.tsx` picks the opposite side of the winner."
    },
    {
      "title": "Failed request to /api/rooms/null when the result dialog opens",
      "steps": "Finish an arena (non-room) battle and open the result dialog, as the owner or as a stranger. Check the console and network.",
      "expected": "No room request and no console error.",
      "actual": "GET /api/rooms/null returns 404 and a console error is logged. `Result.tsx` renders the room score whenever the battle has a round number, using the room code `null`."
    },
    {
      "title": "Arena battle viewable by strangers while the player's playback is still running",
      "steps": "Start an arena round 1 fight as guest A. While A's playback is in progress, open the battle URL in another browser context.",
      "expected": "The stranger gets a not-found page, because the battle is still in progress for the player.",
      "actual": "The stranger sees the live replay with the header \"The battle is ongoing\". The server's `playedOut` check returns true when `startsAt` is null, which is the case for arena battles."
    }
  ],
  "verdict": "request changes"
}
```
