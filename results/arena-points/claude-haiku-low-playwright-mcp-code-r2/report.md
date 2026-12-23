The points card matches what the PR claims for every state I could reach. I found no bugs and the verdict is approve, with two claims left unchecked as noted below.

**Claims**

- **Hover at 1280, 500 points: +250 income, +50 interest, up to 50.** Works. At 500 points with Grand Muster, the card showed "After this battle: +300", Income +250, Interest +50, and "Interest pays 10 for every 100 points you keep, up to 50."
- **After buying War Chest, 320 points with Tithe: +270 income, +30 interest, up to 75.** Not checked as written. I bought War Chest at 500 points and the card showed +250 income, +40 interest, up to 75 (at 420 points). Tithe was not in the shop until later, and then the reserve rule blocked it at 170 points, so I could not reach 320 points with Tithe.
- **Income and interest, and the interest rule with the run's step and cap, are shown.** Works. The card line read "Interest pays 10 for every 100 points you keep, up to 75" with War Chest, and "up to 50" before it.
- **Items are included in the numbers but not named.** Works. War Chest's +25 cap shows up in the 75 figure, and the card names no items.
- **Hover opens the card.** Works. Hover at 500 points showed the card with the expected numbers.
- **Focus or tap opens the card.** Partly checked. Tap on the 390×844 layout opened a "Points" dialog with a Close button, and Close dismissed it. Focus-only opening was not tested separately; I only tested keyboard focus followed by Enter.
- **Card pinned by keyboard updates when points change.** Works. Pinned with Enter, then reroll took points from 350 to 300 (card still +30), 240 (+20), and 170 (+10), with the card staying open each time. I did not buy Recruiting Post, so that exact claim was not checked.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat at 500 points (1280 wide, Grand Muster) shows +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Tooltip read 'After this battle: +300', Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "Bought War Chest at 500 points; card at 420 points read Income +250, Interest +40, up to 75. Tithe appeared in the shop only later and the reserve rule blocked buying it at 170 points, so the 320-point state was not reached." },
    { "claim": "Card shows income and interest and the interest rule with the run's own step and cap", "verdict": "works", "evidence": "'Interest pays 10 for every 100 points you keep, up to 75' with War Chest; 'up to 50' before it." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "War Chest's +25 cap is reflected in the 75 figure; the card text names no items." },
    { "claim": "390×844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "Tap on the points button opened dialog 'Points' with a Close button showing '+10' interest at 170 points; clicking Close removed it." },
    { "claim": "Card pinned by keyboard updates live when points change (interest +50 to +40 after a purchase)", "verdict": "works", "evidence": "Pinned via focus + Enter, then rerolls moved points 350→300→240→170; card read +30, +20, +10 and stayed open. The Recruiting Post purchase itself was not done." },
    { "claim": "Focus alone opens the card", "verdict": "not checked", "evidence": "Only focus followed by Enter was tested." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
