The PR's core claims hold in the running game, and I found no bugs. Two of its specific scenarios were only partly reproduced, as noted below.

**What I did:** Started a run, took Pike Wall (no economy effect), and checked the Points card at 500 points on a 1280-wide page and at 390×844 with touch. Then I bought War Chest, rerolled once to look for Tithe, and checked the card at 400 points. I also tested the keyboard path by pinning the card with Enter and buying Haggler, then checked the card's text in the DOM and the snapshot. I read the PR diff and the hint hook, and checked that the card's fields come from the server's `interest` and `interestStep`/`interestCap`.

**Partly reproduced:**
- Tithe never appeared in the shop, even after one reroll, so the "+270 income / up to 75 with Tithe" scenario is not checked. War Chest's cap effect is checked: at 400 points the card showed +250 income, +40 interest, up to 75.
- The PR's exact sequence (keyboard-pinned card, then Buy Recruiting Post, +50 → +40) was not reproduced. My first Recruiting Post purchase used a mouse click on a card that was open from focus, not pinned, so it closed. That is the hook's designed behavior. The keyboard-pinned update did work with Haggler: +30 → +20 interest, total +280 → +270.

**Other observations (not bugs):**
- On mobile the run bar hides the "Points" label, so the button's accessible name is just "230 points". That comes from the existing `.run-bar .stat-label { display: none }` rule, not this PR.
- The run I started is still in progress on the local server, and the browser page is still open at `http://localhost:5173/run`. I did not open any extra pages, and the browser would not let me close the last one.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat at 500 points (1280 wide) shows +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Hovered the Points button at 500 points with Pike Wall as the only item. Snapshot showed 'AFTER THIS BATTLE: +300', Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "Bought War Chest (500 → 420). Tithe never appeared in the shop, even after one reroll, so the 320-point state was not reached. The War Chest part was checked at 400 points: card showed +250 income, +40 interest, 'up to 75' (cap raised from 50 to 75, so items are reflected in the numbers)." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "With War Chest owned, the card's 'up to' value changed to 75 and the card text names no item. The card text reads only 'Points', 'After this battle', 'Income', 'Interest' and the interest rule." },
    { "claim": "At 390×844, tapping the Points stat pins the card as a dialog with a close button", "verdict": "works", "evidence": "Tap at 230 points showed card with role=dialog, class 'hint-card pinned', a 'Close' button, and '+270' / '+250' / '+20' / 'up to 75'. The screenshot shows it pinned under the run bar. Close button closed the card and returned focus to the Points button." },
    { "claim": "Card pinned by keyboard, then a purchase: the open card's interest updates (PR example: +50 → +40 after Buy Recruiting Post)", "verdict": "works", "evidence": "Exact PR sequence not reproduced. Keyboard-pinned card (focus + Enter) at 300 points showed +30 interest. Then Buy Haggler (focused, Enter) took points to 230 and the still-open card updated to '+270' total, '+20' interest, 'up to 75'. A mouse click on Buy Recruiting Post while the card was open from focus only (not pinned) closed the card, as the hook's blur handling is designed to do." },
    { "claim": "Interest rule text shows the run's own step and cap", "verdict": "works", "evidence": "With War Chest owned the text read 'Interest pays 10 for every 100 points you keep, up to 75.' Step 10 and cap 75 match the server fields (interestStep 10, interestCap 75)." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
