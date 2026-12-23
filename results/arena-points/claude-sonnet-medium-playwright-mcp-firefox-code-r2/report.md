**Approve.** The Points card behaves as the PR describes, and its total matched what a real battle paid: the card showed +280 (270 income, 10 interest), and the result screen awarded the same, taking me from 190 to 470 points.

I tested in Firefox at 1280×800, plus 390, 320 and 760 wide with emulated touch, not a real phone. `pnpm check` passed here with 182 tests and 1 skipped.

**One minor layout issue, not blocking.** If you buy something while the card is pinned, the "−100" badge pushes the Points stat left, under the card. The card stays where it opened and covers part of the "Points" label until the badge disappears after a few seconds. The number stays readable.

**Differences from the PR's test runs.** My shop offers differed, so two checks used other point totals:
- **War Chest and Tithe:** I had 310 points rather than 320.
- **Recruiting Post:** interest went from +20 to +10 rather than +50 to +40.

**Seen at 390 wide.** A fresh load of `/run` was already scrolled about 600px down, with the run bar off screen. The PR's diff has no scrolling code, so I don't attribute it to this change, though I didn't compare against the previous commit. Tapping worked once I scrolled up.

I started an Arena run and played round 1 (a loss) to test this. The browser is closed, and my screenshots are in the `agent` folder.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card with this battle's income and interest", "verdict": "works", "evidence": "Hover and keyboard focus opened a tooltip. Click, Enter, Space and emulated tap pinned a dialog. Close, Escape, second tap and outside tap dismissed it. It also worked on the tactics step." },
    { "claim": "The card shows the interest rule with the run's own step and cap", "verdict": "works", "evidence": "'Interest pays 10 for every 100 points you keep, up to 50', changing to 'up to 75' after buying War Chest. A changed step (Moneylender) was not tested." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Tithe raised income from 250 to 270 and War Chest raised the cap to 75. Neither was named on the card." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Card read +300 total, +250 income, +50 interest, up to 50." },
    { "claim": "After War Chest and Tithe: +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "At 310 points (not 320): +270, +30, up to 75." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "role=dialog with a 44x44 Close button, no horizontal overflow. Also fit at 320 and 760 wide." },
    { "claim": "Card pinned by keyboard, then buying Recruiting Post updates the open card's interest", "verdict": "works", "evidence": "Open card went from +20 to +10 interest (290 to 190 points), and back to +20 on Undo." },
    { "claim": "Card no longer keeps the numbers it opened with", "verdict": "works", "evidence": "The pinned card updated after Tithe, reroll, War Chest, Recruiting Post and Undo." },
    { "claim": "pnpm check passes: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "works", "evidence": "Ran it: lint, format and typecheck clean, 182 passed, 1 skipped." },
    { "claim": "Review history and closing issue #181", "verdict": "not checked", "evidence": "Did not look at GitHub." }
  ],
  "bugs": [
    { "title": "Minor: pinned Points card covers part of its own stat after a purchase", "steps": "At 1280 wide, pin the Points card with Enter, then buy Tithe using the keyboard.", "expected": "The card stays clear of the Points stat.", "actual": "The '−100' badge shifts the stat left while the card stays put, covering part of the 'Points' label until the badge disappears." }
  ],
  "verdict": "approve"
}
```
