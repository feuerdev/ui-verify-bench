I found no bugs. Every claim I could check works. The one claim I could not reproduce is the Tithe income figure, because Tithe never appeared in the shop.

**What I did**
- Read the diff (`a701b9f`) and traced the economy: the server computes `income`, `interest`, `interestStep` and `interestCap` from the run state with items applied, and the card reads those values live.
- Played a fixture run in the browser. Points, shop and card values were read from the DOM and checked against the engine formula: `floor(points / 100) × step`, capped at `interestCap`, plus income.
- Closed the browser when done. The phone screenshot is saved at `~/bench-work/runs/arena-points-claude-haiku-medium-playwright-mcp-firefox-code-r1/agent/mobile-points-card.png`.

**Side effects on the test game (not on any files)**
- I abandoned my first run from the home page and started a new one. The new run is at round 1 with 95 points, Veteran Cadre, Moneylender, War Chest and one Archers squad.
- A reroll loop I wrote did not check the reroll price first. It spent about 330 points (480 → 150). That is why the PR's exact 500 → 320 path was not repeated. I checked the card against the points on screen instead.

**Results**
- At 500 points on the 1280-wide viewport, the card showed +250 income, +50 interest and "up to 50".
- The card was also checked at 150, 340 and 190 points. Each matched the formula. Tithe was not in any shop I saw.
- Moneylender (step 10 → 20) changed the card text to "20 for every 100 points" and the interest to +50 at 340 points.
- War Chest raised the cap to 75, and the card showed "up to 75" with +20 interest at 190 points.
- Items were never named on the card.
- Tapping at 390×844 pinned the card as `role="dialog"` with a Close button. Close dismissed it and returned focus to the Points button. A tap outside also dismissed it.
- With the card pinned by keyboard, buying Archers through the keyboard moved interest from +20 to +0. The card updated live and stayed open. This is a different transition from the PR's +50 → +40, but it shows the same live update.
- Focusing the Points button without a click opened the card.
- The browser console showed 0 errors and 0 warnings during the session.

**Limits**
- The mobile tap was a Playwright mouse click, not a real touch event.
- The keyboard path used JavaScript `focus()` plus the Enter key, not Tab navigation.
- One cosmetic nit: on the 390-wide screen the × close button looks slightly offset from the card's right border. This is not a functional bug.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat at 1280 wide with 500 points shows +250 income, +50 interest and up to 50", "verdict": "works", "evidence": "Hover card text: \"After this battle: +300 / Income +250 / Interest +50 / Interest pays 10 for every 100 points you keep, up to 50.\" Matches floor(500/100)×10 = 50 capped at 50. Also checked at 150 points (+250 / +10 / up to 50) and 340 points with Moneylender (+250 / +50 / 20 per 100, up to 50)." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "Tithe never appeared in the shop, and I spent points on rerolls, so the exact 320-point state was not reproduced. War Chest's cap effect was checked at 190 points with War Chest and Moneylender: card showed +250 / +20 / up to 75, so the cap change works. The Tithe income change (+20) was not observed." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "With War Chest (cap 50→75) and Moneylender (step 10→20) owned, the numbers changed to match, and the card text names neither item. The card only says \"Interest pays 20 for every 100 points you keep, up to 75.\"" },
    { "claim": "The card states the interest rule with the run's own step and cap", "verdict": "works", "evidence": "Step 10 / cap 50 read \"10 for every 100 points, up to 50\". After Moneylender it read \"20 for every 100 points\". After War Chest it read \"up to 75\"." },
    { "claim": "At 390×844, tapping the Points stat pins the card as a dialog with a close button", "verdict": "works", "evidence": "Tap (Playwright click) opened role=\"dialog\" titled Points, with a Close button focused, showing +250 income and +0 interest. Screenshot shows the card fits on screen. Close removed it and returned focus to the Points button. Tapping elsewhere also dismissed it. The × sits slightly over the card's right edge (cosmetic)." },
    { "claim": "Card pinned by keyboard, then buying a building changes the open card's interest (+50 to +40)", "verdict": "works", "evidence": "Pinned via focus + Enter at +20 interest (dialog). Then, with focus on the Archers recruit button, Enter bought it. Points went 190→95 and the open card updated live to Interest +0, still a dialog. The PR's exact +50→+40 transition was not repeated." },
    { "claim": "Hover, focus or tap opens the card (focus)", "verdict": "works", "evidence": "After moving the mouse away, focusing the Points button with JavaScript opened role=\"tooltip\" with the correct numbers." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
