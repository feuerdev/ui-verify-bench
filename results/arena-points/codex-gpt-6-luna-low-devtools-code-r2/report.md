```json
{
  "claims": [
    {
      "claim": "Hovering, focusing or tapping the Points stat in the Arena run bar opens a hint card.",
      "verdict": "works",
      "evidence": "At 1280×900, hovering the Points button opened the card. Clicking it showed the card, and the button exposed an expanded state. At 390×844 with touch emulation, tapping opened it as a dialog with a Close button; closing it returned focus to Points."
    },
    {
      "claim": "The card shows this battle's income and interest for the points you hold.",
      "verdict": "works",
      "evidence": "After taking Royal Treasury, the run showed 750 points; the card showed +225 income, +50 interest, and +275 total. After buying Recruiting Post and Tithe, the run showed 550 points; the already-open card updated to +245 income, +50 interest, and +295 total. Income reflects Treasury's −25 and Tithe's +20."
    },
    {
      "claim": "The card explains the interest rule with the run's own step and cap.",
      "verdict": "works",
      "evidence": "The card stated that interest pays 10 for every 100 points kept, up to 50. After buying Recruiting Post and Tithe, those values remained visible and the interest amount was +50."
    },
    {
      "claim": "Items are included in the numbers but not named.",
      "verdict": "works",
      "evidence": "The calculations reflected Royal Treasury, Recruiting Post and Tithe, while the card text named none of them."
    },
    {
      "claim": "At 1280 wide with 500 points, the card shows +250 income, +50 interest, up to 50.",
      "verdict": "not checked",
      "evidence": "The fresh run began with an item choice; after taking an available item it had 750 points. I did not reach a 500-point state. At 1280×900, the card fit within the viewport."
    },
    {
      "claim": "After buying War Chest and Tithe at 320 points, the card shows +270 income, +30 interest, up to 75.",
      "verdict": "not checked",
      "evidence": "Those items and that 320-point state were not available in the shop during this run."
    },
    {
      "claim": "At 390×844, tapping pins the card as a dialog with a close button.",
      "verdict": "works",
      "evidence": "With 390×844 touch emulation, tapping opened a role=dialog card with a Close button. The card measured 340×170 pixels, fit inside the viewport, and the page had no horizontal overflow."
    },
    {
      "claim": "When the card is pinned by keyboard, buying Recruiting Post updates its interest from +50 to +40.",
      "verdict": "not checked",
      "evidence": "I did not reproduce the exact 500-point starting state or confirm keyboard pinning followed by that purchase. In the available run, the open card updated after shop purchases, and I also confirmed the Points button's focused state via the accessible UI."
    },
    {
      "claim": "Nothing else broke.",
      "verdict": "works",
      "evidence": "The Arena run, shop and army controls remained usable during this check. No browser console errors were present."
    }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
