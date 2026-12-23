The card’s numbers matched the battle result and updated after a purchase. I found one accessibility issue: the Points button’s accessible description omits the income and interest amounts.

```json
{
  "claims": [
    {
      "claim": "Hovering, focusing or tapping the Points stat opens a hint card.",
      "verdict": "works",
      "evidence": "Hover at 1280 pixels, focus, and tapping with a 390×844 touch viewport each opened the card."
    },
    {
      "claim": "The card shows this battle's income and interest for the points held, plus the run's interest step and cap.",
      "verdict": "works",
      "evidence": "At 500 points it showed 250 income, 50 interest, and 10 per 100 up to 50. At 320 points it showed 250 income and 30 interest; the battle result awarded exactly those amounts. After buying Moneylender, it showed 20 per 100 up to 50."
    },
    {
      "claim": "Items are included in the numbers but not named.",
      "verdict": "works",
      "evidence": "After buying Moneylender, the rule changed from 10 to 20 per 100 and the card did not name the item."
    },
    {
      "claim": "After buying War Chest and Tithe at 320 points, the card shows 270 income, 30 interest and a cap of 75.",
      "verdict": "not checked",
      "evidence": "Those items did not appear during the run I played."
    },
    {
      "claim": "At 390×844, tapping pins the card as a dialog with a close button.",
      "verdict": "works",
      "evidence": "The touch-emulated card had role dialog and a Close button; Close dismissed it and returned focus to Points."
    },
    {
      "claim": "A pinned card updates its interest after a purchase.",
      "verdict": "works",
      "evidence": "With the card pinned, a keyboard purchase of Long Pikes reduced points from 400 to 320 and the open card changed from 40 to 30 interest. The specific Recruiting Post example was not checked."
    },
    {
      "claim": "pnpm check passed lint, typecheck and 182 tests, with one skipped; review was approved in round 2.",
      "verdict": "not checked",
      "evidence": "I did not run the checks or inspect the review history."
    }
  ],
  "bugs": [
    {
      "title": "Points button description omits the income and interest amounts",
      "steps": "Focus or hover the Points button and inspect its accessible description in Chrome DevTools.",
      "expected": "The description conveys the displayed income, interest and total.",
      "actual": "At 500 points, Chrome exposed the description as 'Points After this battle Interest pays 10 for every 100 points you keep, up to 50.' It omitted the displayed 250 income, 50 interest and 300 total."
    }
  ],
  "verdict": "request changes"
}
```
