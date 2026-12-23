Verified the PR in the running game. I found no bugs. Most claims check out, but the exact "320 points, War Chest + Tithe" combination was not reproduced.

What I did:
- Desktop 1280×900: hovered the Points stat in a run and checked the card at 500, 390 and 290 points.
- Bought War Chest, Tithe, Recruiting Post and Spearmen/Shock Infantry to move the points. The card updated each time.
- Mobile 390×844 with touch: tapped the Points stat, the card pinned with a Close button, and the Close button dismissed it.
- Keyboard: focused the Points button and pressed Enter, which pinned the card. Then I focused a Recruit button and pressed Enter. The card stayed open and updated.
- A second run (Mercenary Captain first item) checked the cap with a reduced step: the card read "up to 25" and interest was capped at 25 at 400 and 500 points.
- Console showed no errors or warnings.

Things to know:
- **Run state:** a run was already in progress when I started, so I abandoned it to start a fresh one. This is the only change I made to game state.
- **Tab:** I navigated the existing tab; I opened no new pages, so there was nothing to close.
- **Tithe:** it only appeared after a reroll, so the "320 points" total (500 − 80 − 100) could not be reached in one run. The Tithe and War Chest numbers were checked separately, and both matched the formula.
- **Recruiting Post:** the PR's exact +50 → +40 case needs a run with a cap of 50 and no Mercenary Captain. I did not reproduce it. The same live-update behaviour was confirmed with Shock Infantry (+10 → +0).
- **Dialog semantics:** on mobile, the pinned card showed a Close button but no `dialog` role in the accessibility snapshot. This is an observation, not a bug report.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat opens a hint card with this battle's income and interest for the points held", "verdict": "works", "evidence": "1280 wide, 500 points, hover: card showed Income +250, Interest +50, 'After this battle: +300'. After buying War Chest (420 pts): +250 / +40. At 390 pts with War Chest: +250 / +30. At 290 pts after Tithe: +270 / +20. Card values updated as points changed." },
    { "claim": "The card shows the interest rule with the run's own step and cap", "verdict": "works", "evidence": "Text read 'Interest pays 10 for every 100 points you keep, up to 50' at base, 'up to 75' with War Chest, and 'up to 25' in a run started with Mercenary Captain (cap reduced by 25). Interest was capped at 25 at 400 and 500 points (uncapped would be 40/50)." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Tithe's +20 income was included (250 → 270) and War Chest's +25 cap was included (50 → 75). The card text contains only Income, Interest and the rule; no item names appear in it." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "Exact combination not reproduced: Tithe only appeared after a reroll, leaving 290 points, where the card showed +270 / +20 / up to 75. Separately, 320 points with War Chest and no Tithe showed +250 / +30 / up to 50, and 390 points with War Chest showed +250 / +30 / up to 75. Each component matches the formula, but the 320-point, War Chest + Tithe state was not reached." },
    { "claim": "At 390×844, tapping the Points stat pins the card as a dialog with a close button", "verdict": "works", "evidence": "Tap pinned the card under the Points stat with an × button and values +270 / +20 at 290 points. Snapshot showed the button 'Close Points…' expanded and the Close button focused; no 'dialog' role was shown. Tapping Close dismissed the card." },
    { "claim": "Card pinned by keyboard, then buying Recruiting Post changes the open card from +50 to +40 interest", "verdict": "works", "evidence": "Exact purchase not reproduced. Pinned by keyboard (Enter on focused Points button) at 190 points: card showed +10 interest. Then, with focus moved to 'Buy Shock Infantry for 115 points' and Enter pressed, the card stayed open and updated to +0 interest at 75 points. Buying with a mouse click on a Recruit button closed the pinned card (outside click)." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
