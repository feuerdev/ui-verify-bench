**Request changes**, for one small accessibility bug. The card looks and calculates correctly, but a screen reader user who focuses the Points stat doesn't hear the income or interest.

**The bug**
- **What happens:** the focused button's description reads "Points After this battle Interest pays 10 for every 100 points you keep, up to 50." The +300 total, Income +250 and Interest +50 are all missing.
- **Likely cause:** the `aria-label="After this battle"` on the `<dl>` in `PointsCard` (`apps/web/src/components/Hint.tsx`) stands in for everything inside it. Removing the label should fix this, but I haven't tested that.
- **Limits:** I read this from Chrome's accessibility tree, not with a real screen reader. After pressing Enter, the numbers are there to read inside the pinned dialog.

**Also seen (cosmetic):** if points change while the card is pinned, the "−100" badge pushes the Points stat left, partly under the card.

**What held up**
- The card's totals matched what two battles actually paid: +270 (no interest) and +300 (270 income, 30 interest).
- The cap showed correctly at 50, at 75 with War Chest, and at 25 with Mercenary Captain.
- Escape closes the card and returns focus to the stat. The close button and a tap outside also close it.
- I saw no console errors on the desktop or phone pages I checked.
- `pnpm check` passed. It installed dependencies into `node_modules` first, and `git status` was clean afterwards.

**Not checked:** the review history, and a changed interest step (Moneylender never appeared). The phone tap was emulated and arrived as mouse events, so it isn't a real touch test. I closed the pages I opened.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card with this battle's income and interest for the points held", "verdict": "works", "evidence": "Hover and keyboard focus opened the card, and click or emulated tap pinned it. Totals matched real payouts (+270, then +300 = 270 income and 30 interest). The screen reader description omits the numbers (see bugs)." },
    { "claim": "The card shows the interest rule with the run's own step and cap", "verdict": "works", "evidence": "'10 for every 100' with 'up to 50' by default, 'up to 75' after War Chest, 'up to 25' with Mercenary Captain. A changed step (Moneylender) was not exercised." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Tithe raised income from +250 to +270 and War Chest raised the cap to 75. Royal Treasury showed +225 income. No item names appeared in the card." },
    { "claim": "pnpm check: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "works", "evidence": "Exit 0. Lint, Prettier and typecheck passed; 182 tests passed, 1 skipped." },
    { "claim": "Review: approved in round 2; round 1 finding fixed; one nit declined", "verdict": "not checked", "evidence": "The review history can't be seen from the game or the commit. The behaviour behind the round 1 fix (card updating while open) does work." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "At 1280x800 with 500 points the card showed After this battle +300, Income +250, Interest +50, up to 50." },
    { "claim": "After buying War Chest and Tithe: +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Exact 320-point state not reproduced. After both purchases at 130 points the card showed +270 income, +10 interest, up to 75, which is correct for that total." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "role=dialog with a 44x44 close button, fully on screen with no horizontal overflow. Close and tap outside dismissed it. The tap was emulated and arrived as mouse pointer events." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card went from +50 to +40 interest", "verdict": "works", "evidence": "With the card pinned by keyboard, a reroll (500 to 480) changed interest from +50 to +40. Buying Recruiting Post by keyboard (480 to 380) then changed it from +40 to +30. The card stayed open and updated both times." }
  ],
  "bugs": [
    { "title": "Screen reader description of the Points stat omits income and interest", "steps": "Start an Arena run, Tab to the Points stat, and inspect the button's accessible description in the accessibility tree.", "expected": "The description includes the total, the income and the interest, as the visible card does.", "actual": "It reads 'Points After this battle Interest pays 10 for every 100 points you keep, up to 50.' with no +300, +250 or +50." },
    { "title": "Cosmetic: pinned card covers part of the Points stat after points change", "steps": "At 1280 wide, pin the card by keyboard, then reroll or buy by keyboard.", "expected": "The card stays clear of the Points stat.", "actual": "The points-change badge shifts the stat left while the card stays put, hiding part of the 'Points' label until the badge goes." }
  ],
  "verdict": "request changes"
}
```
