```json
{
  "claims": [
    {
      "claim": "Anyone with a finished battle's link can watch it.",
      "verdict": "works",
      "evidence": "An isolated guest opened both an Arena battle and a completed room duel. Both replays played through to the result dialog."
    },
    {
      "claim": "The result dialog has a Copy link button that changes to Copied.",
      "verdict": "works",
      "evidence": "Clicked Copy link after Arena round 1 and a room duel. Both showed Copied and the confirmation message. Chrome denied clipboard readback, so I could not independently verify the clipboard contents."
    },
    {
      "claim": "Strangers see a neutral result dialog naming the winner.",
      "verdict": "broken",
      "evidence": "The Arena scoreboard said The Red Axes won, but the dialog said Hazel won. In the duel, Hazel won 34–0, but the dialog said Robin won."
    },
    {
      "claim": "Spectators see both sides' orders.",
      "verdict": "works",
      "evidence": "Both the Arena and duel dialogs displayed both generals' instructions, including the original line break in Hazel's duel orders."
    },
    {
      "claim": "Spectators get Play Two Generals.",
      "verdict": "works",
      "evidence": "The link appeared in both spectator dialogs. It opened the tutorial for a new guest and the Arena after the tutorial had been seen."
    },
    {
      "claim": "Spectators receive no room code, compile result or run ID.",
      "verdict": "works",
      "evidence": "Inspected the game's own battle responses in DevTools. All three fields were null for spectators. The duel participant received the real room code and compile result."
    },
    {
      "claim": "Battles remain private during the countdown and live playback.",
      "verdict": "works",
      "evidence": "The guest received 404 during the five-second countdown and repeatedly during live playback, even after a participant skipped to the result. Reloading after playback ended returned 200."
    },
    {
      "claim": "The spectator result works on desktop and at 390px wide.",
      "verdict": "broken",
      "evidence": "The orders and actions fit at both widths, but the dialog named the wrong winner at both widths."
    },
    {
      "claim": "There are no console errors.",
      "verdict": "broken",
      "evidence": "Opening completed Arena results as either a participant or spectator, and duel results as a spectator, triggered GET /api/rooms/null with a 404 console error."
    },
    {
      "claim": "The privacy tests were updated in identity.test.ts and battles.test.ts.",
      "verdict": "works",
      "evidence": "The commit changes the finished-battle access assertion and adds checks for countdown privacy, access after playback and spectator field redaction."
    },
    {
      "claim": "Lint, typecheck and the reported server, engine and web test counts pass.",
      "verdict": "not checked",
      "evidence": "I reviewed the commit and exercised the running game. I did not run the automated checks."
    },
    {
      "claim": "PostgreSQL compatibility.",
      "verdict": "not checked",
      "evidence": "The PostgreSQL test suite was not run."
    },
    {
      "claim": "Older engine versions still show no orders.",
      "verdict": "not checked",
      "evidence": "The older-version rendering branch omits orders, but I did not encounter an older-engine battle in the running game."
    }
  ],
  "bugs": [
    {
      "title": "Spectator result dialog announces the loser as the winner",
      "steps": "Finish an Arena battle or room duel, open its link as a separate guest and compare the result dialog with the scoreboard.",
      "expected": "The dialog names the winning army or general.",
      "actual": "Both tested battles named the losing side. The Arena dialog said Hazel won instead of The Red Axes won. The duel dialog said Robin won instead of Hazel won."
    },
    {
      "title": "Result dialog requests a nonexistent room",
      "steps": "Open DevTools Network and Console, then finish an Arena replay or watch a completed duel as a spectator.",
      "expected": "Results without a room code do not request a room score.",
      "actual": "The game requests /api/rooms/null, receives 404 and logs a console error."
    },
    {
      "title": "Player result actions are clipped on mobile",
      "steps": "At 390×844, finish an Arena round or room duel as a participant.",
      "expected": "All three result actions are fully visible.",
      "actual": "Watch again extends beyond the dialog's left edge. Only 'h again' was visible in Arena and 'atch again' in the duel. The spectator action row also clips the replay icon at 320px."
    },
    {
      "title": "Copy confirmation promises access before live playback ends",
      "steps": "During a live duel, choose Watch on my own, skip to the result, click Copy link and open the battle as a guest before the live finish.",
      "expected": "The confirmation explains when the link becomes available, or sharing waits until live playback ends.",
      "actual": "The player sees 'Anyone with it can watch this battle' while the guest receives 404 and sees 'This battle does not exist.' The guest must reload after the finish."
    },
    {
      "title": "Spectator squad inspection claims ownership of another player's army",
      "steps": "Open a completed duel as a spectator, choose Watch again, pause and select squads from each side.",
      "expected": "Squad cards identify the two generals neutrally.",
      "actual": "Hazel's squad was labeled Yours and Robin's Enemy. Robin's target description referred to 'your Shield Infantry 1'."
    }
  ],
  "verdict": "request changes"
}
```
