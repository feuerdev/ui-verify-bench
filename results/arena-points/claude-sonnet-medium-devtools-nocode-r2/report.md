I've finished testing and closed the page I opened; writing the report now.

**Verdict: approve.** I found no bugs, and every in-game claim I could test behaved as described.

**What worked**
- **Numbers:** the card showed the stated values at 500 points, and at 320 points with War Chest and Tithe.
- **Payout:** I fought one battle at 170 points. The card predicted +280 (270 income, 10 interest), and the result screen paid exactly that.
- **Opening and closing:** hover, keyboard focus and Enter-to-pin work. Escape and the close button dismiss the card.
- **Live update:** a pinned card went from +50 to +40 interest after buying Recruiting Post from the keyboard. Clicking Buy with the mouse closes the card instead, as a click outside it.
- **Nothing else broke:** the Cavalry unit card still opens and pins, the Points card also works on the Tactics step, and the console showed no errors.

**Limits**
- **Cap:** I never held enough points for interest to be cut off by it. At 500 points the plain interest equals the cap of 50.
- **Phone tap:** I used a DevTools click in a 390×844 touch viewport, not a finger on a real device.
- **`pnpm check` and review history:** not checked, since they can't be verified from the running game.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat opens a hint card with this battle's income and interest and the interest rule", "verdict": "works", "evidence": "At 500 points the card showed After this battle +300, Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "Focusing the Points stat opens the card", "verdict": "works", "evidence": "Tabbing onto the stat opened the card, Escape closed it, and Enter pinned it with a Close button." },
    { "claim": "Tapping the Points stat opens the card", "verdict": "works", "evidence": "At 390x844 with touch emulation, a DevTools click pinned the card as a dialog with a close button; the close button dismissed it and focus returned to the stat. Not tried on a real touch device." },
    { "claim": "The interest rule uses the run's own step and cap; items are included in the numbers but not named", "verdict": "works", "evidence": "The cap changed from 50 to 75 with War Chest and income from 250 to 270 with Tithe; the card named neither item. The step stayed 10 per 100, and the cap was never exceeded by the points held." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Observed exactly these values." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Reached 320 points with both items in round 2: Income +270, Interest +30, up to 75." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "At 450 points the pinned card showed +310 (270 income, 40 interest), up to 75, with a close button, and fit on screen." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card went from +50 to +40 interest", "verdict": "works", "evidence": "Pinned with Enter, then activated Buy from the keyboard: the card stayed open and went from +50 to +40 (total +300 to +290)." },
    { "claim": "The card's numbers match what the battle pays", "verdict": "works", "evidence": "Card at 170 points predicted +280 (270 + 10); the result screen showed +280, '270 income and 10 interest'." },
    { "claim": "pnpm check: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "Not verifiable from the running game." },
    { "claim": "Review approved in round 2; round 1 stale-numbers finding fixed; title div nit declined", "verdict": "not checked", "evidence": "Review history and code were not inspected. The pinned card did update live in the game." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
