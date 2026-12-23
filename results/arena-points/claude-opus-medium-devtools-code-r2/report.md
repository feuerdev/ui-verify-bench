I recommend requesting changes. All four claims in the PR work in the game, but screen readers don't get the numbers from the card.

**What I checked**
- **Hover at 1280 wide, 500 points:** the card showed income +250, interest +50, a total of +300 after this battle, and "Interest pays 10 for every 100 points you keep, up to 50."
- **War Chest and Tithe:** rerolls cost me points, so I didn't land on 320. At 390 points with War Chest only, the card showed +250 and +30, up to 75. At 260 points with both items it showed +270 and +20, up to 75. Both match the rule and are consistent with the PR's +270 / +30 at 320. Item names never appear in the card.
- **Phone size, 390×844 with touch:** tapping the stat pins the card as a dialog with a Close button. Close shuts it and puts focus back on the Points button.
- **Keyboard pin, then Buy Recruiting Post:** focus opens the card as a tooltip and Enter pins it. Buying Recruiting Post by keyboard dropped the open card from +40 to +30 interest (440 → 340 points). Buying Spearmen in round 1 also updated it, from +20 to +10.
- **The forecast is right:** the card said +280 before the first battle. The Defeat screen paid "+280 points, 270 income and 10 interest", and round 2 started at 440. The console showed only PixiJS texture warnings, no errors.

**Bug: screen readers miss the numbers.** When the card opens as a tooltip, the button's accessible description reads only "Points After this battle Interest pays 10 for every 100 points you keep, up to 75." Income, interest and the total are missing. The cause is the `aria-label="After this battle"` on the card's `<dl>`, which replaces its contents in the description. Unit cards built the same way lose their stats in the same place, so the pattern is older than this PR. Here, though, the numbers are what the card is for. Once the card is pinned as a dialog, its contents can still be read normally.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card with this battle's income and interest and the interest rule with the run's own step and cap", "verdict": "works", "evidence": "Hover and focus open a role=tooltip card; tap/click/Enter pin it as role=dialog. It shows the total, income, interest and 'Interest pays {step} for every 100 points you keep, up to {cap}'; the cap moved from 50 to 75 after War Chest." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "With War Chest and Tithe owned: income +270, cap 75. The card text names no items." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Card read 'AFTER THIS BATTLE: +300, Income +250, Interest +50 ... up to 50.'" },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Rerolls cost me points, so I didn't reach 320 exactly. At 260 points with both items: +270 income, +20 interest, up to 75, which is correct by the rule. With War Chest only at 390: +250, +30, up to 75." },
    { "claim": "390×844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "With 390x844 touch emulation, a tap opened role=dialog, aria-labelledby=hint-title, with a focused Close button. Close shut the card and returned focus to the Points button." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card went from +50 to +40 interest", "verdict": "works", "evidence": "In round 2 I pinned the card with Enter, then bought Recruiting Post by keyboard. The open card went from +40 to +30 interest (440 to 340 points), the same 10-point drop as the claim from a different start. Buying Spearmen in round 1 also updated it, from +20 to +10." },
    { "claim": "Card numbers stay live (round 1 review fix)", "verdict": "works", "evidence": "An open card updated after each purchase. The +280 forecast matched the battle reward of '270 income and 10 interest', and round 2 started at 440." },
    { "claim": "pnpm check: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "I did not run the check script." }
  ],
  "bugs": [
    { "title": "Points hint tooltip's accessible description omits income and interest", "steps": "Start an Arena run, focus the Points stat in the run bar by keyboard so the tooltip opens, and inspect the button's accessible description (a11y tree or screen reader).", "expected": "The description includes the after-battle total and the income and interest values, e.g. '+280, Income +270, Interest +10'.", "actual": "Description is 'Points After this battle Interest pays 10 for every 100 points you keep, up to 75.' The aria-label on the <dl class=hint-stats> replaces its contents, so none of the numbers are announced. Unit cards built the same way lose their stats too." }
  ],
  "verdict": "request changes"
}
```
