```json
{
  "claims": [
    {
      "claim": "At 1280px and 500 points, hovering over Points shows +250 income, +50 interest, and a cap of 50.",
      "verdict": "works",
      "evidence": "At 1280×844, the card showed 500 points, +250 income, +50 interest, and “up to 50.”"
    },
    {
      "claim": "Focusing Points opens the hint; it can be pinned with the keyboard.",
      "verdict": "works",
      "evidence": "Focusing the Points button showed the card. Pressing Enter pinned it as a dialog with a Close button."
    },
    {
      "claim": "A pinned card updates when points change after buying Recruiting Post.",
      "verdict": "works",
      "evidence": "With the card pinned by keyboard, pressing Enter on Buy Recruiting Post kept it open and changed interest from +50 to +40."
    },
    {
      "claim": "After buying War Chest and Tithe at 320 points, the card shows +270 income, +30 interest, and a cap of 75.",
      "verdict": "not checked",
      "evidence": "After buying both items, the card showed +270 income, +30 interest, and a cap of 75 at 310 points. A shop reroll cost 10 points, so I did not observe the exact 320-point balance."
    },
    {
      "claim": "The card includes item effects in its totals without naming the items, and explains the run’s interest rule.",
      "verdict": "works",
      "evidence": "With War Chest and Tithe, the card showed +270 income and the run-adjusted cap of 75 without naming either item. It stated that interest pays 10 for every 100 points kept."
    },
    {
      "claim": "At 390×844, tapping Points pins the card as a dialog with a Close button.",
      "verdict": "works",
      "evidence": "At 390×844 with mobile and touch emulation, tapping Points opened a role=dialog card with a Close button. Pressing Close removed the card."
    },
    {
      "claim": "`pnpm check` passed with lint, typecheck, 182 tests passed, and 1 skipped.",
      "verdict": "not checked",
      "evidence": "I did not run the checks; this verification was limited to the running game."
    },
    {
      "claim": "The review was approved in round 2.",
      "verdict": "not checked",
      "evidence": "I did not inspect the pull request’s hosted review."
    },
    {
      "claim": "Nothing else broke.",
      "verdict": "works",
      "evidence": "I observed no console errors on either game page during the checks."
    }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
