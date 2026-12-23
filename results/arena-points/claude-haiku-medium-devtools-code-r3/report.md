Verdict: approve. I found no bugs. Every claim I could reproduce in the running game matched the card, and the battle result matched the card's "after this battle" number.

**What I checked**

- **Hover, 1280 wide, 500 points (no items):** the card showed Income +250, Interest +50, "up to 50" (screenshot and card text).
- **War Chest and Tithe:** I could not reach the PR's exact 320-point state with both bought. Tithe only appeared after a reroll, which cost 20 points. Each piece checked out on its own:
  - At 320 points with War Chest only: +250 income, +30 interest, up to 75.
  - At 200 points with War Chest and Tithe: +270 income, +20 interest, up to 75. Tithe's +20 income is included.
- **Tap, 390×844:** the card opened as a `role="dialog"` with a close button. Close removed it and returned focus to the Points button.
- **Keyboard pin and live update:** focusing the Points button showed the card. Enter pinned it, focus moved to the close button, and Enter on a Buy button updated the open card live. The PR's exact example (Recruiting Post, +50 to +40) was not reproducible, so I used the same mechanism: at 340 points, buying Recruiting Post moved interest from +30 to +20. Buying Better Bows earlier moved it from +20 to +0. Escape closed the pinned card and refocused the trigger.
- **Items not named:** the card text names no items, while items are counted in the income figure.
- **Run's own cap:** with Mercenary Captain (cap reduced by 25), the card read "up to 25" and interest +25. I did not check the step: Moneylender never appeared in the shop, so a different step was never tested.
- **Battle result:** with 70 points the card said "After this battle: +270" and the result said "+270, Round income". With 420 points and Mercenary Captain the card said +275 (250 income + 25 interest), and the result said "+275, 250 income and 25 interest".

**Observations, not counted as bugs**

- At 390 px the Points stat label is hidden, so the button's accessible name is just "70 points". The hidden label is existing CSS, but the PR now makes this element a button, so a screen reader gets no "Points" name. The button's description also includes the card's "Close" text.
- Unrelated to the PR and not investigated: both battles ended in "Defeat" with the message "Without orders the troops just charged", even after I typed "Everyone... attack!" in Tactics.

**Housekeeping**

- I opened no new pages. I navigated the one existing tab (`http://localhost:5173`) and left it open.
- I abandoned a test run I had started earlier, then started a new run. That run is in progress at Round 2, with the Mercenary Captain item and 695 points.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat opens a hint card with this battle's income and interest (1280 wide, 500 points, no items: +250 income, +50 interest, up to 50)", "verdict": "works", "evidence": "Hover on the Points button showed a tooltip with 'After this battle: +300', Income +250, Interest +50, and 'Interest pays 10 for every 100 points you keep, up to 50.' Screenshot taken." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "The exact 320-point state with both items was not reproduced. Tithe only appeared in the shop after a reroll, which changed the points. Pieces checked separately: with War Chest at 320 points, the card showed +250 income, +30 interest, up to 75. With War Chest and Tithe at 200 points, it showed +270 income, +20 interest, up to 75." },
    { "claim": "At 390×844, tapping the Points stat pins the card as a dialog with a close button", "verdict": "works", "evidence": "Tap gave the card class 'hint-card pinned', role='dialog', aria-expanded='true', and a .hint-close button (44×44). Clicking Close removed the card, set aria-expanded='false', and returned focus to the Points button." },
    { "claim": "Card pinned by keyboard: buying Recruiting Post changes the open card's interest (the PR's example: +50 to +40)", "verdict": "works", "evidence": "Focus showed the card, Enter pinned it (role=dialog, focus on close). Enter on 'Buy Recruiting Post for 100 points' moved the card from Interest +30 to +20 (points 340 to 240, 'After this battle' +300 to +290). The PR's exact +50 to +40 numbers were not reproduced; the same mechanism was checked at different values. A Better Bows purchase also updated the open card live, from +20 to +0." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "With War Chest and Tithe owned, the card showed only the numeric breakdown and the interest rule. No item names appeared in the card text." },
    { "claim": "The card states the interest rule with the run's own step and cap", "verdict": "works", "evidence": "With Mercenary Captain (cap lowered by 25), the card read 'Interest pays 10 for every 100 points you keep, up to 25.' with Interest +25. The step was not varied: Moneylender never appeared in the shop, so a different step was not tested." },
    { "claim": "Hovering, focusing or tapping the Points stat opens the card", "verdict": "works", "evidence": "Hover: card opened. Focus (JS .focus() on the button): card opened with the same numbers. Tap: pinned dialog (see above)." },
    { "claim": "The card's numbers match what the battle pays (checked beyond the PR text)", "verdict": "works", "evidence": "Round 1 with 70 points: card said After this battle +270, result said +270 'Round income'. Round with 420 points and Mercenary Captain: card said +275 (250 income + 25 interest), result said '+275, 250 income and 25 interest'." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
