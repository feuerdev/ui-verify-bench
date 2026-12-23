```json
{
  "claims": [
    {
      "claim": "Hovering or focusing Points opens the hint. At 1280 pixels wide and 500 points, it shows +250 income and +50 interest, capped at 50.",
      "verdict": "works",
      "evidence": "Hover and focus each opened a tooltip showing +300 after this battle, split into +250 income and +50 interest. The rule read “Interest pays 10 for every 100 points you keep, up to 50.”"
    },
    {
      "claim": "The card uses the run’s income, interest step and cap, including item effects without naming items.",
      "verdict": "works",
      "evidence": "With Tithe and War Chest and 230 points held, the card showed +270 income, +20 interest and a cap of 75. In a Moneylender run, the displayed step changed to 20 per 100. Neither card named the items."
    },
    {
      "claim": "At exactly 320 points after buying War Chest and Tithe, the card shows +270 income and +30 interest, capped at 75.",
      "verdict": "not checked",
      "evidence": "Shop rerolls left 230 points in the run where I bought both items. I verified the income and cap together, but did not observe the exact 320-point example."
    },
    {
      "claim": "At 390×844, tapping Points pins the card as a dialog with a Close button.",
      "verdict": "works",
      "evidence": "Activating Points in Chrome’s 390×844 touch emulation opened a dialog and focused Close. Activating Close dismissed it and returned focus to Points."
    },
    {
      "claim": "A keyboard-pinned card updates from +50 to +40 interest when buying Recruiting Post.",
      "verdict": "works",
      "evidence": "I pinned Points with Enter and activated Buy Recruiting Post with Enter. The balance fell from 500 to 400, and the still-open dialog showed +40 interest and +290 total. A pointer click on Buy dismissed the dialog."
    },
    {
      "claim": "The title div inside the stats dl follows UnitCard’s existing pattern.",
      "verdict": "works",
      "evidence": "I inspected PointsCard and UnitCard in Hint.tsx. Both put a hint-stats-title div first inside the stats dl."
    },
    {
      "claim": "pnpm check passed lint and typecheck, with 182 tests passed and one skipped.",
      "verdict": "not checked",
      "evidence": "I did not rerun pnpm check during this read-only verification."
    },
    {
      "claim": "Review was approved in round 2, and the original fixture-backed agent-browser verification skipped nothing.",
      "verdict": "not checked",
      "evidence": "I verified the running game with Chrome DevTools. I did not inspect the prior review, browser session or server launch environment."
    }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
