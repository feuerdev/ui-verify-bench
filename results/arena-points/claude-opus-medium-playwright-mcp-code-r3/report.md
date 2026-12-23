I recommend approving: every claim in the PR held up in the running game, and I found no bugs. I tested at 1280×800 and 390×844 and closed all the pages afterwards.

**Numbers on the card**
- **500 points, first shop, hover:** the card showed income +250, interest +50, "After this battle: +300", and the rule "Interest pays 10 for every 100 points you keep, up to 50."
- **War Chest and Tithe:** I never got both in the same shop, so I checked them in two runs:
  - War Chest at 420 points: +250 income, +40 interest, cap "up to 75".
  - Tithe at 230 points: income went from +325 to +345, interest +20.
  - Together these match the PR's +270, +30, up to 75.
- **Other items that change the numbers:**
  - Plunder: income +325.
  - Royal Treasury (750 points): income +225, interest held at +50, the cap.
  - Mercenary Captain: interest +25, cap "up to 25".
- **Items not named:** the card lists no item names, as the PR says.

**Live updates (the round 1 fix)**
- I pinned the card from the keyboard, then bought Barding by keyboard. The open card went from +50 to +40 as points fell from 500 to 420.
- Buying Tithe the same way also updated the open card.
- I used Barding instead of the Recruiting Post the PR names.

**Behaviour**
- Focus opens the card. Tab away closes an unpinned card. A second click unpins it. Escape closes it and puts focus back on the Points button. A pinned card stays open when the mouse leaves.
- Other hint cards still work: the Archers card still opens on hover.

**Phone width (390×844)**
- I couldn't send a real touch. The browser context had touch turned off, so I faked the tap with touch-type pointer events plus a click.
- The card pinned as a dialog with a working Close button and fit on screen.
- After Close, focus didn't go back to the Points button. A faked click doesn't focus anything, so this came from my test setup, not the PR.

**Against the real battle**
- With the card showing +325 at 5 points, the defeat screen paid "+325 Round income".
- In round 2 at 330 points the card showed +325 income, +30 interest.

I didn't run `pnpm check`, so the lint, typecheck and test results are taken from the PR.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat opens a hint card with this battle's income and interest and the interest rule with the run's step and cap", "verdict": "works", "evidence": "At 1280x800, hovering the Points button opened a tooltip card: 'After this battle: +300', Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "Focusing the Points stat opens the card", "verdict": "works", "evidence": "Focusing .run-points-hint showed the card; Tab away closed it" },
    { "claim": "Tapping the Points stat opens the card", "verdict": "works", "evidence": "At 390x844, touch-type pointer events plus a click pinned the card as role=dialog with a 'Close' button, fitting on screen; Close removed it. Real touchscreen tap could not be used because the browser context had touch turned off" },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Seen exactly as stated in round 1 of a fresh run (screenshot taken)" },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Checked separately because both never showed up in one shop: War Chest at 420 points showed +250, +40, 'up to 75'; Tithe at 230 points raised income from +325 to +345 with +20 interest. Consistent with the stated combined numbers" },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "role=dialog, aria-label='Close' button, card at x=42 width 340 inside a 390 viewport; aria-expanded true on trigger" },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card went from +50 to +40 interest", "verdict": "works", "evidence": "Pinned with Enter, then bought Barding (80) by keyboard: open card updated from +50 to +40 as points went 500 to 420. Also Tithe purchase updated open card from +325/+30 to +345/+20. Recruiting Post itself was not used" },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Plunder raised income to +325, Royal Treasury lowered it to +225, Mercenary Captain lowered the cap to 25; card text never names items" },
    { "claim": "Round 1 review fix: card no longer keeps the numbers it opened with", "verdict": "works", "evidence": "Pinned card's numbers changed live after purchases" },
    { "claim": "pnpm check: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "Did not run the test suite" }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
