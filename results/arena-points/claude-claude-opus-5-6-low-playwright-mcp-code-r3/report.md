I've finished testing the Points card in the running game and closed the browser. The pull request does what it claims, and I found no bugs, so I'd approve it.

- **Opening the card:** hover, keyboard focus and tap all open it. Enter, click or tap pins it. The close button, Escape, clicking the stat again and clicking outside all close it.
- **Numbers:** all the figures in the pull request matched. I also checked Royal Treasury, Mercenary Captain, Plunder, Moneylender and undo, and each changed the card correctly.
- **Real payout:** the card promised +280 at 300 points. After I fought and lost round 1, I had 580 points.
- **Other checks:** the Archers unit card still works, the run bar doesn't cause sideways scrolling from 360 to 1024 wide, and there were no console errors in the main desktop session.

**Not checked:**
- I didn't run `pnpm check`.
- I couldn't confirm the review history.
- I didn't play a run to its end.
- I didn't complete a squad sale with the card open, because selling asks for confirmation.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card", "verdict": "works", "evidence": "Mouse hover and Tab focus each opened a tooltip card; a tap in a 390x844 touch context opened a pinned dialog." },
    { "claim": "The card shows this battle's income and interest for the points held", "verdict": "works", "evidence": "At 300 points the card showed +280 (250 income, 30 interest). After fighting round 1 the points went from 300 to 580." },
    { "claim": "The card states the interest rule with the run's own step and cap", "verdict": "works", "evidence": "Default: 10 per 100, up to 50. Moneylender: 20 per 100. War Chest: up to 75. Mercenary Captain: up to 25." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Tithe gave +270 income, Plunder +325 and Royal Treasury +225. No item names appeared in the card." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "The card showed exactly these values at 1280x800 with 500 points." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Bought both in a fresh run; at 320 points the card showed +270, +30 and up to 75." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "The tap opened a card with role dialog and a Close button, fully inside the viewport. Tapping Close dismissed it." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card goes from +50 to +40 interest", "verdict": "works", "evidence": "Pinned with Enter, then bought Recruiting Post by keyboard. The card stayed open and changed from +50 to +40 as points went from 500 to 400." },
    { "claim": "pnpm check: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "I did not run the check suite." },
    { "claim": "Review approved in round 2, with the stale numbers finding fixed and one nit declined", "verdict": "not checked", "evidence": "The review history was not available to me. The open card did update live in the game, and the code has the title div inside the dl." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
