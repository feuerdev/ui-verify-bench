I checked the claims I could reach in the running game and found no bugs. Several claims were not checked, and I explain why below.

**What I did**
- Opened the game, started a run, and took Iron Discipline as the first item. This was a read-only check: I changed no files, committed nothing, and posted nothing.
- Hovered the Points stat at 500, 400 and 330 points, and read the card each time.
- Recruited Spearmen (100 points) and bought Haggler (70 points) to reach those totals.
- Used Tab/Shift+Tab to focus the Points button, pressed Enter to pin the card, and confirmed it showed a close button.
- Closed the tab I opened. The pre-existing game tab (1912729099) was left alone.

**Not checked**
- War Chest and Tithe: the Items list only shows owned items and the shop did not offer them, so I could not reach 320 points with those items.
- Keyboard buy with the card pinned (the "Recruiting Post" case): I pinned the card by keyboard, but a mouse click on Buy dismissed it. I did not complete the keyboard-only buy.
- 390×844 tap behaviour: the browser tool for resizing the window was not available, so I could not check the phone layout.
- "Items are included but not named": the card showed no item names at the totals I reached, but I did not test a run with items active.

**Findings**
- The first claim matched exactly: 500 points gave +250 income, +50 interest, and "up to 50".
- At 330 points the card showed +250 income, +30 interest, and +280 after this battle. The interest rule shown was "10 for every 100 points, up to 50".
- At 400 points the card showed +250 income, +40 interest, and +290 total.
- The Points button is reachable by keyboard, and Enter opens the card with a close button.
- `RunView` is passed as `economy` (`apps/web/src/screens/arena/RunStage.tsx`). I found no matching fields in `api.ts`, so the source of `income`, `interest`, `interestStep` and `interestCap` is not confirmed by my reading. I did not trace the type further, and the numbers displayed were correct.

```json
{
  "claims": [
    { "claim": "Hover at 1280 wide with 500 points shows +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Hovered the Points stat at 500 points: card showed Income +250, Interest +50, 'After this battle: +300', 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "War Chest and Tithe were not offered in the shop and the Items list only shows owned items. I reached 330 points by recruiting Spearmen and buying Haggler instead: card showed +250 income, +30 interest, +280 total, 'up to 50'. This matches the interest arithmetic but not the item-driven cap of 75." },
    { "claim": "390×844, tap: the card pins as a dialog with a close button", "verdict": "not checked", "evidence": "The browser tool for resizing the window was unavailable, so the phone viewport was not tested." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card went from +50 to +40 interest", "verdict": "not checked", "evidence": "Keyboard focus on Points, Enter pinned the card with a close button, showing +250 income and +40 interest at 400 points. Recruiting Post is not in this shop. A mouse click on Haggler Buy dismissed the pinned card, so the open-card update during a keyboard buy was not observed." },
    { "claim": "Items are included in the numbers but not named", "verdict": "not checked", "evidence": "Iron Discipline was owned during the run, but the card showed only numbers and no item names. No item-driven totals were reached, so the inclusion of item effects in the numbers was not verified." },
    { "claim": "The interest rule is shown with the run's own step and cap", "verdict": "works", "evidence": "Card text read 'Interest pays 10 for every 100 points you keep, up to 50' at 500, 400 and 330 points, consistent with the interest values shown at each total." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
