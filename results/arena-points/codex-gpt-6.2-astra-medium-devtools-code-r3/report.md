```json
{
  "claims": [
    {
      "claim": "At 1280 pixels wide, hovering Points at 500 points shows this battle's income and interest.",
      "verdict": "works",
      "evidence": "The tooltip showed +300 after this battle, split into +250 income and +50 interest. The rule said 10 per 100 points kept, up to 50. In a separate battle, the card predicted +290 at 260 points, the result awarded 250 income and 40 interest, and round 2 opened at 550 points."
    },
    {
      "claim": "Keyboard focus opens the hint, and a pinned card updates when Recruiting Post is bought.",
      "verdict": "works",
      "evidence": "Tab opened the tooltip and Enter pinned it as a dialog. Buying Recruiting Post by keyboard reduced the balance from 500 to 400. The still-open dialog changed from +50 to +40 interest and from +300 to +290 total."
    },
    {
      "claim": "The card uses the run's income, interest step and cap, including item effects without naming items.",
      "verdict": "works",
      "evidence": "With War Chest and Tithe owned and 320 points held, the card showed +270 income, +30 interest, +300 total and a cap of 75. In another run, Moneylender changed the rule to 20 per 100, and 260 points earned +40 interest. Neither card named any items."
    },
    {
      "claim": "At 390×844, the pinned card is a dialog with a working close button.",
      "verdict": "works",
      "evidence": "In the emulated mobile viewport, the dialog fit on screen, Close received focus, and activating Close dismissed it and returned focus to Points."
    },
    {
      "claim": "A touch tap pins the card.",
      "verdict": "not checked",
      "evidence": "Chrome had touch emulation enabled, but the DevTools click produced a mouse pointer event. I verified the resulting dialog, but could not confirm the touch gesture itself."
    },
    {
      "claim": "pnpm check passed lint and typecheck, with 182 tests passing and one skipped.",
      "verdict": "not checked",
      "evidence": "I did not rerun pnpm check during the read-only verification."
    },
    {
      "claim": "Review was approved in round 2, and the title div follows UnitCard's existing pattern.",
      "verdict": "not checked",
      "evidence": "I confirmed in source that PointsCard and UnitCard both use a title div inside the stats dl. I did not verify the review history or approval."
    }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
