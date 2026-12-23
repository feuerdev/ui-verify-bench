**Approve.** The card showed correct numbers in every state I tried. I found two minor issues, and neither blocks the merge, though the first is worth a quick fix.

- **Payout:** the card predicted +280 (270 income, 10 interest), and the battle paid exactly that, taking 170 points to 450.
- **Screen readers:** when you focus the Points stat, the button's description leaves out the income and interest numbers. This comes from `aria-label="After this battle"` on the `<dl>` in `PointsCard` (`apps/web/src/components/Hint.tsx`), which replaces the list's contents in the description. I saw this in Chrome's accessibility tree, not with a real screen reader.
- **Overlap:** after a purchase, the −100 badge pushes the Points stat left while an open card stays put. The card then covers part of the stat for a few seconds.

**Not checked:**
- `pnpm check` and the review history.
- Moneylender, which changes the interest step; it never appeared in my shop.
- A real finger tap; I used an emulated 390×844 touch screen with a DevTools click.

**Outside this PR:** I typed "Everyone attack!" and pressed Fight, but the result screen said "Without orders the troops just charged". The PR doesn't touch that code; it may be the fixture compiler, but I didn't investigate.

I edited no files. My test run is still in the game at round 2, and the browser tab is back on `about:blank`.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat opens a hint card with this battle's income and interest", "verdict": "works", "evidence": "At 1280 wide with 500 points, hover showed +300 total, +250 income, +50 interest, up to 50. It closed when the pointer left." },
    { "claim": "Focusing the Points stat opens the hint card", "verdict": "works", "evidence": "Shift+Tab onto the stat showed the card. Enter pinned it as a dialog with focus on Close. Escape and Close both returned focus to the stat without reopening it. The screen reader description omits the numbers (see bugs)." },
    { "claim": "Tapping the stat at 390x844 pins the card as a dialog with a close button", "verdict": "works", "evidence": "Emulated touch viewport with a DevTools click: role=dialog with a Close button, card within the screen, no horizontal scroll, and Close dismissed it." },
    { "claim": "The card states the interest rule with the run's own step and cap", "verdict": "works", "evidence": "Cap read 50 by default and 75 after buying War Chest. Step read 10. A changed step was not checked because Moneylender never appeared." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Tithe raised income to 270 and Plunder to 345; War Chest raised the cap to 75. No item names appeared on the card." },
    { "claim": "After buying War Chest and Tithe the card shows +270 income, interest for the points held, up to 75", "verdict": "works", "evidence": "My shop needed two rerolls, so I held 270 points rather than 320: +270 income, +20 interest, up to 75, which is correct for 270." },
    { "claim": "A card pinned by keyboard updates when Recruiting Post is bought (+50 to +40 interest)", "verdict": "works", "evidence": "The open dialog changed from +300 / +50 to +290 / +40 as points went from 500 to 400. Undo put it back to +50." },
    { "claim": "The numbers match what the battle pays", "verdict": "works", "evidence": "At 170 points the card showed +280 (270 + 10). The result screen paid +280 and round 2 started with 450 points." },
    { "claim": "pnpm check passes: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "I did not run it." },
    { "claim": "Review approved in round 2 after a round 1 fix, with one nit declined", "verdict": "not checked", "evidence": "I did not look up the review. The fixed behaviour (an open card updating) works." }
  ],
  "bugs": [
    { "title": "Minor: Points hint description omits the income and interest numbers", "steps": "Hover or focus the Points stat in the Arena and inspect the button's accessible description.", "expected": "The description includes the total, income and interest.", "actual": "It reads 'Points After this battle Interest pays 10 for every 100 points you keep, up to 50.' with no payout numbers. The dl's aria-label replaces its contents. The numbers are present in the pinned dialog's own content." },
    { "title": "Minor: open card covers part of the Points stat after points change", "steps": "At 1280 wide, pin the card with the keyboard, then buy Recruiting Post with the keyboard.", "expected": "The card stays clear of the stat it explains.", "actual": "The points-change badge shifts the stat left under the card, which keeps its old position and hides part of the 'POINTS' label while the badge shows." }
  ],
  "verdict": "approve"
}
```
