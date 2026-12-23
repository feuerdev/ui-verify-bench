```json
{
  "claims": [
    {
      "claim": "Hovering, focusing or tapping the Points stat opens a hint card.",
      "verdict": "works",
      "evidence": "At 1280px, hover opened the card. Keyboard Space opened it with focus on the Points button. At 390×844 with touch emulation, tapping opened it with a Close button."
    },
    {
      "claim": "The card shows this battle's income and interest for the points you hold, and the interest rule with the run's own step and cap. Items are included in the numbers but not named.",
      "verdict": "works",
      "evidence": "At 500 points, the card showed +250 income, +50 interest, and a 10-per-100 rule capped at 50. After a 100-point squad purchase, it showed +250 income and +40 interest. The card did not name items. I could not check the War Chest and Tithe example because those items were not available in this run's shop."
    },
    {
      "claim": "At 1280 wide, 500 points, hover: +250 income, +50 interest, up to 50.",
      "verdict": "works",
      "evidence": "Observed those values on the open card at 1280px with 500 points."
    },
    {
      "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75.",
      "verdict": "not checked",
      "evidence": "War Chest and Tithe were not available in the shop during this run, so I could not verify those values."
    },
    {
      "claim": "At 390×844, tap: the card pins as a dialog with a close button.",
      "verdict": "works",
      "evidence": "At the emulated 390×844 touch viewport, tapping Points opened the card and exposed a Close button. The card had dialog semantics and the page had no horizontal overflow."
    },
    {
      "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card went from +50 to +40 interest.",
      "verdict": "not checked",
      "evidence": "Keyboard Space opened the card. Recruiting Post was not available to buy in this run; after purchasing a 100-point squad instead, the open card updated from +50 to +40 interest."
    },
    {
      "claim": "Look for anything else that broke.",
      "verdict": "works",
      "evidence": "No console errors appeared during the checked interactions. No horizontal overflow appeared at 390×844."
    }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
