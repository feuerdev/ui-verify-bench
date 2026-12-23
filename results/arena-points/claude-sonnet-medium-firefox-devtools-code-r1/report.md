I found no bugs, so my verdict is **approve**. The Points card showed the right numbers and rule in every state I tried. Its round 1 prediction of +280 (270 income, 10 interest) matched the actual payout exactly, and the points went from 165 to 445.

**Differences from the PR's test setup**
- **War Chest and Tithe:** the shop offered them at different points, so I never had 320. With both bought at 180 points, the card read +270 income, +10 interest, up to 75, which is correct for 180.
- **Recruiting Post:** I bought it in round 2 with the card pinned by keyboard. Points went from 445 to 345 and interest from +40 to +30, not the PR's +50 to +40.
- **Tap:** I used a mouse click at 390×844, so real touch input was not tested.
- **`pnpm check` and review history:** not checked.

**Also checked, with no problems**
- Undo, reroll and Moneylender each updated the open card. With Moneylender it read "pays 20" and +40 interest at 205 points.
- Escape and the close button closed the card and returned focus to Points. A second click or moving the mouse away also closed it.
- The card worked on the Tactics step, and hovering a squad on the battlefield still opened its unit card.
- The console showed no errors. It had a few PixiJS "destroyed while still bound" warnings.

I closed the tab I opened. The test run is still in the game, at round 2.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card", "verdict": "works", "evidence": "Hover and Tab focus opened a tooltip; Enter or click pinned it as a dialog. Tap was tested only as a mouse click at 390x844." },
    { "claim": "The card shows this battle's income and interest for the points held", "verdict": "works", "evidence": "500 pts: +250/+50; 350: +270/+30; 165: +270/+10. The predicted +280 matched the round 1 payout (270 income, 10 interest)." },
    { "claim": "The card states the interest rule with the run's own step and cap", "verdict": "works", "evidence": "Default 'pays 10 ... up to 50'; with War Chest 'up to 75'; with Moneylender 'pays 20'." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Tithe raised income to 270, War Chest the cap to 75, Moneylender the step to 20; the card named none of them." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Exactly these values, total +300." },
    { "claim": "After War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "The exact 320-point state was not reproduced. With both items at 180 points: +270, +10, up to 75, which matches the rule." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "Mouse click at 390x844 gave role=dialog with a close button, card within the viewport, and close dismissed it. Real touch not tested." },
    { "claim": "Card pinned by keyboard, then buying Recruiting Post updates the open card", "verdict": "works", "evidence": "445 to 345 points: the open dialog went from +40 to +30 interest. The PR's +50 to +40 is the same behavior from 500 points." },
    { "claim": "pnpm check passes: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "Review approved in round 2 after a round 1 stale-numbers fix", "verdict": "not checked", "evidence": "Review history was not inspected. The open card did update live in the game." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
