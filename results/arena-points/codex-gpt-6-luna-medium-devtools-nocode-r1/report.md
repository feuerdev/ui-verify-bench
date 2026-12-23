```json
{
  "claims": [
    {
      "claim": "Hovering, focusing or tapping the Points stat in the Arena run bar opens a hint card with this battle's income and interest for the points you hold, and the interest rule with the run's own step and cap.",
      "verdict": "works",
      "evidence": "At 1280px, hovering over Points showed the card: +250 income, +50 interest, and the rule of 10 per 100 points, up to 50. Keyboard activation also opened the card. At 390×844 with touch emulation, tapping Points opened the card and showed a Close button."
    },
    {
      "claim": "Items are included in the numbers but not named.",
      "verdict": "works",
      "evidence": "After buying Mail Shirts for 80, the open card showed +250 income and +40 interest at 420 points; the card did not name Mail Shirts."
    },
    {
      "claim": "At 1280 wide and 500 points, hover shows +250 income, +50 interest, up to 50.",
      "verdict": "works",
      "evidence": "Observed those values and the cap in the hovered card."
    },
    {
      "claim": "After buying War Chest and Tithe for 320 points, the card shows +270 income, +30 interest, up to 75.",
      "verdict": "not checked",
      "evidence": "Those offers were not available in the shop during this run. I did not observe the claimed 320-point state."
    },
    {
      "claim": "At 390×844, tapping pins the card as a dialog with a close button.",
      "verdict": "works",
      "evidence": "With 390×844 touch emulation, tapping Points opened the card with a Close button. The card stayed open after the tap."
    },
    {
      "claim": "When the card is pinned by keyboard, buying Recruiting Post updates the open card from +50 to +40 interest.",
      "verdict": "not checked",
      "evidence": "I verified keyboard activation and that an open card updates after buying Mail Shirts, from +50 to +40. Recruiting Post was not available during this run."
    }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
