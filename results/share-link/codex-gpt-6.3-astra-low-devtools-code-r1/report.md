```json
{
  "claims": [
    {
      "claim": "Finished battles can be watched by anyone with the link.",
      "verdict": "works",
      "evidence": "Isolated guests opened completed Arena and friend battles. Both replays played, and Watch again restarted the Arena replay."
    },
    {
      "claim": "The player's result dialog has a Copy link button that changes to Copied.",
      "verdict": "works",
      "evidence": "Observed Copy link, Copied and the confirmation message after clicking in both Arena round 1 and a friend battle."
    },
    {
      "claim": "The spectator dialog names the winning army.",
      "verdict": "broken",
      "evidence": "The Bronze Wall won 46–0, but the dialog said Anonymous won. Maple won 23–0, but the dialog said Cedar won. Both replay headers identified the correct winner."
    },
    {
      "claim": "Spectators see both sides' orders and Play Two Generals at desktop and 390px wide.",
      "verdict": "works",
      "evidence": "The Arena dialog showed the default-orders explanation and the opponent's instructions at both widths. The 390px friend battle showed Cedar's 'Hold the line.' and Maple's 'Attack nearest enemy.' The Play Two Generals link opened the tutorial."
    },
    {
      "claim": "Spectators receive no room code, compile result or runId.",
      "verdict": "works",
      "evidence": "Inspected the browser's battle responses for both Arena and friend spectators. All three fields were null, and the friend room code was absent from the response."
    },
    {
      "claim": "Room battles remain private during the countdown and live playback.",
      "verdict": "works",
      "evidence": "The isolated guest received 404 during the countdown and repeatedly during live combat. The same link returned 200 and played the replay after the battle ended."
    },
    {
      "claim": "No console errors.",
      "verdict": "broken",
      "evidence": "Opening completed Arena and friend spectator results triggered GET /api/rooms/null, returning 404 and logging a console error. The Arena player result also logged a 404."
    },
    {
      "claim": "identity.test.ts was updated and battles.test.ts covers the countdown privacy fix.",
      "verdict": "works",
      "evidence": "Read both tests. The identity test expects a spectator response, and the battle test checks 404 before playback ends and redacted spectator access after advancing the clock."
    },
    {
      "claim": "Lint, typecheck, 81 server tests and 119 engine and web tests pass.",
      "verdict": "not checked",
      "evidence": "Did not run the automated checks in this read-only verification."
    },
    {
      "claim": "PostgreSQL-specific behavior.",
      "verdict": "not checked",
      "evidence": "Did not run the PostgreSQL suite."
    },
    {
      "claim": "Battles from older engine versions still show no orders.",
      "verdict": "not checked",
      "evidence": "No older-engine battle was available in the sessions I tested."
    }
  ],
  "bugs": [
    {
      "title": "Spectator result dialog declares the losing army the winner",
      "steps": "Finish an Arena or friend battle, open its link as a new guest, and skip to the result. Compare the dialog title with the replay header and surviving troop counts.",
      "expected": "The dialog names the same winner as the replay header.",
      "actual": "The dialog named the losing side in both battles. Result.tsx selects opponentName when the viewer side wins and viewerName when it loses."
    },
    {
      "title": "Result dialog requests a room with a null code",
      "steps": "Open a completed Arena or friend battle as a guest, reach the result dialog, and inspect DevTools Network and Console.",
      "expected": "No room lookup occurs when the battle has no accessible room code.",
      "actual": "The browser requests /api/rooms/null and receives a 404 console error."
    },
    {
      "title": "Copy confirmation promises immediate access before live playback ends",
      "steps": "Start a friend battle, choose Watch on my own, skip to the result, click Copy link, and open the battle link as a stranger while the other player is still watching live.",
      "expected": "Keep the battle private and explain that the link becomes available after live playback ends, or defer sharing until then.",
      "actual": "The player sees 'Link copied. Anyone with it can watch this battle.' The guest sees 'This battle does not exist' until live playback ends. The same link works afterward."
    }
  ],
  "verdict": "request changes"
}
```
