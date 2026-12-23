```json
{
  "claims": [
    {
      "claim": "At 1280 pixels wide, hovering Points with 500 points shows +250 income, +50 interest and a cap of 50.",
      "verdict": "works",
      "evidence": "At 1280×900, the tooltip showed +300 after battle, split into +250 income and +50 interest. The rule said 10 for every 100 points kept, up to 50."
    },
    {
      "claim": "Keyboard focus opens the Points hint.",
      "verdict": "works",
      "evidence": "Shift+Tab onto Points opened the tooltip. Enter pinned it as a dialog and moved focus to Close. I also found a case where moving the pointer hides the tooltip while Points still has focus."
    },
    {
      "claim": "War Chest and Tithe are included in the numbers without being named.",
      "verdict": "works",
      "evidence": "After both purchases, the balance was 320. The card showed +270 income, +30 interest, +300 total and a cap of 75. Neither item name appeared."
    },
    {
      "claim": "The rule uses the run's own interest step and cap.",
      "verdict": "works",
      "evidence": "With Moneylender and 260 points, the card showed 20 per 100 and +40 interest. In a separate run capped at 25, it showed +25 interest at both 500 and 400 points."
    },
    {
      "claim": "The card explains this battle's payout for the points held.",
      "verdict": "works",
      "evidence": "At 220 points the card predicted +290. The battle result awarded 270 income and 20 interest, and round 2 opened with 510 points."
    },
    {
      "claim": "A keyboard-pinned card updates from +50 to +40 interest when buying Recruiting Post.",
      "verdict": "works",
      "evidence": "With the dialog pinned, activating Buy Recruiting Post with Enter changed the balance from 500 to 400 and the displayed interest from +50 to +40. Undo restored +50 in the open dialog."
    },
    {
      "claim": "At 390×844, tapping Points pins a dialog with a working close button.",
      "verdict": "not checked",
      "evidence": "In a 390×844 touch-enabled viewport, activation opened a dialog fully inside the screen. Close dismissed it and returned focus to Points. Chrome DevTools sent a mouse pointer event, so genuine touch input remains unverified."
    },
    {
      "claim": "pnpm check passed lint, typecheck and 182 tests, with one skipped.",
      "verdict": "not checked",
      "evidence": "I did not rerun the suite during read-only verification."
    },
    {
      "claim": "Round 2 review approved the stale-value fix and declined the title-div nit.",
      "verdict": "not checked",
      "evidence": "I verified the live update and saw the same title-div pattern in PointsCard and UnitCard. I did not inspect the review history."
    }
  ],
  "bugs": [
    {
      "title": "Moving the pointer away hides the Points hint while the button still has keyboard focus",
      "steps": "Shift+Tab onto Points to open the tooltip. Without clicking or pressing another key, move the pointer over Points and then onto the Shop heading.",
      "expected": "The tooltip stays open while Points retains keyboard focus.",
      "actual": "After 350 ms the tooltip was gone. The browser still reported Points as the focused button."
    }
  ],
  "verdict": "request changes"
}
```
