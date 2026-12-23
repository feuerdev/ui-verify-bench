I recommend approving. The Points card showed the right numbers everywhere I compared them, and one battle paid exactly what it predicted: +265 (225 income, 40 interest).

I found one minor accessibility bug. When the Points button has keyboard focus, its screen-reader description gives the rule but **none of the amounts**. Chrome reports it as "Points After this battle Interest pays 10 for every 100 points you keep, up to 50." The likely cause is the `aria-label` on the `<dl>` at `apps/web/src/components/Hint.tsx:202`, which seems to replace the list's contents in that description.

The amounts are on screen and in the accessibility tree, so I don't think this should block the merge. Removing that `aria-label` is a likely fix that I haven't tried. I saw this in Chrome's accessibility tree, not with a real screen reader.

Also worth knowing:
- **Other checks:** the hover, keyboard, Escape and tap open and close behaviour I tried all worked. Moneylender changed the rule text to "pays 20", as it should.
- **Phone tap target:** the new button is about 32px tall at 390 wide. I'm noting it, not counting it as a bug.
- **Your checkout:** running `pnpm check` also installed packages into the repository folder first. `git status` was clean afterwards. I edited, committed and posted nothing.
- **Cleanup:** I closed the pages I opened.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card with this battle's income and interest for the points held", "verdict": "works", "evidence": "Hover and keyboard focus showed a tooltip, Enter pinned it as a dialog, and tap on a 390x844 emulated phone opened a dialog. Screen-reader description gap is listed under bugs." },
    { "claim": "The card states the interest rule with the run's own step and cap", "verdict": "works", "evidence": "Default run: 10 per 100, up to 50. After War Chest: up to 75. After Moneylender: 20 per 100, up to 50." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Plunder raised income 250 to 325, Tithe to 270, and Royal Treasury showed 225. The card named no items." },
    { "claim": "pnpm check passes: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "works", "evidence": "Ran it: lint, prettier and typecheck passed; 182 tests passed, 1 skipped." },
    { "claim": "Review approved in round 2; the round 1 finding (card kept its opening numbers) is fixed", "verdict": "works", "evidence": "The open card updated live after purchases. The review history itself was not checked." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Exactly those values at 1280x800, total +300." },
    { "claim": "After War Chest and Tithe: +270 income, up to 75", "verdict": "works", "evidence": "Card showed +270 income and up to 75, at 180 points after rerolls, with +10 interest." },
    { "claim": "At 320 points with War Chest and Tithe, interest is +30", "verdict": "not checked", "evidence": "Rerolling to find both items left 180 points, so this exact state was not reproduced." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "role=dialog with a 44x44 close button, no horizontal overflow. Close and tapping outside dismissed it." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: interest goes from +50 to +40", "verdict": "works", "evidence": "At 540 points the card showed +50. Buying by keyboard left 440 points and the open card showed +40." },
    { "claim": "The card's numbers match what the battle pays (implied by 'this battle's income and interest')", "verdict": "works", "evidence": "At 440 points the card said +265 (225 + 40). The result screen paid +265 and round 2 started at 705." }
  ],
  "bugs": [
    { "title": "Minor: screen-reader description of the Points hint omits all amounts", "steps": "Start an Arena run, focus the Points button with the keyboard, and inspect the button's accessible description.", "expected": "The description includes the total, income and interest shown on the card.", "actual": "It reads 'Points After this battle Interest pays 10 for every 100 points you keep, up to 50.' The total, income and interest are missing." }
  ],
  "verdict": "approve"
}
```
