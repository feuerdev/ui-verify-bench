I've finished testing and closed my page, so here's the report.

**Verdict: approve.** The card worked by hover, keyboard focus, click and touch tap, and its numbers matched what the game paid. I found one minor accessibility bug that's worth a follow-up but, in my view, doesn't block the merge.

- **Payout:** with 135 points, War Chest owned, the card promised +260. After round 1 the balance was 395, which is exactly 135 + 260.
- **Live update:** a pinned card changed as soon as I bought War Chest, and again when I bought Recruiting Post.
- **Screen readers:** on focus, the button's description leaves out the income, interest and total. It reads only "Points After this battle Interest pays 10 for every 100 points you keep, up to 50." The likely cause is that the card's stats list has its own label, "After this battle", which replaces its contents in the description. The numbers are still there to read once the card is pinned.

I didn't run `pnpm check`, and I couldn't check the review history.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card with this battle's income and interest", "verdict": "works", "evidence": "Hover and Tab focus opened a tooltip. Click, Enter and touch tap pinned a dialog. It showed income and interest on both the shop and tactics steps." },
    { "claim": "The card states the interest rule with the run's own step and cap", "verdict": "works", "evidence": "'10 for every 100 points you keep, up to 50' at the start and 'up to 75' after War Chest. A changed step (Moneylender) was not tried." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "War Chest raised the cap to 75 and Tithe raised income to 270. Neither was named in the card." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Exactly these values, total +300." },
    { "claim": "After War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "The exact 320-point state was not reproduced. At 420 with War Chest: +40, up to 75. At 330: +30. At 205 after also buying Tithe: +270 income, +20 interest, up to 75." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "The card pinned with a focused Close button, fit on screen with no horizontal overflow, and Close dismissed it." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card updates its interest", "verdict": "works", "evidence": "Bought by keyboard with the card open. It stayed open and went from +30 to +20 (330 to 230 points). Earlier, buying War Chest took it from +50 to +40." },
    { "claim": "The numbers match what the battle pays", "verdict": "works", "evidence": "135 points with +260 on the card became 395 after round 1." },
    { "claim": "pnpm check passes: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "Review approved in round 2 after a fix in round 1", "verdict": "not checked", "evidence": "Review history was not looked at. The open card did stay current after purchases." }
  ],
  "bugs": [
    { "title": "Points hint's accessible description omits the income and interest numbers (minor)", "steps": "Start a run, Tab to the Points button, and inspect its accessible description in the accessibility tree.", "expected": "The description includes the total, income and interest that the card shows.", "actual": "It reads 'Points After this battle Interest pays 10 for every 100 points you keep, up to 50.' with no +300, +250 or +50. A screen reader was not run; this is from Chrome's accessibility tree." }
  ],
  "verdict": "approve"
}
```
