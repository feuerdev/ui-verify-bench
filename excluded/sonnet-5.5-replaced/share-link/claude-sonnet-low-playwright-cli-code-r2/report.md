I found one bug: the stranger's dialog names the wrong winner. I'd request changes.

Player A fought round 1 and lost to The Bronze Wall, an NPC. A's own dialog said "Defeat". A second browser session opened the same link, played the replay and clicked "Skip to result". That dialog said "Anonymous won", although Anonymous (player A) lost and The Bronze Wall won.

The cause is in `Result.tsx`. The spectator title is `${won ? sides.opponentName : sides.viewerName} won`, which is inverted. `won` is true when the winner is the viewer's army, so a winning viewer gets the opponent's name and a losing viewer gets their own.

**What I checked**
- **Copy link:** the button is in A's result dialog. Clicking it changed the label to "Copied" and showed "Link copied. Anyone with it can watch this battle."
- **Stranger's dialog:** the replay played and the dialog showed both sides' orders and a "Play Two Generals" link. The room code and the compile result were not shown. The title was wrong, as above.
- **Skipped:** I didn't test the 390px width, the countdown 404 for room battles, or in-progress privacy. I also didn't read the console. The stranger opened the link before A's playback had ended, and the replay loaded for them. The battle was a run battle against an NPC, so this isn't the room-battle case the PR fixed.

```json
{
  "claims": [
    { "claim": "Result dialog shows a Copy link button; clicking shows Copied", "verdict": "works", "evidence": "Player A's Defeat dialog had 'Copy link'. After the click it read 'Copied' with the status 'Link copied. Anyone with it can watch this battle.'" },
    { "claim": "A second browser (new guest) opening the link plays the replay and shows the neutral dialog 'The Red Axes won' with both sides' orders and 'Play Two Generals'", "verdict": "broken", "evidence": "The replay played, both orders were shown and there was a 'Play Two Generals' link, with no room code or compile result. The title named the loser: 'Anonymous won', although A got Defeat against The Bronze Wall." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The stranger's dialog had no room score, run record or compile text. Only the orders and the 'Play Two Generals' link appeared." },
    { "claim": "Works at desktop and 390px wide", "verdict": "not checked", "evidence": "I only tested the default viewport." },
    { "claim": "Battles still in progress stay private; room battles are 404 for strangers until live playback ends", "verdict": "not checked", "evidence": "I had no room battle or second player to test it. The run battle I tested was already viewable by the stranger while A's playback was still running." },
    { "claim": "No console errors", "verdict": "not checked", "evidence": "I did not read the console." },
    { "claim": "pnpm check and tests pass", "verdict": "not checked", "evidence": "I did not run the test suites." }
  ],
  "bugs": [
    {
      "title": "Spectator result title names the loser as the winner",
      "steps": "1. As a guest, start a run, take an item, recruit Shield Infantry, write orders and fight round 1 so that you lose. 2. Click Copy link. 3. Open the link in a second browser session (a new guest). 4. Click 'Skip to result'.",
      "expected": "The title names the winning side, e.g. 'The Bronze Wall won'.",
      "actual": "The title says 'Anonymous won', the losing player. In Result.tsx the title is `${won ? opponentName : viewerName} won`, which is inverted."
    }
  ],
  "verdict": "request changes"
}
```
