**Approve.** I found no bugs in the Points hint. It opened on hover, focus and tap, its numbers matched each purchase I tried, and they updated while the card was open.

- **Payout:** with 10 points the card predicted +250, and after a real battle the total was 260. In round 2, interest showed +25, correctly held at Mercenary Captain's cap.
- **One claim not reproduced exactly:** the War Chest plus Tithe case at 320 points never came up in the random shop. I checked War Chest and Tithe in separate runs, and both changed the numbers correctly.
- **Not run:** `pnpm check`, so the lint, typecheck and test results are unverified.
- **Minor, not blocking:** on a 390px screen the tap target is about 61×32px, smaller than the 44px the run bar uses for the replay link.

I changed nothing in the repository. My helper scripts and screenshots are still in the `agent` folder, and the browser is closed.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card", "verdict": "works", "evidence": "Hover and focus opened a tooltip. Click, Enter and tap opened a dialog with focus on Close. Escape closed it and returned focus to the stat. It also worked on the tactics step." },
    { "claim": "The card shows this battle's income and interest for the points held, and the interest rule with the run's own step and cap", "verdict": "works", "evidence": "500 points: +250 / +50, up to 50. Mercenary Captain: +25 interest, up to 25. Moneylender: 'pays 20 for every 100', 90 points gave +0. With 10 points it predicted +250 and the total after the battle was 260." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Plunder raised income 250 to 325, Tithe 325 to 345, War Chest raised the cap 50 to 75, Royal Treasury gave income 225. No item was named in the card." },
    { "claim": "pnpm check passes: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "I did not run it." },
    { "claim": "Review approved in round 2; the stale-numbers finding from round 1 is fixed", "verdict": "works", "evidence": "The open card updated on purchases and on Undo (+40 back to +50). I did not check the review record itself." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Tooltip read 'After this battle: +300, Income +250, Interest +50, up to 50'." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "The exact combination never came up in the shop. Separately, War Chest changed the cap to 75 and Tithe added 20 income." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "role=dialog with a Close button, inside the viewport, no horizontal overflow. Close, a second tap and an outside tap each dismissed it. It also fit at 320, 768, 1099 and 1100 wide." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card went from +50 to +40 interest", "verdict": "works", "evidence": "580 to 480 points, and the open card went from +50 to +40 interest." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
