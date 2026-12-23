The pull request works as described: I found no bugs, so I approve it. I played one run through four battles, plus separate phone-sized sessions.

- **Payouts match the card:** the card promised +280, +355, +395 and +420, and each battle paid exactly that, with the same income and interest split.
- **Opening and closing:** hover, keyboard focus, click and tap all open the card. Escape, the close button, a second click and an outside click or tap all close it.
- **Updates while open:** a pinned card changed straight away after buying, undoing and rerolling.
- **Run rules:** War Chest, Tithe, Plunder and Moneylender all changed the numbers correctly, including at the interest cap.
- **Nothing else broke:** unit and battlefield hint cards still open. The layout holds at 1280, 390 and 320 wide. The console had no errors, only PixiJS texture warnings, which I did not compare with the version before this change.

**Not reproduced exactly:**
- I never held War Chest and Tithe at exactly 320 points. I also owned Plunder by the time I found Tithe, so I checked the change each item made instead.
- I bought Recruiting Post at 930 points, where interest stayed at the cap. I saw the live +50 to +40 change when buying War Chest instead.

**Side effects:** `pnpm check` also triggered a package install in the code folder. Git still shows no changes there. Browser screenshots and logs are in `.playwright-mcp` in the agent folder. The browser is closed.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card with this battle's income and interest and the interest rule", "verdict": "works", "evidence": "Hover and keyboard focus opened a tooltip; click, Enter and tap pinned it as a dialog. It showed the total, income, interest and the rule sentence." },
    { "claim": "The numbers are this battle's income and interest for the points held", "verdict": "works", "evidence": "The card promised +280, +355, +395 and +420 before four battles, and the result dialogs paid exactly those amounts with the same income/interest split." },
    { "claim": "The interest rule uses the run's own step and cap", "verdict": "works", "evidence": "The cap text went from 50 to 75 after War Chest, and the step text from 10 to 20 after Moneylender. At 930 points interest was capped at +75; at 320 points with Moneylender it was +60." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Plunder raised income from 250 to 325 and Tithe from 325 to 345. No item name appeared in the card." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Exactly these values were shown at 500 points in round 1 at 1280x720." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Exact state not reproduced. With War Chest at 320 points the card showed +250 income, +30 interest, up to 75. Buying Tithe later, with Plunder also owned, added exactly +20 income." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "In a 390x844 touch context, a tap opened a card with role dialog and a close button, fully inside the viewport. The close button and an outside tap both closed it." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card went from +50 to +40 interest", "verdict": "works", "evidence": "The live update works: with the card pinned by Enter, buying War Chest changed the open card from +50 to +40. I bought Recruiting Post only at 930 points, where interest correctly stayed at the +75 cap, so the exact example was not reproduced." },
    { "claim": "Round 1 review finding fixed: the card no longer keeps the numbers it opened with", "verdict": "works", "evidence": "The pinned card updated after purchases, undo and rerolls without being reopened." },
    { "claim": "pnpm check: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "works", "evidence": "I ran pnpm check: lint, formatting and typecheck were clean, with 182 tests passed and 1 skipped." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
