The Points hint works in every case I could reach, and I found no bugs. Two of the PR's exact sequences were not reproduced, as noted below.

**What I checked**
- **Desktop hover, 500 points, no items:** the card showed +250 income, +50 interest, "up to 50", and "After this battle: +300". Matches the PR.
- **Items (War Chest, then Tithe):** I bought them in a different order than the PR and rerolled along the way, so I never hit the PR's exact 320-point state. At 180 points with both bought, the card showed +270 income, +10 interest, "up to 75", and "+280". The arithmetic matches the engine, and the card does not name either item.
- **Live update while pinned:** I pinned the card by keyboard, then bought Archers from 100 to 5 points. The open card changed from +10 to +0 interest and from +280 to +270 without closing. The PR's Recruiting Post case (+50 to +40) uses the same mechanism, but I did not click that exact button.
- **Interest step follows the run:** after buying Moneylender, the card read "Interest pays 20 for every 100 points you keep, up to 50", and interest stayed at 50 because the cap binds at 360 points.
- **Keyboard focus:** focusing the Points stat alone opens the card, and blurring it closes it.
- **Mobile, 390×844, tap:** the card pinned as `role="dialog"` with a Close button, and Close removed it.
- **Console:** no errors or warnings.

**Not checked**
- Mercenary Captain (the item that lowers the cap). It was not offered in the new run's first-item choice, so the "run's own cap" claim is only confirmed for the default cap and the War Chest / Moneylender cases.
- The exact 320-point and Recruiting Post sequences from the PR's description.

**Cleanup:** I opened no new pages and reused the one that was already open, so there was none to close. I abandoned my first test run and started a second, which is still in progress with Merchant Guild, Moneylender and 360 points. I did not change any files, commit, push or comment.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat in the Arena run bar opens a hint card with this battle's income and interest", "verdict": "works", "evidence": "Desktop 1280 hover at 500 points: card showed Income +250, Interest +50, 'After this battle: +300'. Hover at 370 points (after War Chest) showed Interest +30 and +280 total." },
    { "claim": "At 500 points with no items: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Fresh run with Knights (no economy effect), 500 points: card showed +250 / +50, 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Bought War Chest and Tithe but also rerolled, so the state was 180 points, not 320. The card at 180 showed +270 income, +10 interest, 'up to 75', '+280'. Income includes Tithe and the cap includes War Chest, as the claim says. The 320-point state itself was not reproduced; the figures match the formula." },
    { "claim": "Interest rule text shows the run's own step and cap", "verdict": "works", "evidence": "Default run: 'Interest pays 10 for every 100 points you keep, up to 50'. After War Chest: 'up to 75'. After Moneylender: 'Interest pays 20 for every 100 points you keep, up to 50'. Mercenary Captain (cap-reducing item) was not offered in the new run, so its case is not checked." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "With War Chest and Tithe owned, the card text contained only 'Points', 'After this battle', 'Income', 'Interest' and the interest sentence; neither item name appeared. Income and cap did include the items' effects." },
    { "claim": "Focusing the stat by keyboard and pinning with Enter opens the card pinned; a later purchase updates the open card", "verdict": "works", "evidence": "Focus with Enter pinned the card with a Close button (aria-expanded=true). With it pinned, a programmatic click on Buy Archers changed the card from Interest +10 / 'After this battle: +280' to Interest +0 / '+270' while staying open. The exact Recruiting Post +50 to +40 sequence was not clicked; the same mechanism was verified." },
    { "claim": "At 390×844, tapping the stat pins the card as a dialog with a close button", "verdict": "works", "evidence": "Tap at 390×844 with touch emulation opened #hint-card with role=\"dialog\", a Close button, and the same figures. Clicking Close removed the card." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
