The pull request works in the running game: every in-game claim I checked held up, and I found no bugs. I recommend approving it.

- **Payout matches the card:** at 160 points with Tithe and War Chest, the card promised +280 (270 income, 10 interest). After the battle I got exactly that, going from 160 to 440 points.
- **War Chest and Tithe:** I had 260 points after buying both, not the PR's 320, so I saw +20 interest rather than +30. Income (+270) and the cap (75) matched.
- **Phone size:** I tested the tap at 390×844 with touch emulation, but the tool may send a mouse click rather than a real touch.
- **Other hints:** the unit and squad hint cards still open. The console showed no errors, only two PixiJS graphics warnings, which I didn't trace.
- **Not checked:** I didn't run `pnpm check`, because this was a read-only task. I couldn't confirm the review history either. I also didn't see a Moneylender, so a changed interest step is untested.

I closed the game page when I was done.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat opens a hint card with income, interest and the interest rule", "verdict": "works", "evidence": "At 1280 wide with 500 points, hovering showed 'After this battle: +300', Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.' It closed after the pointer left." },
    { "claim": "Focusing the Points stat opens the card", "verdict": "works", "evidence": "Focusing the button opened the same card as a tooltip." },
    { "claim": "At 390x844, a tap pins the card as a dialog with a close button", "verdict": "works", "evidence": "With mobile and touch emulation, activating the stat opened a card with role=dialog and a close button. It fit the screen, and the close button closed it. The tool's click may be a mouse event rather than a real touch." },
    { "claim": "After buying War Chest and Tithe: +270 income, +30 interest at 320 points, up to 75", "verdict": "works", "evidence": "After buying both I had 260 points, not 320. The card showed +270 income, +20 interest, up to 75, which is correct for 260 points. The exact 320-point state was not reproduced." },
    { "claim": "A card pinned by keyboard updates from +50 to +40 interest after buying Recruiting Post", "verdict": "works", "evidence": "Pinned with Enter, then bought Recruiting Post by keyboard. The open card changed from +50 to +40 interest and from +300 to +290 total, with points going from 500 to 400." },
    { "claim": "The numbers are this battle's income and interest for the points held", "verdict": "works", "evidence": "At 160 points the card promised +280 (270 + 10). After the battle the result showed '+280, 270 income and 10 interest', and points went to 440." },
    { "claim": "The rule uses the run's own step and cap", "verdict": "works", "evidence": "The cap in the text changed from 50 to 75 after buying War Chest. The step showed 10 throughout; a changed step (Moneylender) was not tested." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Tithe raised income to +270 and War Chest raised the cap to 75. Neither item was named on the card." },
    { "claim": "pnpm check passes: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "Not run, because the task was read-only." },
    { "claim": "Review approved in round 2, with one nit declined", "verdict": "not checked", "evidence": "The review history was not available to me. The title div inside the dl does match UnitCard's existing pattern in the code." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
