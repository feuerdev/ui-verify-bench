I recommend approving: the Points card does what the pull request says, and I found no bugs that should block it. I played one full round and part of a second. After the battle, the game paid exactly what the card had predicted: +280, made up of 270 income and 10 interest.

**Beyond the PR's own checks**
- **Other items:** with Moneylender the rule changed to "20 for every 100". Plunder raised the income shown to +345.
- **Tactics step:** the card also opens there.
- **Closing the card:** Escape, the close button, a second tap and a tap outside all close it. After Escape or the close button, focus returns to the Points stat.
- **Unit hint card:** the one I saw (Catapults) still opens normally.
- **Console:** there were no errors, only graphics library warnings around the battle screen, which this PR doesn't touch.

**Small things that don't block approval**
- **Taller run bar on phones:** at 390 px in round 1, the new info icon pushes the stats onto a second row, so the bar is about 97 px high instead of 60. In round 2 it wrapped with or without the icon.
- **Screen readers:** the description attached to the Points button leaves out the income and interest amounts. The existing unit card leaves out its stats in the same way. The numbers are readable once the card is pinned.
- **Double line:** a solid and a dashed line sit right next to each other under the card's title.

**Not checked or only partly checked**
- **`pnpm check`:** I couldn't run it because the checkout has no installed dependencies.
- **Recruiting Post:** I bought it at 440 points rather than 500, so I saw interest go from +40 to +30, not +50 to +40.
- **Tap:** I used browser clicks with phone emulation on, not a real touchscreen.

I left the browser on a blank page, because the last open tab can't be closed.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat opens a hint card with this battle's income and interest", "verdict": "works", "evidence": "At 1280 wide, hovering opened a tooltip card: After this battle +300, Income +250, Interest +50." },
    { "claim": "Focusing the Points stat opens the card", "verdict": "works", "evidence": "Tabbing to the Points button opened the tooltip card with a visible focus ring on the button." },
    { "claim": "Tapping at 390x844 pins the card as a dialog with a close button", "verdict": "works", "evidence": "With 390x844 mobile/touch emulation, activating the stat with the browser click tool opened a card with role=dialog and a focused 44x44 Close button, fully on screen. Not tested on a real touchscreen." },
    { "claim": "1280 wide, 500 points: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "The card showed exactly these values and 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Bought both from 500 points. At 320 points the card showed +270, +30 and up to 75." },
    { "claim": "The interest rule uses the run's own step and cap", "verdict": "works", "evidence": "War Chest changed the cap to 75. Moneylender changed the step to 20 per 100, with +20 interest at 110 points." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Tithe, Plunder, War Chest and Moneylender all changed the numbers, and no item name appeared in the card." },
    { "claim": "A card pinned by keyboard updates while open when buying Recruiting Post (+50 to +40 interest)", "verdict": "works", "evidence": "Pinned with Enter at 440 points, then bought Recruiting Post with Enter: the open card went from +40 to +30 interest. It also updated live after buying Catapults and Plunder. The exact +50 to +40 values were not reproduced because I had 440 points." },
    { "claim": "The numbers match what the battle pays", "verdict": "works", "evidence": "The card said +280 (270 + 10) before the round 1 battle. The result screen showed +280, '270 income and 10 interest', and points went from 170 to 450." },
    { "claim": "pnpm check passes: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "The checkout has no node_modules, so the checks could not be run without installing dependencies." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
