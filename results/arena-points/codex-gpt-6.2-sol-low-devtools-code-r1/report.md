```json
{
  "claims": [
    {
      "claim": "At 1280 px and 500 points, hovering shows +250 income, +50 interest, and a cap of 50.",
      "verdict": "works",
      "evidence": "Hover opened the card and showed the rule. The same card, pinned at 500 points, showed +250 income, +50 interest, and +300 after battle. The rule paid 10 per 100 points, up to 50."
    },
    {
      "claim": "Focusing Points opens the hint card.",
      "verdict": "works",
      "evidence": "Tabbing from Replay round 1 to Points opened the tooltip. Its visible text showed +345 income and +10 interest."
    },
    {
      "claim": "The focused Points hint explains income and interest.",
      "verdict": "broken",
      "evidence": "Chrome's accessibility snapshot gave the focused button the description 'Points After this battle Interest pays 10 for every 100 points you keep, up to 75.' The visible +345 income, +10 interest, and +355 total were missing from that description."
    },
    {
      "claim": "At 390×844, tapping Points pins a dialog with a Close button.",
      "verdict": "works",
      "evidence": "Activating Points in Chrome's touch-enabled mobile emulation opened a dialog and focused Close. Activating Close dismissed it. Escape also dismissed the dialog in a separate check."
    },
    {
      "claim": "The numbers and interest rule reflect items without naming them.",
      "verdict": "works",
      "evidence": "War Chest raised the displayed cap from 50 to 75. Plunder raised displayed income from +250 to +325, and Tithe raised it from +325 to +345. The card named none of those items."
    },
    {
      "claim": "With War Chest and Tithe at 320 points, the card shows +270 income, +30 interest, and a cap of 75.",
      "verdict": "not checked",
      "evidence": "I bought both items and verified their effects, but the run had 130 points when I checked Tithe and also held Plunder."
    },
    {
      "claim": "A card pinned by keyboard updates from +50 to +40 interest when Recruiting Post is bought.",
      "verdict": "not checked",
      "evidence": "I pinned with Enter and clicked Buy Recruiting Post. The outside click dismissed the card, and reopening it at 400 points showed +40 interest. I verified the live update separately by activating Buy Haggler with Enter at 400 points. The pinned dialog stayed open and changed from +40 to +30 as the balance fell to 330."
    },
    {
      "claim": "The card previews the income and interest paid after this battle.",
      "verdict": "works",
      "evidence": "At 120 points, the Tactics card previewed +250 income and +10 interest. The battle result paid +260 with that same breakdown. Round 2 opened with 380 points."
    },
    {
      "claim": "pnpm check passed lint, typecheck, and 182 tests with one skipped.",
      "verdict": "not checked",
      "evidence": "I verified the running game and did not rerun pnpm check."
    },
    {
      "claim": "The PR was approved in round 2 after a stale-numbers finding in round 1.",
      "verdict": "not checked",
      "evidence": "I checked the live-update behavior in the game and did not inspect the review history."
    }
  ],
  "bugs": [
    {
      "title": "The focused Points button omits payout amounts from its accessible description",
      "steps": "In an Arena run, Tab to Points and inspect the focused button's description in Chrome DevTools' accessibility snapshot.",
      "expected": "The focused button's description conveys the current income and interest amounts along with the interest rule.",
      "actual": "The description includes the interest rule and cap but omits the income, interest, and total shown in the visible tooltip."
    }
  ],
  "verdict": "request changes"
}
```
