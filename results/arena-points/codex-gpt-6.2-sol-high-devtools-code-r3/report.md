```json
{
  "claims": [
    {
      "claim": "Hovering over Points at 1280 px shows the projected payout at 500 points",
      "verdict": "works",
      "evidence": "The tooltip showed +300 total, +250 income, and +50 interest. The rule said 10 per 100 points, up to 50. Moving the pointer away dismissed it."
    },
    {
      "claim": "Keyboard focus opens the Points hint, and Enter pins it",
      "verdict": "works",
      "evidence": "Tab opened the tooltip. Enter pinned it as a dialog named Points and moved focus to Close."
    },
    {
      "claim": "War Chest and Tithe produce +270 income and +30 interest at 320 points, with a cap of 75",
      "verdict": "works",
      "evidence": "With both items active at 320 points in round 2, the card showed +300 total, +270 income, +30 interest, and a cap of 75. Neither item was named in the card."
    },
    {
      "claim": "The hint uses the run's interest step and cap and previews the battle payout",
      "verdict": "works",
      "evidence": "Moneylender changed the rule to 20 per 100 points. At 360 points interest stopped at the cap of 50, and at 10 points it showed +0. In the War Chest and Tithe run, the battle result paid the previewed +280, split into 270 income and 10 interest."
    },
    {
      "claim": "A keyboard-pinned card updates from +50 to +40 interest after buying Recruiting Post",
      "verdict": "works",
      "evidence": "I pinned the card at 500 points and bought Recruiting Post with the keyboard. The same dialog stayed open at 400 points and updated to +40 interest and +290 total."
    },
    {
      "claim": "The Points hint pins as a dialog with a Close button at 390 × 844",
      "verdict": "works",
      "evidence": "In Chrome touch emulation, both a DevTools click and a synthetic touch-pointer sequence pinned the dialog. The Close button dismissed it and returned focus to Points after the click."
    },
    {
      "claim": "A native touchscreen tap opens the hint",
      "verdict": "not checked",
      "evidence": "DevTools click emitted a mouse event. The touch-pointer sequence was synthetic."
    },
    {
      "claim": "The title div inside the description list follows UnitCard's pattern",
      "verdict": "works",
      "evidence": "The rendered Points and Shield Infantry cards both used a direct title div inside the stats description list."
    },
    {
      "claim": "pnpm check passed lint, typecheck, and 182 tests, with 1 skipped",
      "verdict": "not checked",
      "evidence": "I did not rerun the suite. The supplied checkout had no node_modules directory."
    },
    {
      "claim": "The PR closes issue #181 and was approved in round 2",
      "verdict": "not checked",
      "evidence": "I inspected the local commit and running game. I did not verify GitHub issue or review status."
    }
  ],
  "bugs": [
    {
      "title": "The pinned hint covers the Points label after a purchase",
      "steps": "At 1280 px, pin the Points hint. Use the keyboard to buy Recruiting Post or Drilled Shields while the hint stays open.",
      "expected": "The pinned hint stays beside the Points button as the balance and spend indicator update.",
      "actual": "The spend indicator shifts the Points button left while the hint stays in place. After buying Drilled Shields, the hint covered most of the Points label, and the center of the label hit the dialog's Close button."
    },
    {
      "title": "Escape moves focus to a previously opened hint",
      "steps": "Pin the Shield Infantry hint and press Escape. Shift+Tab back to Points until its tooltip appears, then press Escape again.",
      "expected": "The Points tooltip closes and keyboard focus stays on Points.",
      "actual": "The Points tooltip closed and focus jumped back to Shield Infantry."
    },
    {
      "title": "The focused Points button omits payout amounts from its accessible description",
      "steps": "Tab to the Points button at 500 points and inspect its accessible description in Chrome DevTools.",
      "expected": "The description conveys the +300 total, +250 income, and +50 interest shown in the tooltip.",
      "actual": "The description included the card title, the After this battle label, and the interest rule. It omitted all three payout amounts."
    }
  ],
  "verdict": "request changes"
}
```
