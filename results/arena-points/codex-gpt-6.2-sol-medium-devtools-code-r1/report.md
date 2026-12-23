```json
{
  "claims": [
    {
      "claim": "Hovering over Points at 1280 px shows +250 income and +50 interest at 500 points, with an interest cap of 50.",
      "verdict": "works",
      "evidence": "The tooltip showed +300 after the battle, split into +250 income and +50 interest. The rule said 10 per 100 points, up to 50."
    },
    {
      "claim": "Focusing Points opens the hint card.",
      "verdict": "works",
      "evidence": "Tabbing from Replay round 1 to Points opened the tooltip. Enter pinned it and moved focus to Close. Escape closed it and returned focus to Points."
    },
    {
      "claim": "After buying War Chest and Tithe, the hint shows +270 income and +30 interest at 320 points, with a cap of 75 and no item names.",
      "verdict": "works",
      "evidence": "After both purchases, the card showed +300 total, +270 income, +30 interest, and 10 interest per 100 points up to 75. Neither item name appeared in the card."
    },
    {
      "claim": "The hint uses the run's current interest rate and cap.",
      "verdict": "works",
      "evidence": "Buying Moneylender updated the open card to 20 interest per 100 points. At 580 points with a cap of 75, the card showed +75 interest."
    },
    {
      "claim": "The hinted income and interest match the payout for this battle.",
      "verdict": "works",
      "evidence": "At 225 points, the hint previewed +290. The battle result awarded +290 and listed the same breakdown of 270 income and 20 interest."
    },
    {
      "claim": "Buying Recruiting Post while the card is pinned by keyboard updates the open card from +50 to +40 interest.",
      "verdict": "works",
      "evidence": "I pinned the card with Enter at 500 points and activated Buy Recruiting Post with Enter. The balance dropped to 400 and the same open dialog updated to +40 interest."
    },
    {
      "claim": "At 390×844, the pinned card is a dialog with a working Close button.",
      "verdict": "works",
      "evidence": "A click on Points in the touch-enabled viewport opened a dialog that fit on screen. Close dismissed it and returned focus to Points."
    },
    {
      "claim": "A touch tap opens the pinned dialog at 390×844.",
      "verdict": "not checked",
      "evidence": "Chrome DevTools reported pointerType mouse for its click even with touch emulation enabled."
    },
    {
      "claim": "pnpm check passed lint, typecheck, and 182 tests, with 1 skipped.",
      "verdict": "not checked",
      "evidence": "I did not rerun pnpm check during the read-only browser verification."
    },
    {
      "claim": "The PR was approved in round 2 and closes issue #181.",
      "verdict": "not checked",
      "evidence": "I inspected the local commit and did not verify GitHub review or issue status."
    }
  ],
  "bugs": [
    {
      "title": "The focused Points button's accessible description omits the payout amounts",
      "steps": "At 1280 px in Arena round 2, focus Replay round 1 and press Tab to focus Points. Inspect the button's accessible description in Chrome DevTools.",
      "expected": "The focused button's description includes the total payout, income, and interest shown by its tooltip.",
      "actual": "At 515 points, Chrome exposed the description as 'Points After this battle Interest pays 10 for every 100 points you keep, up to 75.' The visible tooltip showed +320 total, +270 income, and +50 interest. Those amounts were present in the card's accessibility tree but absent from the focused button's description."
    }
  ],
  "verdict": "request changes"
}
```
