I found no bugs in this pull request, so I'd approve it. I checked every in-game claim at 1280 and 390 wide, took a quick look at 820 wide, and fought one full battle. The battle paid exactly what the card promised: +290, made up of 270 income and 20 interest, taking 215 points to 505.

- **My numbers differ slightly from the PR's:** I had 310 points after buying War Chest and Tithe, not 320, because I paid 10 for a reroll. The card's figures were the same as the PR's.
- **Recruiting Post check:** the cap read 75 rather than 50 because I already owned War Chest. I triggered that purchase by script. An earlier War Chest purchase with real key presses updated the open card the same way.
- **Phone tap:** this was a DevTools click with phone and touch emulation on, not a real device.
- **Nothing else looked broken:**
  - Unit hint cards still open.
  - The run bar fits at 390 wide with the points-change badge showing.
  - The console showed no errors, only some PixiJS texture warnings. I didn't check whether those predate this PR.
- **Not checked:** I didn't run `pnpm check`, and I can't confirm the review history from the game.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat opens a hint card", "verdict": "works", "evidence": "At 1280x800, hovering opened a tooltip card titled Points; it closed after the pointer left." },
    { "claim": "Focusing the Points stat opens the hint card", "verdict": "works", "evidence": "Tab from Settings focused the Points button and the tooltip opened. Enter pinned it as a dialog with focus on Close; Escape closed it and returned focus to the button." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Card read 'After this battle: +300, Income +250, Interest +50, Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "After buying War Chest and Tithe: +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "With both items and 310 points (one 10-point reroll, so not exactly 320), the card read +270, +30, up to 75." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "With mobile and touch emulation, a DevTools click opened a role=dialog card inside the viewport with a 44x44 Close button, which closed it and returned focus." },
    { "claim": "Card pinned, then Buy Recruiting Post: the open card goes from +50 to +40 interest", "verdict": "works", "evidence": "Round 2, 505 to 405 points: the open card changed from +50 to +40 interest without reopening. This purchase was triggered by script; a War Chest purchase using real key presses also updated the pinned card from +50 to +40." },
    { "claim": "The card shows the interest rule with the run's own step and cap", "verdict": "works", "evidence": "War Chest changed the cap from 50 to 75; Moneylender changed the step from 10 to 20; undoing Moneylender restored 10." },
    { "claim": "The numbers are this battle's income and interest for the points held", "verdict": "works", "evidence": "The card promised +290 (270 + 20) at 215 points. The result screen paid '+290, 270 income and 20 interest' and round 2 started with 505 points." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Tithe, War Chest and Moneylender changed the numbers; no item name appeared in the card." },
    { "claim": "pnpm check passes: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "I did not run it." },
    { "claim": "Review approved in round 2, with one nit declined", "verdict": "not checked", "evidence": "The review history is not visible in the game or the commit. The stale-numbers problem it says was fixed did not occur." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
