I checked the PR in the running game at 1280 and 390 wide. Every claim I could reproduce matched the code, and I found no bugs. Two things were not reproduced exactly: the 320-point War Chest + Tithe state and the Moneylender step change. I closed the page I opened; the `about:blank` tab was already open and I left it alone.

**What I did**
- Started a run (Bloodlust), then used the shop's Reroll, Tithe, Haggler and Drilled Shields. The shop did not offer Recruiting Post, so I could not repeat the PR's exact keyboard example.
- Read the card text from the DOM and checked it against the code (`run.ts`, `items.ts`, `arena.ts`).
- Ran one full round to compare the card's "After this battle" number with the real payout.

**Findings**
- The card's numbers follow the code at every point I tested: 500 points gives +250 income, +50 interest, up to 50. 380 gives +30 interest. 240 gives +20 interest. 160 gives +10 interest.
- Buying items updates an open card, both while hovering and while pinned by keyboard. Drilled Shields took interest from +20 to +10 with the card pinned.
- Before each fight the card predicted +270, +300 and +330. The payouts were +270 ("Round income"), +300 (290 income and 10 interest), and the next round's card showed 290 income and 40 interest for 455 points. I did not play that third round, so only the card prediction for it was observed.
- The card names no items; items only show up in the numbers.

**Observations, not bugs**
- Below 1100px the existing CSS hides `.stat-label`, so the new Points button's accessible name is just "160 points". The word "Points" only reaches screen readers through the description. This is minor and not a regression I can attribute to the PR.
- My first click on "Buy War Chest" after entering round 2 did not register. The second click worked. I did not reproduce it again, so I cannot say whether the PR is involved.
- One console error, `getBoundingClientRect is not a function`, came from the DevTools tool after I clicked the root node. It was not an app error.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat at 1280 wide with 500 points shows +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Hover card text: 'AFTER THIS BATTLE: +300 | Income +250 | Interest +50 | Interest pays 10 for every 100 points you keep, up to 50.' Screenshot confirms the card opens on hover." },
    { "claim": "Focusing the Points stat opens the hint card; Enter pins it; Escape closes it and returns focus; blur closes an unpinned card", "verdict": "works", "evidence": "Programmatic focus on the trigger opened a non-pinned card (class 'hint-card '). Enter pinned it (class 'hint-card pinned', role=dialog, focus moved to Close). Escape removed the card and refocused the trigger. Tab away from an unpinned focused card removed it." },
    { "claim": "Tapping the Points stat at 390x844 pins the card as a dialog with a close button", "verdict": "works", "evidence": "Emulated touch viewport, click on the trigger: card 'hint-card pinned', role=dialog, close button labelled 'Close', text 'AFTER THIS BATTLE: +280 | Income +270 | Interest +10'. Close button removed the card and set aria-expanded=false. Note: this used the DevTools click tool under touch emulation, not a real touch event." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Card text contains only numbers and the rule line; no item names. Numbers reflected owned items: Tithe owned gives income 270 (250+20), and a second Tithe gives 290." },
    { "claim": "After War Chest is bought, the card shows the raised cap ('up to 75') and interest is computed from the points held", "verdict": "works", "evidence": "After buying War Chest at 335 points (255 left): card 'AFTER THIS BATTLE: +290 | Income +270 | Interest +20 | ... up to 75.' Interest 20 = floor(255/100)*10, as in code. Cap rose from 50 to 75."},
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "The exact 320-point state was not reached. The components were checked separately: at 255 points the card showed income +270 (one Tithe owned from round 1), interest +20, cap 75; at 155 points after a second Tithe it showed income +290, interest +10, cap 75. The code gives +30 interest and cap 75 at 320 points, and this matches the same formula." },
    { "claim": "Card pinned by keyboard, then buying an item updates the open interest: +50 to +40 with Recruiting Post", "verdict": "works", "evidence": "Recruiting Post was not offered in any shop I saw. Analogous check: card pinned by keyboard, Tab to 'Buy Drilled Shields for 80 points', Enter. The open card changed from 'After this battle: +290 | Interest +20' to 'After this battle: +280 | Interest +10' and stayed pinned. Interest 20 to 10 matches the PR's +50 to +40 pattern." },
    { "claim": "The 'After this battle' figure is what the battle pays out", "verdict": "works", "evidence": "Round 1: card +270 (income 270, interest 0); result screen '+270 points, Round income'. Round 2: card +300 (income 290, interest 10); result screen '+300 points, 290 income and 10 interest'. Points went 65 -> 335 and 155 -> 455, as predicted." },
    { "claim": "The interest rule line shows the run's own step and cap", "verdict": "works", "evidence": "Default run: 'Interest pays 10 for every 100 points you keep, up to 50.' After War Chest the cap line read 'up to 75', so the cap comes from the run. The step was only seen at its default of 10." },
    { "claim": "The rule line shows the run's own step when the step changes (Moneylender)", "verdict": "not checked", "evidence": "Moneylender was not offered in any shop I saw, so a changed step was never displayed." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
