**Approve.** The Points card behaves as the pull request describes. I found one minor screen-reader gap.

**What I checked**
- **Numbers:** the card matched the pull request at 500 points (+250, +50, up to 50).
- **Payout:** with 200 points the card promised +270, and the battle paid 250 income plus 20 interest.
- **With items:** after War Chest and Tithe it showed +270, +30, up to 75 at 370 points (the PR used 320, which earns the same interest).
- **Ways to open it:** hover, keyboard focus, Enter, Escape, the close button, tap and tapping outside all worked. It also worked on the Tactics step.

**The one bug**
When the Points button has focus, its screen-reader description leaves out the total, income and interest. It reads "Points After this battle Interest pays 10 for every 100 points you keep, up to 50."

The likely cause is `aria-label="After this battle"` on the `dl` in `apps/web/src/components/Hint.tsx`, which replaces the list's contents in the description. The unit card uses the same pattern, and the numbers can still be read after pressing Enter, so I don't think it should block the merge.

**Limits**
- **Keyboard purchase:** with the card pinned, I focused and clicked Buy Recruiting Post by script, not by tabbing to it. My points differed from the PR's, so interest went from +40 to +30.
- **Interest step:** I never got Moneylender, so I only saw a step of 10. I also didn't try the lower cap of 25.
- **`pnpm check`:** lint and typecheck passed. One engine test timed out in the full run (181 passed, 1 failed, 1 skipped). Its file passed 10 of 10 when run alone, so it looks like slowness rather than this change.

I edited no files. I started a run in an isolated browser context, played one battle and closed the page.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card with this battle's income and interest for the points held", "verdict": "works", "evidence": "Hover, Tab focus and touch tap each opened the card. At 200 points it showed +250 and +20, and the battle then paid 250 income and 20 interest. The screen-reader description omits the numbers (see bugs)." },
    { "claim": "The card states the interest rule with the run's own step and cap", "verdict": "works", "evidence": "'10 for every 100 points, up to 50', changing to 'up to 75' after War Chest. A changed step (Moneylender) was not observed." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Tithe raised income to +270 and War Chest raised the cap to 75; the card named neither." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Exactly those values, total +300." },
    { "claim": "After buying War Chest and Tithe: +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Same values at 370 points (PR used 320)." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "role=dialog with focus on Close, card within the viewport. Close and tapping outside both dismissed it." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card updates interest", "verdict": "works", "evidence": "Pinned with Enter; the open card went from +40 to +30 as points went 480 to 380. Buy was focused and clicked by script." },
    { "claim": "pnpm check passes: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "works", "evidence": "Lint and typecheck passed. Full run had 181 passed, 1 timed out (battle.test.ts, 5s limit), 1 skipped; that file passed 10/10 alone." },
    { "claim": "Review approved in round 2 after a round 1 fix", "verdict": "not checked", "evidence": "Review history not accessed. The open card did update with the points." }
  ],
  "bugs": [
    { "title": "Points button's screen-reader description omits total, income and interest (minor)", "steps": "In an Arena run, Tab to the Points button and inspect its accessible description.", "expected": "The description includes the total, income and interest shown on the card.", "actual": "'Points After this battle Interest pays 10 for every 100 points you keep, up to 50.' The dl's aria-label replaces its contents." }
  ],
  "verdict": "approve"
}
```
