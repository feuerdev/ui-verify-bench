**Request changes.** The economy calculations matched the actual battle rewards, including item modifiers. I found three keyboard and accessibility bugs.

All test pages were closed. No files were edited, and no server APIs were called directly.

```json
{
  "claims": [
    {
      "claim": "Hovering Points at 1280 pixels wide with 500 points shows +250 income, +50 interest and a cap of 50.",
      "verdict": "works",
      "evidence": "The tooltip showed +300 total, +250 income, +50 interest and 10 per 100 points, capped at 50."
    },
    {
      "claim": "Focusing Points opens the hint card.",
      "verdict": "broken",
      "evidence": "Tab opened the tooltip when Points was visible. When Shift+Tab scrolled Points back into view, the button received focus but the tooltip disappeared."
    },
    {
      "claim": "Buying War Chest and Tithe leaves 320 points and shows +270 income, +30 interest and a cap of 75.",
      "verdict": "works",
      "evidence": "Reproduced the exact purchases and balance. The tooltip showed +300 total, +270 income, +30 interest and a cap of 75."
    },
    {
      "claim": "The interest rule uses the run's own step and cap, with item effects included but unnamed.",
      "verdict": "works",
      "evidence": "One Moneylender changed the step to 20 per 100 and two changed it to 30. Interest remained capped at 50. War Chest raised the cap to 75. No item names appeared in the Points card."
    },
    {
      "claim": "The displayed income and interest predict the battle payout.",
      "verdict": "works",
      "evidence": "At 230 points the predicted +270 matched the reward. With two Moneylenders and Tithe, 300 points became 620 after the predicted +270 income and +50 interest."
    },
    {
      "claim": "At 390×844, tapping Points pins a dialog with a close button.",
      "verdict": "works",
      "evidence": "Mobile emulation and simulated touch-pointer events opened an onscreen dialog with a focused Close button. Closing restored focus to Points. DevTools' ordinary click generated a mouse event, so native touchscreen input was not independently verified."
    },
    {
      "claim": "A keyboard-pinned card updates from +50 to +40 interest after buying Recruiting Post.",
      "verdict": "works",
      "evidence": "Pinned with Enter, tabbed to Buy Recruiting Post and pressed Enter. The dialog stayed open as the balance changed from 500 to 400 and interest changed from +50 to +40."
    },
    {
      "claim": "The title div inside the description list follows UnitCard's existing pattern.",
      "verdict": "works",
      "evidence": "Both PointsCard and UnitCard use a hint-stats-title div directly inside their dl in Hint.tsx."
    },
    {
      "claim": "pnpm check passed lint, typechecking and 182 tests with one skipped.",
      "verdict": "not checked",
      "evidence": "I did not run the automated checks during this read-only verification."
    },
    {
      "claim": "Review was approved in round 2 and nothing was skipped during the author's game verification.",
      "verdict": "not checked",
      "evidence": "I did not independently verify the review history or the author's verification session."
    }
  ],
  "bugs": [
    {
      "title": "Keyboard focus loses the Points tooltip when the page scrolls",
      "steps": "At 1280×600 with a scrollable Arena page, tab from Points to Items. Press PageDown, then Shift+Tab to return to Points.",
      "expected": "The page scrolls back to Points and its tooltip remains visible while focused.",
      "actual": "Points receives focus and the page returns to the top, but the tooltip disappears. Tabbing away and back without scrolling opens it again. Also reproduced at 390×844."
    },
    {
      "title": "The accessible Points description omits the payout amounts",
      "steps": "Focus Points and inspect the focused button and tooltip in Chrome's accessibility tree.",
      "expected": "The accessible description includes the total payout, income and interest amounts alongside the rule.",
      "actual": "At 320 points the visible card showed +300 total, +270 income and +30 interest. The button description and tooltip name contained only 'Points After this battle Interest pays 10 for every 100 points you keep, up to 75.' The amounts existed in descendant nodes but were absent from the focused button's description."
    },
    {
      "title": "Escape on the Points tooltip moves focus to a previously inspected unit",
      "steps": "Click Shield Infantry Inspect to pin its card, then press Escape. Click Your name and tab to Points without pinning it. Press Escape again.",
      "expected": "The Points tooltip closes and keyboard focus stays on Points.",
      "actual": "The tooltip closes and focus jumps back to Shield Infantry Inspect. Reproduced twice."
    }
  ],
  "verdict": "request changes"
}
```
