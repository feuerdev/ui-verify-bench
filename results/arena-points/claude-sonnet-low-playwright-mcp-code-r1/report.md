I found no bugs in the running game, so I'd approve. All the in-game claims hold; `pnpm check` and the review history are not checked.

- **What else I tried:** the card also worked on the Tactics step, updated after Undo, and fit a 320px screen. A unit inspect card still opened.
- **Payout:** the card predicted +270 before the round 1 battle, and the game paid exactly that (250 income, 20 interest).
- **Console:** no errors. There were four PixiJS texture warnings, and the pull request's diff doesn't touch battlefield code.
- **Not tried:** the card during the final round of a run, or while a battle is marked as under way. I simulated the phone tap with touch events in a desktop browser, not on a real device.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card with this battle's income and interest for the points held", "verdict": "works", "evidence": "Hover and keyboard focus opened a tooltip; click, Enter and touch tap pinned a dialog. The round 1 card predicted +270 at 220 points, and the battle paid +270 (250 income, 20 interest)." },
    { "claim": "The card states the interest rule with the run's own step and cap", "verdict": "works", "evidence": "Default: 10 per 100, up to 50. After War Chest: up to 75. With Moneylender: 20 per 100, interest +60 at 350 points." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "War Chest, Moneylender and Tithe changed the cap, step and income shown, and the card named none of them." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Card read +300 total, income +250, interest +50, up to 50." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Reproduced by a different route: with War Chest owned, buying Tithe in round 2 (300 points) showed +270 income, +30 interest, up to 75." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "An emulated touch tap gave role=dialog with a close button, fully on screen with no horizontal overflow. Close and a second tap both dismissed it." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card goes from +50 to +40 interest", "verdict": "works", "evidence": "The dialog stayed open and changed from +50 to +40 as points went from 500 to 400." },
    { "claim": "pnpm check: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "I did not run it in this read-only verification." },
    { "claim": "Review approved in round 2; round 1 stale-numbers finding fixed; one nit declined", "verdict": "not checked", "evidence": "I did not look at the review history. The open card did update live in the game." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
