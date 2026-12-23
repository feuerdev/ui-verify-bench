I found no bugs in the behavior I checked. The test tab was closed. I did not run `pnpm check` or verify the review history, and the particular Tithe and Recruiting Post scenarios were not available in the shop I saw.

```json
{
  "claims": [
    {
      "claim": "Hovering or focusing Points opens a hint with this battle's income, interest, and the run's interest rule.",
      "verdict": "works",
      "evidence": "At 500 points, desktop hover showed +250 income, +50 interest, and 10 interest per 100 points kept, up to 50. Focusing Points also opened the card."
    },
    {
      "claim": "Items are included in the numbers but not named.",
      "verdict": "works",
      "evidence": "After buying War Chest, the card showed a cap of 75 and did not name the item. At 420 points it showed +250 income and +40 interest."
    },
    {
      "claim": "After buying War Chest and Tithe, 320 points produces +270 income, +30 interest, and a cap of 75.",
      "verdict": "not checked",
      "evidence": "War Chest was available, but Tithe was not in the shop I saw."
    },
    {
      "claim": "At 390×844, tapping Points pins the card as a dialog with a close button.",
      "verdict": "works",
      "evidence": "With mobile and touch emulation at 390×844, activating Points opened a pinned element with dialog role and a Close button; Close dismissed it."
    },
    {
      "claim": "The pinned card updates when points change, including the reported Recruiting Post purchase.",
      "verdict": "works",
      "evidence": "I pinned the card with Enter and used Enter to buy Drilled Shields. The card stayed open and changed from +30 to +20 interest as points fell from 360 to 280. Recruiting Post was not available in the shop I saw."
    },
    {
      "claim": "The displayed income and interest are awarded after battle.",
      "verdict": "works",
      "evidence": "With 180 points held, the battle result awarded 260 points: 250 income and 10 interest."
    },
    {
      "claim": "pnpm check passed lint, typecheck, 182 tests and one skipped test; review was approved in round 2.",
      "verdict": "not checked",
      "evidence": "I did not run the checks or inspect the review history."
    }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
