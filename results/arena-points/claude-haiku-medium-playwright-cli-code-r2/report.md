Verdict: approve. I found no bugs in the Points card. Four claims are only partly checked, and the report marks them as such.

What I checked in the running game (1280 wide unless noted; the run was started with Shieldbearers, so no economy item changed the starting 500 points):

- **Hover at 500 points:** the card showed income +250, interest +50, "up to 50", total +300. This matches the PR.
- **War Chest:** after buying it, the card read interest +30 at 370 points with "up to 75", total +280. The cap change works.
- **Tithe:** it never appeared in the shop, even after two rerolls. I stopped rerolling because each reroll costs more. So the "+270 income" and "320 points" scenario is not checked.
- **Phone width (390×844):** tapping the stat pinned the card as a dialog labelled "Points" with a Close button. I used a mouse click rather than touch emulation.
- **Keyboard pin:** focusing the stat and pressing Enter pinned the card. Buying Counterweights with focus moved by script (not the pointer) kept the card open and updated interest from +20 to +10. Recruiting Post was not offered, so the exact +50 → +40 figure is not checked.
- **Round flow:** I recruited Archers, fought round 1 (lost, no orders written), and the rewards showed "+250 points, Round income" with no interest, matching 65 points. In round 2 at 315 points the card read +250 + 30 = +280.
- **Console:** no errors. Four PixiJS BindGroup warnings came from the battlefield renderer, not from this change.

Not checked: `pnpm check` (I didn't run it; this was a read-only pass), Moneylender changing the step to 20 (not offered), and Tithe's income.

Observations, not counted as bugs:
- On phone width the "Points" label is hidden by an existing `.run-bar .stat-label { display: none }` rule. The new button is therefore named just "160 points". That rule predates this PR.
- A pinned card closes on an outside pointer click, which is normal dialog behaviour.

Browser session closed. Screenshots and snapshots are in `/private/tmp/claude-501/s/961479448312/scratchpad/`.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat at 1280 wide with 500 points opens a card showing +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Tooltip 'Points': 'After this battle: +300', Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "War Chest verified alone: at 370 points the card read +250 income, +30 interest, up to 75. Tithe was never offered in the shop, even after two rerolls, so the +270 income figure and the 320-point scenario were not reproduced." },
    { "claim": "War Chest raises the interest cap shown on the card from 50 to 75", "verdict": "works", "evidence": "Before War Chest: 'up to 50'. After buying it: 'up to 75', and the card total followed (+280 at 370 points)." },
    { "claim": "At 390×844, tapping the Points stat pins the card as a dialog with a close button", "verdict": "works", "evidence": "Tap (mouse click, no touch emulation) produced dialog 'Points' with a Close button and the same figures; screenshot shows it pinned above the shop. Close button dismissed it." },
    { "claim": "A card pinned by keyboard stays open and updates when points change", "verdict": "works", "evidence": "Focused the stat, pressed Enter (dialog 'Points' with Close), then focused and activated 'Buy Counterweights for 130 points' with the keyboard. Card stayed open and changed from 'After this battle: +270' / Interest +20 to '+260' / Interest +10; points went 290 to 160." },
    { "claim": "Buying Recruiting Post while the card is pinned changes the open card from +50 to +40 interest", "verdict": "not checked", "evidence": "Recruiting Post was not offered in the shop after rerolls. The same live-update path was verified with Counterweights (+20 to +10), but the exact Recruiting Post figures were not reproduced." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "The card showed no item names in any state (no items owned, War Chest owned, War Chest + Counterweights). War Chest's effect appeared only as the cap (75) and not as a named line." },
    { "claim": "The interest rule line uses the run's own step and cap", "verdict": "works", "evidence": "Line read 'Interest pays 10 for every 100 points you keep, up to 50' before War Chest and 'up to 75' after it. Step stayed 10 (no Moneylender). Moneylender's step change was not checked." },
    { "claim": "pnpm check passes (lint, typecheck, 182 tests, 1 skipped)", "verdict": "not checked", "evidence": "Not run in this read-only pass." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
