Verdict: approve. I found no bugs in the parts I could reach. Two claims are only partly covered: the War Chest + Tithe numbers, and the exact Recruiting Post figures.

What I checked, in the local game at 1280 and 390 wide:

- **Hover card:** at 500 points it showed income +250, interest +50, cap 50, which matches the PR.
- **Live updates:** with the card pinned by keyboard, a reroll moved it from +50 to +40 interest, and buying Recruiting Post moved it from +40 to +30. I did not reproduce the PR's exact 500→400 purchase.
- **Run's own rules:** War Chest raised the cap to 75, and Moneylender changed the text to "Interest pays 20 for every 100" with +20 interest at 170. Items show only as numbers and rule text, not by name.
- **Mobile tap:** tapping Points pinned the card as a dialog with a Close button, which dismissed it. The layout fits the 390×844 screen.
- **Focus and console:** focusing the button opens the card, and the console showed no errors.

Gaps and things I did not do:

- I never got Tithe into the shop, so the "+270 income" figure is unchecked. Rerolls are random and each one costs more.
- I did not run `pnpm check`; the PR's test results are taken as stated.
- During testing I abandoned my first local run and started a new one, and I spent points on rerolls. This only affected my own test state.

Observation, not a bug: on the mobile layout the Points button's accessible name is just "380 points" (the "Points" label is hidden), while on desktop it is "Points 500 points".

```json
{
  "claims": [
    { "claim": "Hovering the Points stat at 1280 wide with 500 points shows +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Hover tooltip at 500 points read 'After this battle: +300', Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "War Chest bought at 480 → 400 points: cap read 'up to 75', interest +40 (correct). Tithe never appeared in the shop after rerolls, so the 320-point state and the +270 income figure were not reached." },
    { "claim": "At 390×844, tapping the Points stat pins the card as a dialog with a close button", "verdict": "works", "evidence": "iPhone 15 emulated session, tap on Points (380): dialog 'Points' with a 'Close' button, 'After this battle: +280', Income +250, Interest +30. Screenshot shows it fits the screen. Tapping Close removed the dialog." },
    { "claim": "Card pinned by keyboard, then buying Recruiting Post drops the open card's interest (PR example +50 to +40)", "verdict": "works", "evidence": "Focused the Points button and pressed Enter at 500: dialog opened at +50. A reroll (500→480) changed the open card to +40 with no reopen. Buying Recruiting Post (480→380) changed it to +30, total +280. Exact 500→400 purchase not reproduced; same mechanism confirmed." },
    { "claim": "The card shows the interest rule with the run's own step and cap", "verdict": "works", "evidence": "Default step: 'Interest pays 10 for every 100 points you keep, up to 50' (before War Chest). With War Chest: 'up to 75'. After buying Moneylender at 170 points: 'Interest pays 20 for every 100 points you keep, up to 50', interest +20." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "War Chest (cap) and Moneylender (step) changed the card's numbers and rule text. The card names neither item. Income-changing items (Tithe, Royal Treasury) were not checked." },
    { "claim": "Focusing the Points stat opens the hint card", "verdict": "works", "evidence": "Focusing the button at 150 points showed the tooltip with 'After this battle: +260', Income +250, Interest +10." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
