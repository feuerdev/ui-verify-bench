{
  "claims": [
    {
      "claim": "Hovering, focusing or tapping the Points stat opens a hint card with this battle's income and interest for the points you hold, and the interest rule with the run's own step and cap. Items are included in the numbers but not named.",
      "verdict": "works",
      "evidence": "At 500 points, hovering opened the card showing +250 income, +50 interest, and the rule of 10 per 100 points, up to 50. After buying Tithe and Recruiting Post, with 300 points remaining, it showed +270 income and +30 interest. Keyboard focus followed by Enter opened the card. At 390×844 with mobile/touch emulation, tapping opened a pinned card with role=dialog and a Close button. The displayed calculation included the purchased items' income bonus without naming them."
    },
    {
      "claim": "After buying War Chest and Tithe, 320 points gives +270 income, +30 interest, up to 75.",
      "verdict": "not checked",
      "evidence": "Those items were not offered in this run's shop. With Tithe and Recruiting Post instead, 300 remaining points showed +270 income, +30 interest, and a cap of 50."
    },
    {
      "claim": "A card pinned by keyboard stays open and updates from +50 to +40 interest after buying Recruiting Post.",
      "verdict": "broken",
      "evidence": "I focused Points and pressed Enter; the pinned card opened and showed +40 interest at 400 points. After buying Recruiting Post, the card closed instead of remaining open with updated figures."
    },
    {
      "claim": "No other regressions.",
      "verdict": "works",
      "evidence": "The exercised desktop hover, keyboard opening, mobile tap, and close flows worked; no console errors were present. This is limited to the flows checked."
    }
  ],
  "bugs": [
    {
      "title": "Pinned Points hint closes when buying an item",
      "steps": "In a run, focus the Points stat and press Enter to pin its hint. Then buy Recruiting Post.",
      "expected": "The pinned hint remains open and updates to reflect the purchase and current points.",
      "actual": "The hint closes after the purchase."
    }
  ],
  "verdict": "request changes"
}
