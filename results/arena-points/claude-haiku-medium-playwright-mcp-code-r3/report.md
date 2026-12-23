The pull request holds up on everything I could reach in the game. Two claims need a different run to check: the War Chest/Tithe "up to 75" cap and the run-specific step and cap. I found no bugs.

**What I did:** Started a run at 1280 wide and hovered the Points stat, then bought Pike Wall (no economy effect) and rerolled until Plunder (+75 income) showed up. Next I used the keyboard to pin the card and buy Spearmen, then tested Escape. Last, I resized to 390×844 and clicked the stat. The viewport is phone-sized, but this was a Playwright mouse click, not a real touch. I also hovered a unit row to check the other hint cards.

**Things I did in the game:** I bought Plunder and Spearmen and tried to sell a Spearman (the sell did nothing). I also clicked "Abandon run" on the home page, but cancelled it at the confirmation, because abandoning changes rank. That run is still in progress at 80 points.

**Not reached:** War Chest, Tithe, Moneylender and Mercenary Captain never appeared in the offers I could afford. A new run would need the run to be abandoned, which changes rank, so I didn't do it.

```json
{
  "claims": [
    { "claim": "Hover at 1280 wide with 500 points shows +250 income, +50 interest, and 'up to 50'", "verdict": "works", "evidence": "Hovering the Points button at 1280 wide with 500 points opened a tooltip with role=tooltip showing 'After this battle: +300', Income +250, Interest +50, and 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "War Chest and Tithe never appeared in the offers I could afford, so the 75 cap was not seen. The same income-and-interest path was checked with Plunder instead: at 330 points the card read Income +325 (250 base + 75 Plunder), Interest +30, After this battle +355, which matches the formula." },
    { "claim": "390×844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "At 390×844 a click on the Points stat (Playwright mouse click, not a real touch) gave #hint-card role=dialog, class 'hint-card pinned', aria-expanded=true, with a Close button. The card fit in x=42..382. Its Close button removed the card and the stat's aria-expanded went back. At 80 points it read Income +325, Interest +0." },
    { "claim": "Card pinned by keyboard, then buying updates the open card: +50 to +40 interest", "verdict": "works", "evidence": "I focused the Points button and pressed Enter, which pinned the card as a dialog. Then I focused 'Buy Spearmen for 100 points' and pressed Enter. Points went 330 to 230 and the open card updated live from Interest +30 to +20 (After this battle +355 to +345) and stayed pinned. The exact +50 to +40 Recruiting Post figures were not reproduced; this checks the same live-update behaviour with different numbers." },
    { "claim": "Interest rule shows the run's own step and cap", "verdict": "not checked", "evidence": "The card showed 'Interest pays 10 for every 100 points you keep, up to 50' at every point I checked, which are the default values. No run-changing item (Moneylender, War Chest, Mercenary Captain) was reached, so the run-specific step and cap were not seen changing. Code: the card reads interestStep and interestCap from the run view, which comes from runRules, so it should follow the run." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "After buying Plunder (+75 income), the card read Income +325, which includes the item, and the card text does not contain the word 'Plunder'." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
