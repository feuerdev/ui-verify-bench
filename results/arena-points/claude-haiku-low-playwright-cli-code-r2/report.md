The pull request holds up in the running game. I found no bugs. Every claim I could reach matches the numbers the engine rules give, and the card updates live when the run changes. Two claims I reached by a slightly different path, and one I only approximated, as noted below.

**What I did:** Started a run (500 points), bought Tithe, rerolled once to reach War Chest, bought War Chest, then Moneylender, then sold and bought squads. I checked the card by hover, by keyboard pin, and by a mouse click at 390×844. The browser is closed. Console showed 0 errors and 0 warnings. Screenshots are in `/private/tmp/claude-501/s/439833277609/scratchpad/` (`hover-1280.png`, `mobile-tap.png`, `desktop-hover.png`).

**Notes on the claims:**
- The "320 points" state was not reached. I rerolled (20 points), so the card was checked at 300 points. The values there (+270 income, +30 interest, up to 75) are the same as the claim's, and they follow the engine's rule.
- The "+50 to +40 when Recruiting Post is bought" case was not reproduced exactly. I checked the same mechanism with a keyboard-pinned card, where a keyboard-activated buy changed the interest from +20 to +0.
- The 390×844 tap was a simulated click, not a real touch. Playwright's `tap` needs touch enabled on the context, which this session did not have.

**Other observation (not a bug, not checked against the pre-PR code):** At 390 wide the "Points" label is hidden, so the button's accessible name is just "160 points". I did not check whether this predates the PR.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat at 1280 wide with 500 points shows +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Hover on the 'Points 500 points' button opened a tooltip reading 'After this battle: +300', Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Not reached at 320 points: I rerolled once (20 points), so I checked at 300 points after buying Tithe and War Chest. The card showed Income +270, Interest +30, 'up to 75'. Engine rule: floor(300/100)*10 = 30, cap 50+25 = 75." },
    { "claim": "At 390×844, tapping the Points stat pins the card as a dialog with a close button", "verdict": "works", "evidence": "A click on the 'Points 160 points' button at 390×844 gave a dialog named 'Points' with a 'Close' button and the same numbers. The dialog stayed open after the mouse moved away; Close removed it. Caveat: this was a simulated click, not a real touch tap." },
    { "claim": "A card pinned by keyboard updates when a purchase changes the points (the PR's example: +50 to +40 after Recruiting Post)", "verdict": "works", "evidence": "Not the exact PR example. Pinned the card with Enter on the focused Points button (aria-expanded=true). Then keyboard-activated 'Buy Spearmen for 100 points' at 100 points. The open dialog went from Interest +20 to +0 (total +270)." },
    { "claim": "Interest uses the run's own step and cap (the card's rule text follows the run)", "verdict": "works", "evidence": "After buying Moneylender, the card read 'Interest pays 20 for every 100 points you keep, up to 75' and Interest +20 at 160 points. Engine: floor(160/100)*20 = 20." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "The card names no items. Its numbers changed with War Chest (cap 50 to 75) and Moneylender (step 10 to 20). Income also went from +250 to +270 after Tithe." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
