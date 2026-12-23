```json
{
  "claims": [
    {
      "claim": "Hovering over Points at 1280px with 500 points shows +250 income, +50 interest and a cap of 50.",
      "verdict": "works",
      "evidence": "At 1280×900, hovering opened a tooltip showing +300 total, +250 income, +50 interest and 10 per 100 points, capped at 50."
    },
    {
      "claim": "Keyboard focus opens the Points hint.",
      "verdict": "works",
      "evidence": "Tabbing from Replay round 1 to Points opened the tooltip. Enter and Space pinned it, and Escape dismissed it."
    },
    {
      "claim": "At 390×844, tapping Points pins a dialog with a close button.",
      "verdict": "works",
      "evidence": "With mobile and touch emulation enabled, activating Points opened a dialog entirely within the viewport. Close dismissed it and returned focus to Points."
    },
    {
      "claim": "With War Chest and Tithe at 320 points, the card shows +270 income, +30 interest and a cap of 75.",
      "verdict": "works",
      "evidence": "Reached 320 points in round 2 with both items owned. The pinned card showed +300 total, +270 income, +30 interest and a cap of 75."
    },
    {
      "claim": "The interest rule uses the run's own step and cap.",
      "verdict": "works",
      "evidence": "Buying Moneylender changed the displayed step from 10 to 20 per 100 points. With War Chest and 510 points, interest was correctly capped at +75."
    },
    {
      "claim": "Item effects are included without naming the items.",
      "verdict": "works",
      "evidence": "Tithe, War Chest and Moneylender changed the displayed values and rule. None of their names appeared in the card."
    },
    {
      "claim": "The pinned card updates when the balance or economy changes.",
      "verdict": "works",
      "evidence": "Buying Tithe by keyboard while pinned changed interest from +50 to +40 and income from +250 to +270. Subsequent purchases also updated the open card."
    },
    {
      "claim": "Buying Recruiting Post while keyboard-pinned changes interest from +50 to +40.",
      "verdict": "not checked",
      "evidence": "Recruiting Post did not appear in the shops checked. The same 500-to-400 balance change was verified with Tithe."
    },
    {
      "claim": "The card explains the income and interest actually paid after battle.",
      "verdict": "works",
      "evidence": "Round 1 paid the previewed +290, comprising 270 income and 20 interest. Round 2 paid the previewed +310, comprising 270 income and 40 interest. Both subsequent balances matched."
    },
    {
      "claim": "pnpm check passed lint, typecheck and 182 tests with one skipped.",
      "verdict": "not checked",
      "evidence": "Did not run the automated checks during read-only browser verification."
    },
    {
      "claim": "The second review round approved the change.",
      "verdict": "not checked",
      "evidence": "Did not independently verify the review history."
    }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
