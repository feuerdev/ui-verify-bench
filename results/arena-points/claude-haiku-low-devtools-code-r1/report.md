The pull request checks out in the running game. Every claim I could reproduce works, and I found no bugs. Two claims were only partly reproduced, and the Recruiting Post figure was not checked.

**What I did**
- Started a run at 500 points and hovered the Points stat. Income +250, interest +50, "up to 50".
- Rerolled until War Chest and Tithe appeared, then bought War Chest (80) and checked the card at 360 points, then bought Tithe (100) and checked at 110 points. The cap moved from 50 to 75 and Tithe's +20 is in the income figure.
- Checked keyboard focus, then Enter to pin. The card pinned as a dialog with a close button.
- With the card pinned by keyboard, I bought Spearmen and the open card's interest went from +10 to +0 without closing.
- At 390×844 with touch emulation, tapping the stat pinned the card as a dialog with a close button, and it fit the screen.

**Deviations from the PR's scenario**
- Rerolls cost 10, 20, 30, 40 and 50 points, so I could not hit exactly 320 points with both items. I checked the same formula at 360 and 110 points instead.
- Recruiting Post was not in the shop after the rerolls, so I could not reproduce the PR's +50 → +40 step. I used a Spearmen purchase instead (+10 → +0), which tests the same live-update behaviour.

**Observations, not bugs**
- A mouse click outside a pinned card closes it. The PR doesn't claim otherwise, so I treated this as normal dismissal.
- On mobile the top-bar Points stat shows no visible "Points" label. The button's accessible name is just "10 points". This is outside the PR's claims.
- No console errors or warnings appeared.

**Pages:** I didn't open any new pages. I navigated the existing one (it started on the Tutorial) through the game screens and left it on the run screen with the viewport reset to 1280×800. I did not edit files, commit or comment.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat in the Arena run bar opens a hint card with this battle's income and interest at 1280 wide, 500 points: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "At 500 points the hover card read 'AFTER THIS BATTLE: +300 / Income +250 / Interest +50' and 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "Interest rule shows the run's own step and cap", "verdict": "works", "evidence": "Card text read 'Interest pays 10 for every 100 points you keep, up to 50' before War Chest and 'up to 75' after War Chest was bought (cap 50 + 25)." },
    { "claim": "Items are included in the income and interest numbers", "verdict": "works", "evidence": "After buying Tithe (+20 income), the card at 110 points read Income +270 (250 + 20), Interest +10, up to 75. The card names no items." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Not reproduced at exactly 320 because rerolls cost points. War Chest alone at 360 points gave Interest +30 and 'up to 75'. Tithe at 110 points gave Income +270, Interest +10, 'up to 75'. The formula matches the PR's figures." },
    { "claim": "Focusing the stat opens the card", "verdict": "works", "evidence": "Calling focus() on the .run-points-hint button showed the card (role dialog content: Income +270 / Interest +0 at 10 points)." },
    { "claim": "Tapping at 390×844 pins the card as a dialog with a close button", "verdict": "works", "evidence": "Emulated touch tap on the '10 points' button gave class 'hint-card pinned', role 'dialog', a close button, and a 340px-wide card that fits the screen. A screenshot shows the close X." },
    { "claim": "Card pinned by keyboard stays open and updates when points change (PR: Recruiting Post +50 → +40 interest)", "verdict": "works", "evidence": "Recruiting Post was not in the shop, so I used Spearmen. With the card pinned by Enter and focus moved to 'Buy Spearmen for 100 points', pressing Enter took points 110 → 10 and the open card went from 'Interest +10' to 'Interest +0' with income +270. The card stayed open. Mouse clicks elsewhere do close a pinned card." },
    { "claim": "Buy Recruiting Post while the card is pinned: open card went from +50 to +40 interest", "verdict": "not checked", "evidence": "Recruiting Post was not in the shop after the rerolls. The same live-update behaviour was checked with a Spearmen purchase." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
