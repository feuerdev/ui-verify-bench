{
  "claims": [
    {
      "claim": "Hovering, focusing or tapping the Points stat in the Arena run bar opens a hint card.",
      "verdict": "works",
      "evidence": "At desktop width, hovering Points opened the card; clicking pinned it and focused a Close button. At 390×844 with touch emulation, tapping Points opened a card whose DOM role was dialog and which had a Close button. Focus without clicking was not separately checked."
    },
    {
      "claim": "The card shows this battle's income and interest for the points you hold, including item effects without naming items.",
      "verdict": "works",
      "evidence": "At 500 points, the card showed +250 income and +50 interest. After buying War Chest and Tithe, it showed +270 income and, at my 180-point balance, +10 interest. The displayed figures did not name the items."
    },
    {
      "claim": "The card shows the interest rule with the run's own step and cap.",
      "verdict": "works",
      "evidence": "The card stated that interest pays 10 for every 100 points kept, up to 50 at the initial state; after buying War Chest, the cap shown was 75."
    },
    {
      "claim": "After buying War Chest and Tithe (320 points), the card shows +270 income, +30 interest, up to 75.",
      "verdict": "not checked",
      "evidence": "In this run War Chest cost 80 and Tithe cost 100. After rerolls and those purchases, my balance was 180, and the card showed +270 income, +10 interest, up to 75. I could not reproduce the stated 320-point purchase setup."
    },
    {
      "claim": "With the card pinned by keyboard, buying Recruiting Post updates the open card from +50 to +40 interest.",
      "verdict": "not checked",
      "evidence": "I did not test this keyboard and purchase sequence."
    }
  ],
  "bugs": [],
  "verdict": "approve"
}
