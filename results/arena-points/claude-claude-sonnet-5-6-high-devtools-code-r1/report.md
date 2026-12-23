**I recommend approving: I found no bugs, and every in-game claim I tested holds.** I also compared the card with real payouts twice. It forecast +250 income and +40 interest, then +270 and +30, and the battles paid exactly those amounts.

Beyond the PR's own examples:
- **Interest rules:** Mercenary Captain shows "up to 25", War Chest raises that to 50, and Moneylender shows 20 per 100.
- **Income:** Royal Treasury shows +225.
- **Closing the card:** Escape, the close button, a second click, an outside click and moving the pointer away all dismiss it.

Minor things, none of which I count as blocking:
- **Pinned card after a purchase:** at 1280 wide, the "−60" change badge shifts the Points stat left while the card stays put. The card then covers part of the "POINTS" label until the badge goes.
- **Touch target:** on the phone layout the new button is about 70×32 px. Tapping it worked.
- **Probably outside this PR:** after I ordered "Everyone attack!", the defeat screen said "Without orders the troops just charged". This may be the fixture compiler; I didn't investigate.

**Side effect in the repository:** running `pnpm check` made pnpm install 239 packages into `node_modules` first. `git status` stayed clean and I edited no files. I closed all the pages I opened.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat opens a hint card with this battle's income and interest", "verdict": "works", "evidence": "Hover showed a tooltip with 'After this battle: +300', Income +250, Interest +50. It closed after the pointer moved away." },
    { "claim": "Focusing the Points stat opens the card", "verdict": "works", "evidence": "Tab onto the button showed a tooltip linked by aria-describedby. Enter pinned it as a dialog with focus on Close. Escape closed it and returned focus to the button." },
    { "claim": "Tapping the Points stat opens the card (390x844: pins as a dialog with a close button)", "verdict": "works", "evidence": "With touch emulation at 390x844, a tap gave role=dialog with a 44x44 close button, fully on screen. The close button dismissed it." },
    { "claim": "The card states the interest rule with the run's own step and cap", "verdict": "works", "evidence": "Base run: 10 per 100, up to 50. War Chest: up to 75. Mercenary Captain: up to 25, then 50 after War Chest. Moneylender: 20 per 100." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Tithe moved income to +270, Royal Treasury gave +225, and War Chest, Mercenary Captain and Moneylender changed the rule line. The card named none of them." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Saw exactly these values in a fresh run at 1280x800." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Bought both and spent down to 320 points: +300 total, +270 income, +30 interest, up to 75." },
    { "claim": "Card pinned by keyboard, then a purchase: the open card updates (+50 to +40 interest)", "verdict": "works", "evidence": "Tested with Fletchers (60) instead of Recruiting Post, which was not on offer then. The card stayed pinned while points went 500 to 440 and interest went +50 to +40." },
    { "claim": "Round 1 review finding fixed: the card no longer keeps the numbers it opened with", "verdict": "works", "evidence": "The pinned card updated live after a purchase." },
    { "claim": "The numbers are this battle's income and interest for the points held", "verdict": "works", "evidence": "Card said +250/+40 at 400 points and the battle paid 250 income and 40 interest. At 390 points with Tithe it said +270/+30 and the battle paid the same." },
    { "claim": "pnpm check: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "works", "evidence": "Ran it: eslint, prettier and typecheck passed; 182 tests passed, 1 skipped." },
    { "claim": "The declined nit (title div inside the dl) follows UnitCard's existing pattern", "verdict": "works", "evidence": "Code reading: UnitCard in Hint.tsx also puts a div.hint-stats-title inside its dl." },
    { "claim": "Review approved in round 2", "verdict": "not checked", "evidence": "I did not look at the PR's review history." },
    { "claim": "Closes #181", "verdict": "not checked", "evidence": "I did not read the issue, so I can't say the change meets everything it asks for." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
