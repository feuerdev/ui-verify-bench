**Verdict: approve.** I found no bugs caused by this pull request. The card's numbers were right in every state I checked, and one real battle paid exactly what it forecast: 390 points + 250 income + 30 interest = 670.

I tested in Firefox at widths of 320, 390, 768, 1024 and 1280, though not every interaction at every width. The browser logged no errors in the first session, up to the point I checked.

- **Phone taps:** some of my early taps left no card open. My test was scrolling the page just before tapping, and the late scroll closed the card. When the page had settled at the top first, 4 of 4 taps pinned it.
- **Keyboard purchase:** I reproduced the live update with different amounts from the PR's. With the card pinned, buying Recruiting Post took interest from +20 to +10.
- **Not checked:** `pnpm check`, the review history, and what the card says on a run's final battle.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card", "verdict": "works", "evidence": "Hover and keyboard focus showed a tooltip. Click, Enter and touch tap pinned a dialog. Also worked on the Tactics step." },
    { "claim": "The card shows this battle's income and interest for the points held", "verdict": "works", "evidence": "500 points: +250/+50. 390: +250/+30, and the battle then paid 280, taking points to 670. 170: +270/+10." },
    { "claim": "The card states the interest rule with the run's own step and cap", "verdict": "works", "evidence": "'10 for every 100 points you keep, up to 50', changing to 'up to 75' after War Chest. A changed step (Moneylender) was not seen in game." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Tithe made income 270 and Plunder made it 325. War Chest raised the cap to 75. The card named none of them." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Exactly those values, with 'After this battle: +300'." },
    { "claim": "After War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Exactly those values at 320 points." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "role=dialog with a close button, inside the viewport with no horizontal scroll. Close, a second tap and an outside tap each dismissed it." },
    { "claim": "A card pinned by keyboard updates when Recruiting Post is bought", "verdict": "works", "evidence": "The open card went from +20 to +10 interest (270 to 170 points). The PR's +50 to +40 starting state was not recreated." },
    { "claim": "The card no longer keeps the numbers it opened with (round 1 fix)", "verdict": "works", "evidence": "The pinned card updated after rerolls, Recruiting Post and Plunder." },
    { "claim": "pnpm check passes: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "I did not run it." },
    { "claim": "Review approved in round 2, with one nit declined", "verdict": "not checked", "evidence": "I did not look at the review on GitHub." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```

I closed the browser and the extra phone session. The test runs I started are still in the local game, and my screenshots are in the `agent` folder.
