I recommend approving: every claim I could check in the game works, and I found no bugs. I started a run, chose Merchant Guild as the first item, and played into round 2.

**Numbers on the card** (1280 wide)
- **Hover at 500 points:** the card showed "After this battle: +300", Income +250, Interest +50, and "Interest pays 10 for every 100 points you keep, up to 50."
- **War Chest (420 points):** Income +250, Interest +40, cap 75.
- **Tithe:** shop rerolls cost me 100 points before Tithe showed up, so I couldn't recreate the PR's 320-point state. With both items at 220 points the card showed +270 income, +20 interest, up to 75, which matches the game's interest rule.
- **Plunder (375 points):** +325 income, +30 interest.
- **No item names:** the card never named an item.
- **Payout matches:** at 225 points the card said +270 (250 + 20). I lost the battle, and the result screen paid "+270 points, 250 income and 20 interest". Round 2 opened at 495 points.

**Opening and closing**
- **Hover and focus:** both open the card. It also works on the Tactics step.
- **Keyboard:** Enter pins it as a dialog, moves focus to Close and sets `aria-expanded="true"`.
- **390×844 with touch:** a tap pins the dialog with a close button. Close dismisses it and returns focus to the Points button.

**Card updates while open**
- **With the card pinned by keyboard,** I bought Tithe (+250/+30 → +270/+20) and later Plunder (+250/+40 → +325/+30). The open card updated both times.
- **Recruiting Post was never offered,** so I didn't buy it. The behaviour that claim describes still held with these two items.

**Elsewhere**
- **Undo:** after undoing Tithe, the card went back to +250/+30.
- **Console:** no errors, only PixiJS texture warnings.

**Small notes, not bugs:**
- **Screen readers:** the label on the numbers list replaces its contents, so the button's description reads "Points After this battle Interest pays 10…" with no numbers in it. Unit cards behave the same way, and the pinned dialog does contain the numbers.
- **Tap target:** on mobile the Points button is 67×32 px. The "Replay round 1" link next to it is 44 px tall, and the project uses 44 px for touch controls elsewhere.

I didn't run `pnpm check` or check the review history.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat opens a hint card with this battle's income and interest and the interest rule with the run's own step and cap", "verdict": "works", "evidence": "At 1280 wide with 500 points, hovering showed 'After this battle: +300', Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "Focusing the Points stat opens the card", "verdict": "works", "evidence": "Focusing the button opened the card (it became the button's aria-describedby) in round 1 and round 2." },
    { "claim": "Tapping the Points stat opens the card", "verdict": "works", "evidence": "At 390x844 with touch, tapping pinned a role=dialog card with a Close button. Close dismissed it and returned focus to the Points button." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Observed exactly these values." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Rerolls changed my points, so I couldn't recreate 320 exactly. War Chest at 420 points gave +250/+40/up to 75. War Chest + Tithe at 220 points gave +270/+20/up to 75. Undoing Tithe at 320 points gave +250/+30. All match the engine's interest rule." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "War Chest raised the cap to 75, Tithe raised income to 270, Plunder raised income to 325. The card never named an item." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "role=dialog, Close button focused, aria-expanded=true. Close removed the card." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card went from +50 to +40 interest", "verdict": "works", "evidence": "Recruiting Post was never offered, so I tested the same behaviour with other items. Pinned with Enter, then bought Tithe by keyboard: +250/+30 became +270/+20 with the dialog still open. In round 2, Plunder: +250/+40 became +325/+30." },
    { "claim": "The card no longer keeps the numbers it opened with (round 1 fix)", "verdict": "works", "evidence": "The pinned card updated after buys, and the hover card updated after Undo." },
    { "claim": "Predicted 'After this battle' matches the real payout", "verdict": "works", "evidence": "The card showed +270 (250 + 20) at 225 points. The result screen showed '+270 points, 250 income and 20 interest' and round 2 started at 495." },
    { "claim": "pnpm check: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "Review approved in round 2; title div inside dl follows UnitCard's pattern", "verdict": "not checked", "evidence": "I couldn't see the review history. The code does put a hint-stats-title div inside the dl, as UnitCard's Base stats list does." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
