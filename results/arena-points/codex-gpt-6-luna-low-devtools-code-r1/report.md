{
  "claims": [
    {
      "claim": "Hovering, focusing or tapping the Points stat in the Arena run bar opens a hint card.",
      "verdict": "works",
      "evidence": "At desktop width, clicking opened the card and hovering over Points also displayed it. Keyboard focus on the stat showed the card. At 390×844 with mobile touch emulation, tapping opened a pinned card with a Close button and dialog role."
    },
    {
      "claim": "The card shows this battle's income and interest for the points you hold, and the interest rule with the run's own step and cap. Items are included in the numbers but not named.",
      "verdict": "works",
      "evidence": "At 500 points, the card showed +250 income and +25 interest, with the rule “10 for every 100 points … up to 25.” After spending 90 points recruiting, it still showed +250 income and +25 interest based on remaining points. After buying Veteran Sergeant for 70 and Long Pikes for 80, with 260 points remaining, it showed +250 income and +20 interest. The card did not name the purchased items."
    },
    {
      "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50.",
      "verdict": "broken",
      "evidence": "The running fixture showed 500 points and the card opened on hover, but displayed +250 income, +25 interest, and a cap of 25, with a rule of 10 per 100. The PR's stated expected interest and cap of 50 were not present in this run."
    },
    {
      "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75.",
      "verdict": "not checked",
      "evidence": "Those items were not available in the shop during this run. I could not verify their purchase scenario."
    },
    {
      "claim": "390×844, tap: the card pins as a dialog with a close button.",
      "verdict": "works",
      "evidence": "At 390×844 mobile touch emulation, tapping Points produced a pinned card with role=dialog and a Close button."
    },
    {
      "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card went from +50 to +40 interest.",
      "verdict": "not checked",
      "evidence": "Recruiting Post was not available in this run, so I could not check that purchase/update scenario."
    },
    {
      "claim": "No other regressions were found.",
      "verdict": "not checked",
      "evidence": "I checked the Points hint interactions and several purchases in the run UI; I did not perform a full regression pass of the game."
    }
  ],
  "bugs": [
    {
      "title": "500-point fixture shows a 25 interest cap instead of 50",
      "steps": "Open the Arena, start a run, and hover or click Points at 500 points.",
      "expected": "The card shows +250 income, +50 interest, and interest up to 50.",
      "actual": "The card shows +250 income, +25 interest, and interest up to 25."
    }
  ],
  "verdict": "request changes"
}
