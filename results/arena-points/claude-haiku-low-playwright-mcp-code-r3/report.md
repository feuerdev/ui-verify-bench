I found no bugs in the Points hint. Most claims hold in the running game. The exact 320-point state could not be reproduced, and the Recruiting Post and Moneylender claims were not checked.

**What I checked**

- **Hover at 1280 wide, 500 points:** the card shows "After this battle: +300", Income +250, Interest +50, "up to 50". This matches `floor(500/100)×10 = 50`, capped at 50.
- **Tithe bought (400 points):** Income +270, Interest +40, total +310, cap 50. The item's +20 is in the income figure but not named on the card.
- **War Chest bought (270 points, Tithe and War Chest owned):** Income +270, Interest +20, total +290, "up to 75". The cap is 50 + War Chest's 25.
- **The 320-point state:** the PR's exact state was not reproduced. War Chest was not offered until I rerolled, and each reroll cost points, so the run ended at 270. The formula is confirmed at 270, not at 320.
- **Keyboard pin:** focusing the stat and pressing Enter pins the card with `aria-expanded="true"`, `aria-describedby="hint-card"` and a Close button.
- **Live update while pinned:** I bought Better Bows (130) from the keyboard, with the card still pinned. Interest went from +20 to +10 and the total from +290 to +280, without reopening. The PR's exact test used Recruiting Post, which was not offered, so this is an analog.
- **Mobile tap at 390×844:** the stat opens a pinned dialog with a Close button. The screenshot shows it laid out cleanly. Close dismisses it and returns focus to the stat.
- **Desktop styling:** the stat button renders with its info icon and no visual problem.

**Not checked**

- Recruiting Post and its "+50 to +40" change. It was not in the shop.
- The step with Moneylender (interest step 10 → 20). Moneylender was not offered.

**Observations outside the PR (not counted as bugs)**

- Tithe, a whole-run item, stayed in the shop after I bought it. `offerable` in `packages/engine/src/arena/run.ts` only blocks duplicates of trait items, and this PR does not touch that code. I did not test buying it twice.
- At 390 px the "Points" label leaves the stat's accessible name ("140 points"). Wins and Lives lose their labels the same way, so this looks like existing responsive styling.

I took two screenshots, `mobile-pinned.png` and `desktop-stat.png`, into the agent folder. I closed the browser at the end.

```json
{
  "claims": [
    { "claim": "Hover at 1280 wide with 500 points shows +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Hover card text: 'AFTER THIS BATTLE: +300', Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Exact 320-point state not reproduced: War Chest was not offered until a reroll, so the run was at 270 points. At 270 with Tithe and War Chest owned the card shows +270 income, +20 interest, total +290, 'up to 75'. Tithe alone at 400 points showed +270 income, +40 interest, cap 50. The formula holds; the 320 figures were not checked directly." },
    { "claim": "390×844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "Tap on the Points stat opened role=dialog 'Points' with a 'Close' button and aria-expanded=true. Screenshot shows the card laid out cleanly. Close dismissed it and returned focus to the stat." },
    { "claim": "Card pinned by keyboard, then a purchase: open card goes from +50 to +40 interest", "verdict": "works", "evidence": "Analog only: focused the stat and pressed Enter, which pinned the card (aria-expanded=true). With the card pinned I bought Better Bows (130) from the keyboard. Interest went from +20 to +10 and the total from +290 to +280, with the card still open. Recruiting Post was not offered, so its exact +50 to +40 case was not checked." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Tithe's +20 is in the income figure (270 with Tithe vs 250 without). War Chest raises the cap to 75. The card text names neither item." },
    { "claim": "The interest rule is shown with the run's own step and cap", "verdict": "not checked", "evidence": "Cap: shown as 'up to 75' after War Chest, which matches the run. Step: the card reads 'Interest pays 10 for every 100' in every state, but I never had Moneylender (step 20), so a changed step was not checked." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
