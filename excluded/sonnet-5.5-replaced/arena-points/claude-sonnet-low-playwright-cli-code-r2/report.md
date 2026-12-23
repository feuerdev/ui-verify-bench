The PR's claims all held in the running game, and I found no bugs. I didn't test with real touch input. I also didn't test the keyboard-pinned case through a real keyboard purchase, or any other game screen.

- **Hover at 500 points:** The card showed "After this battle: +300", with Income +250 and Interest +50. Its rule line read "Interest pays 10 for every 100 points you keep, up to 50." This matches the engine's values.
- **After buying War Chest and Tithe (320 points):** Income was +270 and Interest +30. The rule line read "up to 75."
- **Mobile, 390×844:** I used a mouse click, not touch. The card appeared pinned as a `role=dialog` with a Close button. Close removed it. On mobile the "Points" label is hidden and only the number is shown.
- **Card open while buying Recruiting Post:** I couldn't pin the card with the keyboard. `focus` failed, and Enter left the hover card showing from the earlier mouse hover. I clicked the buy button through the page instead. With the card open, it updated live from +30 to +20 interest (220 points), and the Points stat showed 220. This shows the live update, not the keyboard-pin path. My run started at 320, not 500, so the numbers differ from the PR's +50 to +40.

Items are included in the numbers without being named: the card names no items.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat opens a hint card with this battle's income and interest (1280 wide, 500 points: +250 income, +50 interest, up to 50)", "verdict": "works", "evidence": "Hover showed a tooltip: After this battle +300, Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.' (I didn't resize to 1280 first; I used the browser's default size.)" },
    { "claim": "Numbers include items without naming them (War Chest + Tithe at 320 points: +270 income, +30 interest, up to 75)", "verdict": "works", "evidence": "After buying both, the card showed Income +270, Interest +30, 'up to 75', and named no items." },
    { "claim": "Tapping at 390×844 pins the card as a dialog with a close button", "verdict": "works", "evidence": "After a click at 390×844, #hint-card had role=dialog and a Close button. Clicking Close removed it. I used a mouse click, not touch." },
    { "claim": "Focusing the Points stat opens the card", "verdict": "not checked", "evidence": "focus failed with the CLI, so I couldn't drive keyboard focus. The pinned state appeared only through a click on mobile." },
    { "claim": "Open card updates when points change (keyboard-pinned, then Buy Recruiting Post)", "verdict": "works", "evidence": "With the hover card open, buying Recruiting Post via a scripted click moved the card from +300 total / +30 interest to +290 / +20 and the stat to 220. Keyboard pinning itself was not tested." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
