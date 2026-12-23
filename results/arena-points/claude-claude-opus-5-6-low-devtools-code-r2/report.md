I recommend approving. The Points card worked every way I opened it, and I found no bugs that should block it.

- **Real payouts match the card:** in round 1 it forecast +250 income and +20 interest, and the result screen paid exactly that. In round 2 it forecast +325 and +0, and the game paid +325.
- **Nothing else broke that I saw:** the card also works on the Tactics step and fits a 320 px wide screen. The Spearmen hint card still opens, and there were no console errors.

**Minor points that don't block approval**
- **Small tap target:** at 390 px wide the Points button is about 32 px high, while the unit hint buttons are at least 44 px. It still opened when clicked.
- **Label partly covered:** if you buy something while the card is pinned at 1280 px, the "−100" badge shifts the stat left. The card stays put and covers part of the "Points" label.

**Not fully checked**
- I didn't run `pnpm check` or look at the review history.
- I didn't reproduce the exact 320-point War Chest and Tithe case. My run also had Plunder (+75 income), and I held 220 points.
- The phone check used a click in an emulated touch viewport, not a real device.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat opens a hint card with income and interest", "verdict": "works", "evidence": "At 1280 wide, hover opened a tooltip: After this battle +300, Income +250, Interest +50. It closed when the pointer left." },
    { "claim": "Focusing the Points stat opens the card", "verdict": "works", "evidence": "Tabbing to the stat opened the same card as a tooltip. Enter pinned it as a dialog with focus on Close; Escape closed it and returned focus to the stat." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "In an emulated 390x844 touch viewport, clicking the stat opened a role=dialog card with a 44x44 close button. Activating Close (by script) dismissed the card and returned focus to the stat." },
    { "claim": "500 points: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "In a fresh run with 500 points the card showed exactly these numbers and 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "The exact 320-point state was not reproduced. War Chest raised the cap from 50 to 75, and Tithe raised income from +325 to +345 in a run that also had Plunder. At 220 points interest was +20." },
    { "claim": "The open card updates: pinned by keyboard, then Buy Recruiting Post changes interest from +50 to +40", "verdict": "works", "evidence": "With the card pinned by Enter, I focused the Buy button by script and pressed Enter. Points went from 500 to 400 and the open card changed to +290 total, +40 interest." },
    { "claim": "The interest rule uses the run's own step and cap", "verdict": "works", "evidence": "The cap text changed from 50 to 75 after War Chest. The step stayed at 10; no Moneylender was bought, so a changed step was not seen in the game. The code passes the run's interestStep." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Plunder, War Chest and Tithe changed the numbers or cap, and the card text named none of them." },
    { "claim": "The numbers are this battle's income and interest", "verdict": "works", "evidence": "Round 1 forecast +250 and +20, and the result screen paid '250 income and 20 interest'. Round 2 forecast +325 and +0, and the game paid +325." },
    { "claim": "pnpm check passes: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "I did not run it." },
    { "claim": "Review approved in round 2, with one nit declined", "verdict": "not checked", "evidence": "I did not look at the review history." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
