**Request changes, for one small accessibility bug.** For sighted use the feature works: the card's forecast matched the actual payout in the three battles where I compared them (+275, +245, +275).

**The bug:** a screen reader user who focuses the Points stat hears the heading and the interest rule, but none of the numbers. Chrome gave the button this description: "Points After this battle Interest pays 10 for every 100 points you keep, up to 75."

The cause is `aria-label="After this battle"` on the `<dl>` in `apps/web/src/components/Hint.tsx:202`, which replaces the list's contents in the description. When I removed that attribute in the live page, the description included +285, +245 and +40. `UnitCard` uses the same pattern, but here the numbers are the point of the card. If you don't want this to block the merge, everything else I checked is fine.

**Also seen, not counted as a bug:** if points change while the card is open, the −100 badge shifts the stat under the card. The card stays where it was and briefly covers the "Points" label.

**Side effects:**
- Running `pnpm check` made pnpm install packages into `code/node_modules` first. `git status` is still clean.
- I played several test runs in the game, then closed the tabs I opened and reset the original one to blank.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a card with this battle's income and interest for the points held", "verdict": "works", "evidence": "Hover, Tab focus and click/tap all opened it. Forecasts of +275, +245 (interest 0) and +275 matched the post-battle rewards. Screen reader description on focus omits the numbers (see bugs)." },
    { "claim": "The card states the interest rule with the run's own step and cap", "verdict": "works", "evidence": "Default run: 10 per 100, up to 50. After War Chest: up to 75. After Moneylender: 20 per 100, interest went from +40 at 440 points to +60 at 300 points; Undo restored 10 and +40." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Royal Treasury plus Tithe showed income +245 (250 - 25 + 20). War Chest raised the cap to 75. The card named no item." },
    { "claim": "pnpm check: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "works", "evidence": "Ran it: lint, Prettier and typecheck passed; 182 tests passed, 1 skipped." },
    { "claim": "Review approved in round 2; a title div inside the dl follows UnitCard's pattern", "verdict": "not checked", "evidence": "I did not look at the review history. The code does show UnitCard using the same title div inside a dl." },
    { "claim": "Round 1 fix: the open card no longer keeps the numbers it opened with", "verdict": "works", "evidence": "A pinned card updated in place on buying Recruiting Post and Moneylender, and on Undo." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Exactly these values, total +300." },
    { "claim": "After War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Behaviour confirmed, though not with the same start item: my Royal Treasury run at 325 points showed +245 income, +30 interest, up to 75. The 25 income difference is Royal Treasury's penalty." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "role=dialog with focus on Close. Close, a second tap and a tap outside each dismissed it. It also fit at 320 wide. The emulated click reported pointerType mouse, so a real finger tap was not tested." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card goes from +50 to +40 interest", "verdict": "works", "evidence": "Pinned with Enter, bought with Enter: the dialog stayed open and went from +50 to +40 (500 to 400 points)." }
  ],
  "bugs": [
    { "title": "Points card's income and interest are missing from the screen reader description", "steps": "In an Arena run, Tab to the Points stat and inspect the button's accessible description in the accessibility tree.", "expected": "The description includes the total, income and interest shown on the card.", "actual": "It reads 'Points After this battle Interest pays 10 for every 100 points you keep, up to 75.' with no amounts for the forecast. The aria-label on the card's dl (Hint.tsx:202) replaces its contents." }
  ],
  "verdict": "request changes"
}
```
