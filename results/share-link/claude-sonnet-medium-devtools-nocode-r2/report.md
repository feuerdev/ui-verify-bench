**Request changes.** The dialog strangers see names the wrong winner. It happened in both battles I opened through their links.

- **Solo run:** the Siege Guild won 3–0, but the stranger's dialog said "Anonymous won".
- **Duel:** Alice won 75–0, but the stranger's dialog said "Bob won".

In both, the header behind the dialog showed the correct winner, and the players' own dialogs (Victory or Defeat) were correct. The data sent to the stranger had the correct winner too, so the fault appears to be in how the dialog displays it.

The rest of the sharing flow worked. Strangers got a "not found" page during a duel's countdown and live playback. I also saw a 404 console error on solo-run battle pages, which contradicts "No console errors". I can't tell whether this PR introduced it.

In a solo run, a stranger with the URL can watch while the owner's replay is still playing. I treated that as finished, since there is no live phase and the Copy link button only appears in the result dialog.

I didn't check draws, older engine versions or the test, lint and typecheck results. I closed the pages I opened and edited no files.

```json
{
  "claims": [
    { "claim": "Anyone with a finished battle's link can watch it, with both sides' orders", "verdict": "works", "evidence": "New guests opened a solo-run link and a duel link. The replay played and both sides' orders were shown." },
    { "claim": "A 'Copy link' button sits in the result dialog", "verdict": "works", "evidence": "Present in the run's Defeat dialog and the duel's Victory and Defeat dialogs." },
    { "claim": "Clicking Copy link shows 'Copied'", "verdict": "works", "evidence": "The button changed to 'Copied' with 'Link copied. Anyone with it can watch this battle.' In the run, the text passed to the clipboard was the battle URL." },
    { "claim": "Strangers get a neutral dialog naming the winner ('The Red Axes won')", "verdict": "broken", "evidence": "The loser was named as winner both times: 'Anonymous won' when the Siege Guild won 3-0, and 'Bob won' when Alice won 75-0." },
    { "claim": "The stranger dialog has both orders and 'Play Two Generals'", "verdict": "works", "evidence": "Both orders and the button were shown. Clicking it as a new guest led to /tutorial." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The response the page received for the duel had roomCode null and compileResult null, and the room code was not in the page." },
    { "claim": "The stranger view works at desktop and 390px wide", "verdict": "works", "evidence": "Layout and dialog fit at both widths on the solo-run link. Long names are truncated in the score bar at 390px. The wrong winner appears at both widths." },
    { "claim": "Battles still in progress stay private", "verdict": "works", "evidence": "In a duel, a third guest got 'This battle does not exist' during the countdown and again during live playback." },
    { "claim": "Strangers get a 404 until live playback has ended", "verdict": "works", "evidence": "Not found with a 404 during countdown and live playback. After the player's result dialog appeared, a reload showed the replay." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "runId was null in the response a stranger's page received for the solo-run battle." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "GET /api/rooms/null returned 404 and logged a console error on the solo-run battle page, for both the owner and strangers." },
    { "claim": "A battle from older engine versions shows no orders to anyone, as before", "verdict": "not checked", "evidence": "No older battle was available in the game." },
    { "claim": "pnpm check, server, engine and web test results, and the updated identity.test.ts and battles.test.ts", "verdict": "not checked", "evidence": "This verification was done in the browser only." },
    { "claim": "pnpm test:postgres was skipped and the query only adds OR status = 'complete'", "verdict": "not checked", "evidence": "I did not read the source or run Postgres." }
  ],
  "bugs": [
    {
      "title": "Stranger's result dialog names the loser as the winner",
      "steps": "1. Finish a battle (solo run or duel). 2. Open its link as a new guest. 3. Click 'Skip to result'.",
      "expected": "The dialog names the side that won, matching the header and score.",
      "actual": "The dialog names the other side. Header 'The Siege Guild won' (0-3) with dialog 'Anonymous won'; header 'Alice won' (75-0) with dialog 'Bob won'."
    },
    {
      "title": "404 console error from /api/rooms/null on solo-run battle pages (may predate this PR)",
      "steps": "1. Fight a solo run battle, or open its link as a guest. 2. Skip to the result. 3. Check the console and network panels.",
      "expected": "No request for a room when the battle has none, and no console errors.",
      "actual": "GET /api/rooms/null returns 404 and logs a console error."
    }
  ],
  "verdict": "request changes"
}
```
