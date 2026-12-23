I checked the Points card in the running game and found no bugs. I closed the browser when done.

- **Hover at 1280 wide:** a fresh run with 500 points showed "After this battle: +300", Income +250, Interest +50, and "Interest pays 10 for every 100 points you keep, up to 50."
- **War Chest:** I couldn't reproduce the PR's exact 320-point example, because the shop is random and Tithe never appeared alongside War Chest. I bought War Chest alone at 85 points. The open card then read "up to 75" and interest +0, which is right for 85 points.
- **Tithe:** I saw it in the shop but never bought it, so the income change from Tithe was not checked.
- **Tap at 390×844:** tapping the stat pinned a "Points" dialog with a close button. The Close button dismissed it. The card also opened on the Tactics step.
- **Keyboard pin, then a purchase:** focus plus Enter pinned the card as a dialog at 405 points (+40 interest), and Escape closed it. I could not do the PR's exact keyboard sequence.
  - A real pointer click on a Recruit button dismissed the card, so I did the purchases as programmatic clicks that left it open.
  - With the card open, buying Cavalry moved it from +30 to +10 interest, matching the 175 points left. Selling a squad and buying War Chest also updated it live.
  - I did not buy Recruiting Post, which is the PR's example, so that exact case was not checked.
- **Items named:** none of the cards I opened named an item.
- **Regressions:** the Archers hint card still opened, and the console showed no errors, only warnings.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card", "verdict": "works", "evidence": "Hover opened the card at 1280 wide. Keyboard focus plus Enter pinned it as a dialog. Tapping at 390×844 pinned it as a dialog with a Close button, including on the Tactics step. Escape and Close dismissed it." },
    { "claim": "Card shows this battle's income and interest for held points (1280 wide, 500 points: +250 income, +50 interest, up to 50)", "verdict": "works", "evidence": "The card read +300 total, Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "Interest rule uses the run's own step and cap (War Chest and Tithe: +270 income, +30 interest, up to 75)", "verdict": "works", "evidence": "I could only check the cap and interest. After buying War Chest at 85 points the card read 'up to 75' and interest +0. The Tithe income effect and the exact 320-point example were not checked." },
    { "claim": "Open card updates instead of keeping the numbers it opened with (e.g. after buying)", "verdict": "works", "evidence": "With the card open, interest went +40 to +30 to +10 as purchases dropped points from 405 to 305 to 175. Selling a squad and buying War Chest also updated it. A pointer click on a Recruit button closed the card, so I used programmatic clicks. Buying Recruiting Post specifically was not checked." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "After buying War Chest the card showed the changed cap (75) without naming the item." },
    { "claim": "pnpm check passes (lint, typecheck, 182 tests)", "verdict": "not checked", "evidence": "I did not run the repo's checks." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
