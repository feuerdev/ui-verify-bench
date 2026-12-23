**Approve.** Every behaviour the pull request describes worked in the running game, and I found no bugs.

- **Against a real payout:** with 305 points in round 1, the card predicted +280 (250 income, 30 interest). The battle result then paid exactly "+280, 250 income and 30 interest".
- **Changed step and cap:** War Chest raised the cap to 75. Moneylender changed the step to 20 per 100 points. Mercenary Captain showed a cap of 25.
- **Other interactions:** Escape, the close button, tapping or clicking outside, and scrolling on the phone all closed the card. Unit info cards still opened.

Two small things I noticed, neither counted as a bug:
- On a phone the Points button is about 72×32 px, which is smaller than a comfortable touch target.
- On a phone its accessible name is just "500 points", because the "Points" label is hidden at that width. Nothing in the name says it opens an explanation.

`pnpm check` installed dependencies into the `code` folder before running. `git status` showed no changes afterwards and the game still loaded. The console had no errors, only PixiJS texture warnings.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card with this battle's income and interest for the points held", "verdict": "works", "evidence": "Hover and Tab focus opened a tooltip; click, Enter, Space and tap pinned a dialog. A round 1 prediction of +280 (250 + 30) at 305 points matched the battle payout exactly." },
    { "claim": "The card shows the interest rule with the run's own step and cap", "verdict": "works", "evidence": "Default: 10 per 100, up to 50. War Chest: up to 75. Mercenary Captain run: up to 25. Moneylender: 20 per 100, with interest +40 at 210 points." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Tithe raised income to 270, and War Chest and Moneylender changed the rule line. No item names appeared in the card." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Exactly those values, with 'After this battle: +300'." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Button read 320 points; card read +270, +30, up to 75." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "Role dialog with a Close button, in both shop and tactics steps. It fit within the screen width; close, second tap and outside tap dismissed it." },
    { "claim": "Card pinned by keyboard, then buying Recruiting Post: the open card goes from +50 to +40 interest", "verdict": "works", "evidence": "Pinned with the keyboard, then bought by pressing Enter on Buy. The card stayed open and changed from +50 to +40 as points went from 500 to 400." },
    { "claim": "pnpm check passes: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "works", "evidence": "Ran it: lint, Prettier and typecheck clean; 182 passed, 1 skipped." },
    { "claim": "Review approved in round 2 after fixing the card keeping the numbers it opened with", "verdict": "not checked", "evidence": "I did not look at the review history. The open card did update live." },
    { "claim": "Closes #181", "verdict": "not checked", "evidence": "I did not read the issue." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
