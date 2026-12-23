I checked the Points hint card against the game at 1280 and 390 widths. Every claim I could reach works, and I found no bugs. Two claims were checked with different numbers than the PR used, and one was not checked.

- **Balance differed from the PR's.** The PR reached 320 points after War Chest and Tithe. I bought a reroll first (20 points), so I bought them at 480 and ended with 300. The card showed the figures the PR claims for 300 points.
- **Recruiting Post was not checked.** It was not in the shop, so I used Swift Horses (80 points) to lower the balance from 300 to 220. The open card updated from +30 to +20 interest and the total from +300 to +290, the same kind of change the PR describes.
- **Moneylender was not checked.** It was not in the shop, and the card only showed the default step of 10.

Both pages I opened are closed. I did not run `pnpm check` and did not edit anything.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat at 1280 wide with 500 points shows +250 income, +50 interest, and an interest cap of 50", "verdict": "works", "evidence": "Hover on the Points button (500 points, round 1, no economy items) showed a tooltip reading 'After this battle: +300', Income +250, Interest +50, and 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "After buying War Chest and Tithe, the card shows +270 income, +30 interest, and up to 75", "verdict": "works", "evidence": "Balance 300 (not the PR's 320; a reroll cost 20 points first). Bought War Chest (80) and Tithe (100). Hover showed 'After this battle: +300', Income +270, Interest +30, 'up to 75'. The 300 balance gives 30 interest at 10 per 100 points, which matches." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "With War Chest and Tithe owned, the card's income (+270, which includes Tithe's +20) and cap (75, which includes War Chest's +25) changed, and neither item name appears anywhere in the card text." },
    { "claim": "At 390×844, tapping the Points stat pins the card as a dialog with a close button", "verdict": "works", "evidence": "Clicking the Points button at 390×844 opened a dialog named 'Points' with a 'Close' button and the same numbers (+270 income, +30 interest, up to 75). Clicking Close dismissed it." },
    { "claim": "Card pinned by keyboard, then a purchase: the open card's interest changes (PR example: +50 to +40 after Buy Recruiting Post)", "verdict": "works", "evidence": "Focused the Points button and pressed Enter; the same 'Points' dialog opened. Buying Swift Horses (80 points) while it stayed open moved the balance from 300 to 220, and the card updated to Interest +20 and 'After this battle: +290'. Recruiting Post itself was not in the shop, so the exact +50 to +40 case was not reproduced." },
    { "claim": "The interest rule text uses the run's own step and cap", "verdict": "works", "evidence": "Card text read 'Interest pays 10 for every 100 points you keep, up to 50' and later 'up to 75', matching the run's cap after War Chest. A run with a Moneylender (different step) was not checked because Moneylender was not in the shop." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
