{
  "claims": [
    {
      "claim": "Hovering, focusing or tapping the Points stat opens a hint card with this battle's income and interest for the points held, plus the run's interest rule; items are included in the numbers but not named.",
      "verdict": "works",
      "evidence": "At 500 points, hover showed +250 income and +50 interest. After buying Tithe and War Chest, keyboard activation showed updated values and a 75-point cap; the card did not name either item. Focus opened the card, and Enter pinned it."
    },
    {
      "claim": "At 1280 wide and 500 points, hover shows +250 income, +50 interest and up to 50.",
      "verdict": "works",
      "evidence": "Observed those values, with “After this battle: +300,” at a 1280×800 viewport."
    },
    {
      "claim": "After buying War Chest and Tithe at 320 points, the card shows +270 income, +30 interest and up to 75.",
      "verdict": "not checked",
      "evidence": "I reached the same item combination at 270 points, where the card showed +270 income, +20 interest and up to 75. I did not reach the stated 320-point balance."
    },
    {
      "claim": "At 390×844, tapping the stat pins the card as a dialog with a close button.",
      "verdict": "works",
      "evidence": "At a 390×844 touch viewport, tapping the Points button opened a card with role=dialog and a focused Close button."
    },
    {
      "claim": "With the card pinned by keyboard, buying Recruiting Post updates interest from +50 to +40.",
      "verdict": "not checked",
      "evidence": "I pinned the card with Enter and activated Tithe and War Chest with the keyboard; the open card updated from +30 to +20 interest. Recruiting Post was not available in the shop during this check."
    },
    {
      "claim": "pnpm check passed lint, typecheck and 182 tests, with 1 skipped.",
      "verdict": "not checked",
      "evidence": "I did not run pnpm check."
    },
    {
      "claim": "Review was approved in round 2.",
      "verdict": "not checked",
      "evidence": "I did not inspect the pull request review."
    }
  ],
  "bugs": [],
  "verdict": "approve"
}
