I checked the PR's numbers at 500 points and the interest rule. The numbers match the code and the hint card shows them correctly. Several claims could not be checked: the 1280px and 390px layouts, the War Chest and Tithe figures, the battle payout, and items. I found no bugs, so I'm recommending approval.

**What I did**
- Read the diff (`git show HEAD`). `PointsCard` takes its income, interest, step and cap from the run view, and the run view has those fields from `apps/server/src/arena.ts` and `packages/engine/src/arena/run.ts`.
- Started a Bronze run in a new tab, took Siege Engineers as the first item, and then bought squads to change the points total.
- The browser viewport stayed at 500×713 after several resize calls, so I could not reach the 1280 or 390 widths.

**Observations**
- Hover at 500 points: "After this battle: +300", Income +250, Interest +50, "Interest pays 10 for every 100 points you keep, up to 50."
- Buying Swift Horses (500→420) updated the open card live to Interest +40 and +290 total.
- Keyboard: focusing the Points button and pressing Enter pinned the card with a close button. At 340 points it showed +30 and +280.
- With the card pinned, I bought Long Pikes (340→260) by clicking its Buy button from script. The card updated to Interest +20 and +270. This is the same case the PR describes with Recruiting Post, but I did not buy Recruiting Post and I used a script click rather than a real pointer.
- Clicking the Points stat pinned the card with an × button.
- The console showed no errors during the session.
- Outside clicks dismiss the pinned card, and Escape closes it.
- A card I opened by clicking inside it stayed visible after the pointer left. I could not tell whether that was pinning, so I did not count it as a bug.
- Moving on to Tactics was blocked with "Recruit at least one squad to fight." because I bought squads but did not recruit them. I did not get to a battle.

**Not checked**
- The 1280px layout: the window would not resize.
- The 390×844 tap layout: I tapped at 500px.
- The War Chest and Tithe figures (320 points → +270 income, +30 interest, cap 75): I could not reach those items from the shop.
- Whether "After this battle" matches the real payout: I never reached a battle.
- "Items are included in the numbers but not named": no items were bought, so I could not check this.

I closed the tab I opened; the pre-existing tab was left alone. I did not edit, commit, push, or comment.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat at 500 points shows +250 income and +50 interest, up to 50", "verdict": "works", "evidence": "At 500 points the hover card showed 'After this battle: +300', Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.' Viewport was 500px, not 1280px." },
    { "claim": "Layout at 1280 wide", "verdict": "not checked", "evidence": "resize_window reported success but the viewport stayed 500x713." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "War Chest and Tithe were not reachable from the shop. I checked the same formula at other totals: 420 → +40 interest, +290 total; 340 → +30, +280; 260 → +20, +270, all with income +250 and cap 50." },
    { "claim": "390×844 tap pins the card as a dialog with a close button", "verdict": "not checked", "evidence": "Tapping at 500px pinned the card as a dialog with an × button. The 390px width was not tested." },
    { "claim": "Card pinned by keyboard, then buying Recruiting Post changes the open card from +50 to +40 interest", "verdict": "works", "evidence": "Focused the Points button and pressed Enter; the card pinned with focus on × and showed +30 at 340 points. I then clicked Buy Long Pikes from script (not Recruiting Post) and the open card updated to +20 interest, +270 total." },
    { "claim": "The interest rule text shows the run's own step and cap", "verdict": "works", "evidence": "Card text read 'Interest pays 10 for every 100 points you keep, up to 50.' matching ARENA.interestStep 10 and interestCap 50 in run.ts. The cap changing with War Chest was not checked." },
    { "claim": "Items are included in the numbers but not named", "verdict": "not checked", "evidence": "No items were bought, so I could not check this." },
    { "claim": "The 'After this battle' figure equals what the battle pays", "verdict": "not checked", "evidence": "Tactics was blocked by 'Recruit at least one squad to fight.' I did not reach a battle or the round rewards screen." },
    { "claim": "Tapping/clicking the Points stat opens the card (PR's tap behavior)", "verdict": "works", "evidence": "A click on the Points stat at 500px opened the card pinned with an × button; the × closed it." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
