**Verdict: approve.** Every in-game claim I checked works, and I found no bugs. I played two full arena runs on the fixture compiler. I did not run `pnpm check`, and I can't confirm the review history from the game.

- **Forecast against real payout:** the card matched the result screen in all eight battles that paid out. It showed the +75 cap with War Chest and +50 with Moneylender.
- **The run's own step and cap:** the rule text changed to "up to 75" with War Chest and "pays 20 for every 100 points" with Moneylender. Royal Treasury lowered the income shown to +225.
- **Opening and closing:** hover, keyboard focus, Enter and tap all open the card. Escape, the close button, a second tap and a tap outside all close it.
- **Layout:** the card stayed on screen at every width I tried from 320 to 1280, with no sideways scrolling.
- **Other hints:** unit cards still open, and a pinned unit card hands over to the Points card correctly.
- **Console:** no errors. There were PixiJS texture warnings around the battle views, and I did not compare them with the version before this change.

**Cosmetic, not blocking:** after a purchase with the card pinned at 1280 wide, the "−100" badge pushes the Points stat left. The card then covers part of its label while the badge shows.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat opens a hint card with this battle's income and interest", "verdict": "works", "evidence": "At 1280 wide, hovering opened a tooltip reading 'After this battle: +300, Income +250, Interest +50'. It closed when the mouse left." },
    { "claim": "Focusing the Points stat opens the card", "verdict": "works", "evidence": "Focusing the button opened the tooltip. Enter pinned it as a dialog with focus on Close, and Escape closed it and returned focus to the button." },
    { "claim": "Tapping at 390x844 pins the card as a dialog with a close button", "verdict": "works", "evidence": "With an emulated touch tap the card opened with role dialog and a Close button. Close, a second tap and a tap outside each dismissed it. The card stayed inside the 390px viewport." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "The card showed exactly these values at 500 points in round 1." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Bought both from the shop. At 320 points the card showed +270, +30 and 'up to 75'." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card goes from +50 to +40 interest", "verdict": "works", "evidence": "Pinned with Enter, then focused the Buy button and pressed Enter. The card stayed open and changed from +50 to +40 interest and from +300 to +290 total." },
    { "claim": "The card shows the interest rule with the run's own step and cap", "verdict": "works", "evidence": "Text read 'pays 10 for every 100 points you keep, up to 50' by default, 'up to 75' with War Chest, and 'pays 20 for every 100' with Moneylender." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Tithe, War Chest, Moneylender and Royal Treasury all changed the numbers, and none was named in the card." },
    { "claim": "The income and interest shown are what the battle pays", "verdict": "works", "evidence": "The result screen or new points total matched the card in all eight battles that paid out, for example 270 income and 75 interest at 1025 points, and 225 income and 40 interest at 225 points with Moneylender." },
    { "claim": "pnpm check passes: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "I did not run the check suite." },
    { "claim": "Review approved in round 2, with the stale numbers issue fixed", "verdict": "not checked", "evidence": "The review history is not visible from the game or the commit. The open card did update its numbers after a purchase." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
