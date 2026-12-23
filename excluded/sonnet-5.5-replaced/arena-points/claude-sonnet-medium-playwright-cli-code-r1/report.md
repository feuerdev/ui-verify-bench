The Points hint card works in every case I could check. I found no bugs. I could not check the Tithe scenario.

**What I saw**
- **1280 wide, 500 points, hover:** the card showed "After this battle: +300", with Income +250 and Interest +50. The rule line read "Interest pays 10 for every 100 points you keep, up to 50."
- **After buying War Chest (420 points):** Interest was +40 and the cap read "up to 75". Income stayed +250. The game's item code (`items.ts`) shows War Chest raises the interest cap by 25, not income.
- **Tithe:** I could not check this. Tithe never appeared in the shop, and rerolling did nothing once the shop had no item offers left. So the +270 income, +30 interest and 75 cap case is not checked. I did see +30 interest at 320 points, reached with Mail Shirts, War Chest and Recruiting Post instead of Tithe.
- **390×844, tap:** the card opened as a dialog titled "Points" with a Close button. The Close button dismissed it.
- **Keyboard pin, then buy:** I focused the Points button and pressed Enter, which opened the card as a dialog. At 320 points it showed Interest +30. I then bought Long Pikes by keyboard. The open card updated to Interest +10 at 160 points, so it does not keep stale numbers.
- **Items not named:** the card shows only the numbers and the rule, with no item names.

**Other observations (not bugs)**
- Clicking a Buy button with the mouse while the card was pinned closed the card. I read that as a click outside the card.
- On the narrow layout the "Points" label next to the number is hidden, so the button's accessible name is just "160 points". I did not compare this with the layout before the PR.

```json
{
  "claims": [
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Hover tooltip showed After this battle +300, Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "Tithe never appeared in the shop, and rerolling did nothing once the shop had no item offers. With War Chest alone (420 points) the card showed income +250, interest +40, cap 75. At 320 points (Mail Shirts, War Chest, Recruiting Post) it showed interest +30. The +270 income figure was not reproduced." },
    { "claim": "390×844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "Tapping the Points stat opened dialog 'Points' with a Close button and the correct numbers. The Close button dismissed it (screenshot checked)." },
    { "claim": "Card pinned by keyboard, then Buy: the open card updates (+50 to +40 interest in the PR; here the same recalculation)", "verdict": "works", "evidence": "Pinned with Enter on the focused Points button (dialog, Interest +30 at 320 points). After buying Long Pikes by keyboard the open card read Interest +10 at 160 points." },
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card; items are included in numbers but not named", "verdict": "works", "evidence": "Hover gave a tooltip, keyboard Enter gave a pinned dialog, tap gave a dialog. None of them listed item names; the numbers changed after buying items." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
