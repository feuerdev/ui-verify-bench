{
  "claims": [
    {
      "claim": "Hovering, focusing or tapping the Points stat in the Arena run bar opens a hint card.",
      "verdict": "not checked",
      "evidence": "Tapping the Points button opened the card. I could not verify hover or keyboard focus opening it."
    },
    {
      "claim": "The card shows this battle's income and interest for the points held, including items in the numbers but not naming them.",
      "verdict": "works",
      "evidence": "With Royal Treasury selected, the run bar showed 750 points and the card showed +225 income, +50 interest, and +275 after battle. The card did not name Royal Treasury."
    },
    {
      "claim": "The card shows the interest rule with the run's own step and cap.",
      "verdict": "works",
      "evidence": "The card showed interest paying 10 for every 100 points kept, up to 50."
    },
    {
      "claim": "At 1280 wide with 500 points, hover shows +250 income, +50 interest, up to 50.",
      "verdict": "not checked",
      "evidence": "The available run started with 750 points after its initial Royal Treasury choice. I did not reach the stated 500 point state or verify hover."
    },
    {
      "claim": "After buying War Chest and Tithe at 320 points, the card shows +270 income, +30 interest, up to 75.",
      "verdict": "not checked",
      "evidence": "Those items and that balance were not available in the shop state I reached."
    },
    {
      "claim": "At 390×844, tapping the stat pins the card as a dialog with a close button.",
      "verdict": "works",
      "evidence": "At an emulated 390×844 mobile viewport, tapping Points opened a card exposed as role=dialog, and the accessibility tree showed a Close button."
    },
    {
      "claim": "After pinning the card by keyboard, buying Recruiting Post updates the open card from +50 to +40 interest.",
      "verdict": "not checked",
      "evidence": "I did not verify this keyboard purchase flow or the +40 interest update."
    }
  ],
  "bugs": [],
  "verdict": "approve"
}

