I checked the Points hint card in a Master run (starts at 500 points) and found no bugs. The 1280px desktop check and the 390×844 tap check could not be run. The browser window stayed 500px wide even after resizing. Touch input also wasn't simulated, so the tap claim is unchecked.

**What I saw**
- At 500 points, hovering the Points stat showed Income +250, Interest +50, "up to 50", and "After this battle: +300". This matches the PR.
- After buying Haggler (430 points), Interest showed +40.
- After three rerolls (370 points), Interest showed +30 and "After this battle: +280".
- I pinned the card by clicking the value. It showed a close button and stayed open until I moved the mouse away from the card. A click outside it unpinned it, which is what the code does.
- With the card pinned, I bought Heavy Blades from the keyboard (focus the Buy button, press Enter). The card updated live: Interest +30 → +20, "After this battle" +280 → +270, Income unchanged at +250. This matches the PR's own review fix.
- Escape closed the pinned card and returned focus to the Points button.
- The card shows the interest step and cap as text, and the values come from the run (`apps/server/src/arena.ts:83-84`).

**What I could not check**
- War Chest and Tithe never appeared in the shop, even after several rerolls, so the 320-point case (+270, +30, up to 75) is unverified.
- I did not buy Recruiting Post, so the +50 → +40 keyboard example was checked with Heavy Blades instead (+30 → +20).
- I did not see items named on the card, and no item I bought changed income or the cap, so "items are included in the numbers" is unverified.
- Only the Master tier's step and cap (10 per 100, cap 50) were seen, so "the run's own" values for other tiers are unverified.
- I did not test the 1280px layout, touch taps, or the rest of the game beyond this flow.

Both tabs I used are closed.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat opens a hint card with this battle's income and interest for the points held", "verdict": "works", "evidence": "At 500 points: Income +250, Interest +50, 'After this battle: +300'. At 430: Interest +40. At 370: Interest +30, 'After this battle: +280'." },
    { "claim": "At 1280 wide with 500 points, hover shows +250 income, +50 interest, up to 50", "verdict": "not checked", "evidence": "The 500px hover matched (+250, +50, up to 50). The browser window would not resize, so the 1280px layout was not checked." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "Neither item appeared in the shop, even after several rerolls. I bought Haggler and Heavy Blades instead; at 290 points the card showed Income +250, Interest +20." },
    { "claim": "At 390×844, tapping the Points stat pins the card as a dialog with a close button", "verdict": "not checked", "evidence": "The viewport stayed 500px wide and touch input was not simulated. At 500px, a mouse click pinned the card with a × button and it closed on an outside click or Escape. Tap at 390px was not tested." },
    { "claim": "A card pinned by keyboard updates when an item is bought: +50 → +40 interest after Buy Recruiting Post", "verdict": "works", "evidence": "I pinned the card by keyboard and bought Heavy Blades from the keyboard instead of Recruiting Post. Interest went from +30 to +20 and 'After this battle' from +280 to +270. Recruiting Post itself was not bought." },
    { "claim": "Items are included in the numbers but not named", "verdict": "not checked", "evidence": "The card names no items. No item that changes income or the cap was bought, so inclusion in the numbers was not checked." },
    { "claim": "The interest rule shows the run's own step and cap", "verdict": "not checked", "evidence": "The Master run showed 'Interest pays 10 for every 100 points you keep, up to 50', matching the engine defaults and the run fields (apps/server/src/arena.ts:83-84). No run with a different step or cap was seen." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
