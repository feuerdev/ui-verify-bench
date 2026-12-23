**Approve.** Every in-game claim held up and I found no bugs.

**Beyond the PR's claims**
- **Payouts match the card:** round 1 predicted and paid +270. Round 2 predicted +300 and paid 270 income plus 30 interest.
- **Card controls:** hover, leaving, click to pin and unpin, outside click, Close, Escape and Tab away all behaved. Unit hint cards still opened.
- **Layout:** the card stayed on screen at 320, 768 and 1024 wide, with no sideways scrolling at those widths.
- **Console:** there were no errors. The 10 warnings listed were PixiJS texture warnings.

**Limits of the check**
- **War Chest and Tithe:** I didn't hit exactly 320 points with both. War Chest alone at 320 showed +250, +30, up to 75. Both items at 345 showed +270, +30, up to 75.
- **Keyboard purchase:** I pinned the card with Enter and bought with Enter, but moved focus to the Buy button by script rather than tabbing to it.
- **Tap:** this used emulated touch in a desktop browser, not a real phone.
- **Not checked:** the review history and issue #181 itself.

**Minor note, not a bug:** on a 390-wide screen the Points button is about 68×32 px, which is a fairly short tap target.

Running `pnpm check` also installed the dependencies in the repository first. `git status` showed no changes afterwards. My screenshots are in the `agent` folder, and I closed the browser.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card with this battle's income and interest for the points held, and the interest rule with the run's step and cap", "verdict": "works", "evidence": "Hover and focus opened a tooltip, and click or emulated tap opened a dialog, showing income, interest and 'Interest pays 10 for every 100 points you keep, up to 50' (75 after War Chest). Round payouts of +270 and +300 matched the card." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "War Chest raised the cap from 50 to 75 and Tithe raised income from 250 to 270. Neither item was named on the card." },
    { "claim": "pnpm check: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "works", "evidence": "Ran it: eslint, prettier and typecheck passed, 182 tests passed and 1 was skipped." },
    { "claim": "Review approved in round 2; the round 1 finding (card kept its opening numbers) was fixed and one nit declined", "verdict": "not checked", "evidence": "I did not see the review history. The fix itself behaves: an open card updated after a purchase. The title div inside the dl matches UnitCard." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "At 1280x800 with 500 points the card showed +300 total, +250 income, +50 interest, up to 50." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Exact state not reproduced. War Chest alone at 320 showed +250, +30, up to 75. Both items at 345 showed +270, +30, up to 75." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "An emulated touch tap opened role=dialog with a Close button, fully on screen. Close, a second tap and an outside tap dismissed it." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card went from +50 to +40 interest", "verdict": "works", "evidence": "Pinned with Enter, then pressed Enter on Buy Recruiting Post (focus moved there by script). The dialog stayed open and interest changed from +50 to +40." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
