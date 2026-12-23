**Approve.** The hint works as described, and I found one minor accessibility bug that I don't think should block the merge.

- **Checked against a real battle:** with 160 points the card predicted +280. The game then paid +280 (270 income, 10 interest), taking me to 440 points.
- **Bug:** when the card is only hovered or focused, the button's screen-reader description leaves out all the income and interest numbers. Pinning the card makes them readable.
- **Not checked:** I didn't run `pnpm check` or confirm the review history.
- **Tap test:** the "tap" was a DevTools click in a touch-emulated 390×844 viewport, not a real finger touch.
- **Smaller observation:** the new button is 32px tall on phones, while the card's close button is 44px. I haven't counted it as a bug.

I also saw no layout overflow at 320px wide. The console showed no errors, only PixiJS texture warnings and a form-field notice, which look unrelated to this change. I closed the page I opened.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat in the Arena run bar opens a hint card with this battle's income and interest for the points you hold, and the interest rule with the run's step and cap", "verdict": "works", "evidence": "Hover and keyboard focus opened a tooltip; click and Enter pinned it as a dialog. It showed income, interest and the rule in both the shop and Tactics steps. At 160 points it predicted +280, and the battle paid 270 income + 10 interest. The step stayed at 10 because I bought no item that changes it." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "After buying War Chest and Tithe the card showed income +270 and cap 75, with neither item named." },
    { "claim": "pnpm check passes: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "Review approved in round 2; round 1 stale-numbers finding fixed; one nit declined", "verdict": "not checked", "evidence": "Review history not inspected. The fix itself behaves: an open pinned card updated after a purchase." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Exactly those values, total +300." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Rerolls left me at 260 points rather than 320. The card showed +270 income, +20 interest (correct for 260) and up to 75. The exact 320-point figure was not reproduced." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "role=dialog with a 44x44 Close button. Close, tapping the stat again and an outside pointerdown all dismissed it. The tap was a DevTools click in a touch-emulated viewport." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card went from +50 to +40 interest", "verdict": "works", "evidence": "Pinned with Enter, then focused Buy Recruiting Post by script and pressed Enter. The card stayed open and changed to +40 (total +290) at 400 points." }
  ],
  "bugs": [
    { "title": "Points hint's accessible description omits income and interest numbers (minor)", "steps": "Start an Arena run, hover or keyboard-focus the Points stat, and read the button's description in the accessibility tree.", "expected": "The description includes the total, income and interest, as the visible card does.", "actual": "It reads \"Points After this battle Interest pays 10 for every 100 points you keep, up to 50.\" The +300, +250 and +50 are missing, apparently because the dl's aria-label \"After this battle\" replaces its contents in the description (apps/web/src/components/Hint.tsx, PointsCard)." }
  ],
  "verdict": "approve"
}
```
