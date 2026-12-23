The pull request works: every claim I checked held up in the running game, and I found no bugs. I played one run from round 1 to round 5 and fought four battles. The card's prediction matched the payout every time: +280, +310, +340 and +355.

**Differences from the PR's own test steps**
- I never had the PR's exact 320 points with both War Chest and Tithe. I saw +30 interest at 360 points with War Chest, then +270 income and a cap of 75 once I also had Tithe.
- For the live update on a card pinned by keyboard, I bought War Chest instead of Recruiting Post. The interest changed from +50 to +40 as described.
- The phone "tap" was a DevTools click with touch emulation, not a finger on a real device.
- I didn't check the review history (rounds, the fix and the declined nit).

**Side effect:** the code folder had no `node_modules`, so `pnpm check` installed the dependencies there. `git status` shows no changed files.

The console showed no errors, only PixiJS texture warnings and a form-field notice, neither pointing to the code this PR changes. I closed the game page.

```json
{
  "claims": [
    {
      "claim": "Hovering the Points stat opens a hint card; at 1280 wide with 500 points it shows +250 income, +50 interest, up to 50",
      "verdict": "works",
      "evidence": "At 1280x800 with 500 points, hovering opened a tooltip: After this battle +300, Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.' It closed after the pointer left."
    },
    {
      "claim": "Focusing the Points stat opens the card",
      "verdict": "works",
      "evidence": "Tabbing to the Points button opened the same card as a tooltip. Enter pinned it as a dialog with focus on Close. Escape closed it and returned focus to the Points button."
    },
    {
      "claim": "At 390x844, tapping pins the card as a dialog with a close button",
      "verdict": "works",
      "evidence": "With mobile and touch emulation at 390x844, a DevTools click opened a card with role=dialog and a close button, fully inside the viewport. It also fit at 360x740 with 1055 points. Not tested on a physical touch device."
    },
    {
      "claim": "The card shows this battle's income and interest for the points held",
      "verdict": "works",
      "evidence": "The card's prediction matched the battle result in four battles: +280 (270+10), +310 (270+40), +340 (270+70) and +355 (345+10)."
    },
    {
      "claim": "The interest rule uses the run's own step and cap",
      "verdict": "works",
      "evidence": "War Chest changed the text to 'up to 75', and interest stopped at +75 with 1055 points. Moneylender changed it to 'Interest pays 20 for every 100 points', with +60 at 390 points."
    },
    {
      "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75",
      "verdict": "works",
      "evidence": "The exact 320-point state was not reproduced. With War Chest at 360 points the card showed +30 interest, up to 75. After also buying Tithe (260 points) it showed +270 income, +20 interest, up to 75."
    },
    {
      "claim": "Items are included in the numbers but not named",
      "verdict": "works",
      "evidence": "War Chest, Tithe, Plunder and Moneylender all changed the numbers or the rule, and no item name appeared in the card."
    },
    {
      "claim": "An open pinned card updates after a purchase (+50 to +40 interest)",
      "verdict": "works",
      "evidence": "With the card pinned by keyboard at 500 points, buying War Chest with Enter changed the open card from +50 to +40 interest and the cap from 50 to 75. War Chest was used instead of Recruiting Post. The open card also updated after a later Recruiting Post purchase and after Undo."
    },
    {
      "claim": "pnpm check passes: lint, typecheck, 182 tests passed, 1 skipped",
      "verdict": "works",
      "evidence": "Ran pnpm check: lint and typecheck passed, 182 tests passed, 1 skipped."
    },
    {
      "claim": "Review approved in round 2, with the round 1 finding fixed and one nit declined",
      "verdict": "not checked",
      "evidence": "The review history was not looked up. The behaviour named in the round 1 finding (card keeping its opening numbers) did not occur in the game."
    }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
