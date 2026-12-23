{
  "claims": [
    {
      "claim": "Hovering, focusing or tapping the Points stat opens a hint card.",
      "verdict": "broken",
      "evidence": "At 1280×900, focusing Points and pressing Enter opened the card. At 390×844 with touch emulation, tapping Points opened it. Hovering Points at 1280×900 did not open the card; the pointer was over the button, and the card was absent from the page snapshot."
    },
    {
      "claim": "The card shows this battle's income and interest, plus the run's interest step and cap.",
      "verdict": "works",
      "evidence": "At 500 points, the card showed +250 income, +50 interest, and the rule of 10 per 100 points kept, up to 50. After purchases, it showed current run values and the updated cap."
    },
    {
      "claim": "Items are included in the numbers but are not named in the card.",
      "verdict": "works",
      "evidence": "After buying War Chest and Moneylender, the card's totals reflected the current run state, while its text showed the income, interest, and rule without naming either item."
    },
    {
      "claim": "After buying War Chest and Tithe for 320 points, the card shows +270 income and +30 interest.",
      "verdict": "not checked",
      "evidence": "The shop offered different items in this run; I did not obtain and buy Tithe."
    },
    {
      "claim": "At 390×844, tapping opens a pinned dialog with a close button.",
      "verdict": "works",
      "evidence": "At 390×844 with touch emulation, tapping Points opened the card. The screenshot showed a close control and the card over the game content."
    },
    {
      "claim": "A keyboard-pinned card updates its interest after a purchase.",
      "verdict": "works",
      "evidence": "With the card opened by keyboard, keyboard purchases changed points from 180 to 100 to 30. The open card stayed visible and interest updated from +10 to +0."
    },
    {
      "claim": "After buying Recruiting Post, the pinned card changes from +50 to +40 interest.",
      "verdict": "not checked",
      "evidence": "I bought Recruiting Post while the card was open on mobile, but that purchase closed the card. The stated +50 to +40 scenario was not reproduced."
    }
  ],
  "bugs": [
    {
      "title": "Hovering Points does not open the hint card",
      "steps": "At 1280×900, move the pointer over the Points stat while the card is closed.",
      "expected": "The Points hint card opens.",
      "actual": "The pointer was over the Points button, but the hint card remained closed."
    }
  ],
  "verdict": "request changes"
}
