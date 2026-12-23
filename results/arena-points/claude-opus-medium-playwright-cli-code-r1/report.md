I recommend approving this PR. Every claim I could test held up in the running game, and I found no bugs. I didn't edit anything, and I closed both browser sessions.

**What I checked**
- **Hover at 1280 wide, 500 points:** the card shows "After this battle: +300", Income +250, Interest +50, and "Interest pays 10 for every 100 points you keep, up to 50." Moving the mouse away closes it.
- **War Chest and Tithe:** I bought these in an iPhone 13 session (390×664 inside the browser), not at 1280 wide. With War Chest only (420 points) the card showed +250 income, +40 interest, up to 75. After a few rerolls I bought Tithe too, which left 230 points rather than the PR's 320. The card showed +270 income, +20 interest, up to 75, which matches the game's interest formula. The PR's exact 320-point state wasn't reproduced, but the same rule holds.
- **Tap on a phone-sized screen:** tapping pins the card as a dialog with a Close button, and the Close button removes it.
- **Card updates while pinned:** I pinned it from the keyboard (Enter), then bought Spearmen. The open card changed from +30 to +20 interest (350 → 250 points). Buying Moneylender then changed the rule line to "pays 20 for every 100", with +20 interest at 110 points. I did not test with Recruiting Post itself because it wasn't in my shop, so the claim's exact +50 → +40 step is unconfirmed. I triggered these purchases with script clicks, because a real mouse click outside the card closes it as designed.
- **Items not named:** the card never lists item names; item effects only change the numbers and the rule line.

**Other checks**
- Escape closes the pinned card and puts focus back on the Points button.
- The card also works on the Tactics step.
- The forecast matches the real payout. In round 1 the card said +270, and the battle result paid "+270, 250 income and 20 interest". In round 2 at 380 points it showed +250 / +50 (capped at 50).
- Hint cards on unit types still open. The console showed no errors, only two PixiJS warnings from the battlefield that have nothing to do with this PR.
- The card covers the Wins, Lives and Squads stats while it's open. That's normal tooltip behaviour, not a bug.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat at 1280 wide with 500 points shows +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Hover at 1280x800 showed a tooltip: 'After this battle: +300', Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.' Moving the mouse away closed it." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Tested in a 390-wide mobile session. With War Chest at 420 points: +250 income / +40 interest / up to 75. After rerolls and buying Tithe at 230 points: +270 income / +20 interest / up to 75. These match the server formula; the exact 320-point state was not reproduced." },
    { "claim": "At 390x844, tapping pins the card as a dialog with a close button", "verdict": "works", "evidence": "iPhone 13 emulation (390 wide, 664 tall inside the browser): tapping the Points stat gave a role=dialog card with a Close (x) button; tapping Close removed the card." },
    { "claim": "Card pinned by keyboard, then buying updates the open card (Recruiting Post: +50 to +40)", "verdict": "works", "evidence": "Pinned with Enter (role=dialog, aria-expanded=true), then bought Spearmen: the open card went from +30 to +20 interest. Buying Moneylender changed the rule to 'pays 20 for every 100'. Recruiting Post itself was not in the shop, so the exact +50 to +40 step was not tested." },
    { "claim": "Hover, focus or tap opens the hint card", "verdict": "works", "evidence": "Hover opens a tooltip, keyboard focus opens a tooltip, Enter pins it, tap pins it. Escape closes it and focus returns to the button." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Moneylender, War Chest and Tithe changed the step, cap and income on the card; no item names appeared." },
    { "claim": "The card shows this battle's income and interest", "verdict": "works", "evidence": "The round 1 card predicted +270 (250 + 20); the battle result paid '+270, 250 income and 20 interest'. The round 2 card at 380 points showed +250 / +50 (capped)." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
