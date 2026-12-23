I've finished testing and closed my page, and I'm writing up the report now: **approve**. All four in-game claims held, and I found no bugs.

**Other checks that passed**
- **Payout:** the card forecast +280 (270 income, 10 interest) before a battle, and the game paid exactly that. In round 2, at 470 points, it showed +40 interest.
- **Updates:** after Undo of Recruiting Post, a reopened card showed +50 interest again.
- **Closing:** Escape closed it and returned focus to the Points button. The close button, an outside press, scrolling and a second click on the stat also closed it.
- **Layout:** the card fit on screen at 320, 390, 768 and 1280 wide. It also worked on the Tactics step.
- **Console:** the only warnings were PixiJS texture ones, plus a form-field notice; neither looked related to this change.

**Limits**
- **Tap:** this was a click in an emulated 390×844 touch screen, not a real finger.
- **Not tried in the game:** Moneylender, Royal Treasury and Mercenary Captain.
- **Not run:** `pnpm check`, and I couldn't check the review history.
- **Test data:** to get the right shop offers I abandoned and restarted a number of runs through the UI. The last one is still in progress at round 2, in a separate browser context.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card with this battle's income and interest and the interest rule with the run's step and cap; items are included in the numbers but not named", "verdict": "works", "evidence": "Hover and focus gave a tooltip; click, Enter and emulated tap gave a pinned dialog. War Chest and Tithe changed the cap and income with neither item named. A forecast of +280 matched the actual battle payout (270 income, 10 interest)." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "The card showed After this battle +300, Income +250, Interest +50, 'up to 50'." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "At 320 points the card showed +300, Income +270, Interest +30, 'up to 75'." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "In an emulated touch viewport, clicking the stat gave role=dialog with a 44x44 close button that closed it. The card sat within the screen." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card went from +50 to +40 interest", "verdict": "works", "evidence": "Pinned with Enter, then bought with Enter. The card stayed open and changed from +50 to +40 interest (total +300 to +290) at 400 points." },
    { "claim": "pnpm check: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "I did not run it." },
    { "claim": "Review approved in round 2; the round 1 stale-numbers bug is fixed", "verdict": "not checked", "evidence": "The review history was not checked. The open card did update live after a purchase." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
