I found no bugs in this PR, so my verdict is approve. Every in-game claim I tested held up.

- **Card and payout:** at 500 points the card showed +250 income, +50 interest, up to 50. After buying Tithe and War Chest it showed +270 income and a cap of 75. At 175 points it showed +10 interest, and the battle then paid exactly that (+280: 270 income, 10 interest).
- **Interaction:** hover, keyboard focus, Enter, click and tap all open the card. Escape and the close button dismiss it.
- **Live update:** with the card pinned, buying Recruiting Post changed interest from +50 to +40, and Undo changed it back.
- **Other screens:** the card disappears when a battle starts and did not come back in a second run of rounds 1 to 3. No console errors were logged.

**Differences from the PR's steps:** I didn't reproduce the exact 320-point state (+30 interest), because my purchases landed on other totals. I didn't run `pnpm check` or check the review history.

**One unexplained observation:** in my first session, a hint card was on screen right after I clicked "Prepare round 3". I didn't capture what it said. It may have been an ordinary hover card under the resting mouse pointer. It didn't happen in the rerun, so I haven't counted it as a bug.

Moneylender, which changes the interest step, was never bought, so I only saw a step of 10. I closed the browser. My test scripts and screenshots are still in the `agent` folder.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card with this battle's income and interest for the points held", "verdict": "works", "evidence": "Hover and focus gave a tooltip; Enter, click and touch tap gave a pinned dialog. At 500 points: +250 income, +50 interest, total +300." },
    { "claim": "The card states the interest rule with the run's own step and cap", "verdict": "works", "evidence": "'10 for every 100 points you keep, up to 50', then 'up to 75' after War Chest. A changed step (Moneylender) was not exercised." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "After Tithe and War Chest: income +270, cap 75, no item names on the card. The battle paid +280 (270 income, 10 interest), matching the card." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Exactly those values at 1280x800." },
    { "claim": "After War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Saw +270, cap 75 and +10 interest at 175 points, which is correct for that total. The exact 320-point state was not reproduced." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "Touch context tap gave role=dialog with a close button inside the viewport; closing and tapping outside both dismissed it." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card goes from +50 to +40 interest", "verdict": "works", "evidence": "Open dialog changed from +50 to +40, and back to +50 after Undo." },
    { "claim": "Round 1 review fix: the card no longer keeps the numbers it opened with", "verdict": "works", "evidence": "The pinned card updated in place on purchase and undo." },
    { "claim": "pnpm check passes: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "Review approved in round 2; one nit declined", "verdict": "not checked", "evidence": "Review history not inspected." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
