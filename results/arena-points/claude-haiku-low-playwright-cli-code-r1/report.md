All claims I could check in the running game hold. I used the shop's Haggler instead of Recruiting Post for the keyboard live-update check, and I simulated the tap with a mouse click.

**What I observed**

- **Hover at 1280 wide, 500 points:** the card read "After this battle: +300", Income +250, Interest +50, "up to 50". Matches the PR.
- **After buying War Chest (80) and Tithe (100), 320 points:** Income +270, Interest +30, "up to 75". Matches the PR. The card names no items, and the numbers include the Tithe and War Chest effects.
- **390×844, tap:** Playwright's `tap()` is unavailable without touch support, so I used `click()`. That pinned the card as `role="dialog"` named "Points" with a Close button, which matches the PR. I did not test a real touch.
- **Keyboard pin and live update:** focusing the Points button and pressing Enter pinned the card. Recruiting Post was not in the shop, so I focused "Buy Haggler" (70) and pressed Enter while the card stayed pinned. The open card went from +30 to +20 interest, and the total from +300 to +290. The card updates live.
- **Actual payout:** after recruiting Spearmen (150 points left), the card showed +280 (Income +270, Interest +10). Fighting round 1 paid "+280 points, 270 income and 10 interest". Round 2 at 430 points showed +310 (Income +270, Interest +40).
- **Console:** no error-level messages.

**Observation (not a bug, no change requested):** at 390 wide, the Points button's accessible name is "320 points" because the "Points" label is hidden at that width. The dialog itself is still labelled "Points".

Browser closed.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat at 1280 wide with 500 points shows +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Hover card: 'After this battle: +300', Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "After buying War Chest and Tithe (320 points) the card shows +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Hover card at 320 points: Income +270, Interest +30, 'up to 75.' The card names no items." },
    { "claim": "At 390×844, tapping the Points stat pins the card as a dialog with a close button", "verdict": "works", "evidence": "Playwright tap() is unavailable without touch support, so I used click(). The card became role=dialog named 'Points' with a 'Close' button, and Close dismissed it. A real touch was not tested." },
    { "claim": "Card pinned by keyboard, then buying Recruiting Post changes the open card from +50 to +40 interest", "verdict": "not checked", "evidence": "Recruiting Post was not in the shop. I substituted Buy Haggler (70) with the card pinned by keyboard: the open card went from Interest +30 to +20 (total +300 to +290), so the live update works. The exact Recruiting Post case was not run." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "With War Chest and Tithe owned, Income was +270 (Tithe's +20 included) and the cap was 75 (War Chest's +25 included). The card text names no items." },
    { "claim": "The interest rule shown uses the run's own step and cap", "verdict": "works", "evidence": "Card text read 'Interest pays 10 for every 100 points you keep, up to 50' before War Chest and 'up to 75' after." },
    { "claim": "The 'after this battle' figure matches what the battle pays (extra check, not a PR claim)", "verdict": "works", "evidence": "Hover showed +280 (270 income, 10 interest) before Fight. Round 1 rewards read '+280 points, 270 income and 10 interest'." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
