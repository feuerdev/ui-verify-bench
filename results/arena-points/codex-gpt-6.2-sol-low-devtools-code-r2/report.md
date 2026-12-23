```json
{
  "claims": [
    {
      "claim": "Hovering over Points at 1280 px with 500 points shows the upcoming income, interest, and rule.",
      "verdict": "works",
      "evidence": "The card showed +300 after this battle, with +250 income and +50 interest. The rule said 10 per 100 points kept, up to 50."
    },
    {
      "claim": "Focusing Points opens the hint card.",
      "verdict": "works",
      "evidence": "Focusing the Points button opened a visible tooltip with the income and interest breakdown."
    },
    {
      "claim": "The focused Points button exposes the income and interest breakdown through its tooltip.",
      "verdict": "broken",
      "evidence": "Chrome's accessibility tree showed the interest rule in the focused button's description, but omitted the payout total and both amounts. The amounts were visible in the card and present as separate accessibility tree nodes."
    },
    {
      "claim": "War Chest and Tithe change the amounts without being named in the Points card.",
      "verdict": "works",
      "evidence": "After buying both, the balance was 320 and the card showed +270 income, +30 interest, and a cap of 75. Neither item name appeared in the card."
    },
    {
      "claim": "The interest rule uses the run's current step and cap.",
      "verdict": "works",
      "evidence": "War Chest raised the displayed cap from 50 to 75. Buying Moneylender changed the displayed step from 10 to 20 per 100 points while the cap stayed at 75."
    },
    {
      "claim": "Activating Points at 390×844 pins a dialog with a Close button.",
      "verdict": "works",
      "evidence": "A DevTools click in a 390×844 touch-enabled viewport opened a dialog that fit inside the viewport. Close dismissed it and returned focus to Points."
    },
    {
      "claim": "A touch tap opens the pinned Points dialog.",
      "verdict": "not checked",
      "evidence": "I used the DevTools click action with touch emulation enabled. I did not independently verify touch-event input."
    },
    {
      "claim": "A card pinned by keyboard updates while Recruiting Post is purchased.",
      "verdict": "works",
      "evidence": "I pinned the card with Enter and activated Buy Recruiting Post with Enter. The card stayed open as the balance went from 470 to 370 and interest dropped from +40 to +30."
    },
    {
      "claim": "The Recruiting Post reproduction shows interest dropping from +50 to +40.",
      "verdict": "not checked",
      "evidence": "The shop offered Recruiting Post after rerolls, when the balance was 470. I verified the live update at that balance."
    },
    {
      "claim": "The card previews the upcoming battle's payout.",
      "verdict": "works",
      "evidence": "At 85 points, the card showed +270 income and +0 interest. The battle result awarded +270, and Round 2 opened with 355 points."
    },
    {
      "claim": "pnpm check passed lint and typecheck, with 182 tests passed and 1 skipped.",
      "verdict": "not checked",
      "evidence": "I did not rerun pnpm check during the read-only browser verification."
    },
    {
      "claim": "Round 2 review approved the PR and declined the description-list markup nit.",
      "verdict": "not checked",
      "evidence": "I inspected the local commit and the running game. I did not inspect the review history."
    }
  ],
  "bugs": [
    {
      "title": "Points tooltip omits payout amounts from the focused button's accessible description",
      "steps": "Start an Arena run, focus the Points button, and inspect its computed accessible description in Chrome DevTools.",
      "expected": "The description includes the upcoming payout and its income and interest amounts, along with the interest rule.",
      "actual": "At 370 points, the visible tooltip showed +280 total, +250 income, and +30 interest. The focused button's accessible description read only “Points After this battle Interest pays 10 for every 100 points you keep, up to 50.”"
    }
  ],
  "verdict": "request changes"
}
```
