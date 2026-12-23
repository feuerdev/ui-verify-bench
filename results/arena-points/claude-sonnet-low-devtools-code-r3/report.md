The card's numbers and interactions behaved correctly, but I'm requesting changes for one accessibility bug: **the card's description for assistive technology leaves out all the numbers.**

On hover or focus, Chrome computes the Points button's description as "Points After this battle Interest pays 10 for every 100 points you keep, up to 50." The total, income and interest are missing, although they show on screen. The likely cause is the `aria-label` on the `<dl>` in `PointsCard` (`apps/web/src/components/Hint.tsx`), which replaces the list's contents in that description. I didn't test with a real screen reader.

Two limits on what I checked:
- **Exact purchase scenario:** I didn't reproduce the 320-point War Chest and Tithe state. I checked each item separately instead.
- **Recruiting Post:** I bought Tithe with the card pinned, which caused the same +50 to +40 interest change.

One battle also paid out what the card predicted: 45 points plus +270 became 315. The only console messages I saw on the phone page were PixiJS warnings and a form-field notice.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card", "verdict": "works", "evidence": "Hover at 1280 wide showed the card. Keyboard focus showed a tooltip and Enter pinned it. Clicking at 390x844 with touch emulation pinned it. Escape closed it and returned focus to the stat." },
    { "claim": "The card shows this battle's income and interest for the points held", "verdict": "works", "evidence": "500 points: +250 / +50. 380 with Tithe: +270 / +30. 315 in round 2: +270 / +30. A battle fought at 45 points with +270 predicted ended at 315." },
    { "claim": "The card states the interest rule with the run's own step and cap", "verdict": "works", "evidence": "'10 for every 100 points you keep, up to 50', and 'up to 75' after buying War Chest. A changed step (Moneylender) was not checked." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Tithe raised income to 270 and War Chest raised the cap to 75; the card named neither." },
    { "claim": "pnpm check passes: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "I did not run it." },
    { "claim": "Review approved in round 2, round 1 finding fixed, one nit declined", "verdict": "not checked", "evidence": "I did not look at the review history. The stale-numbers behaviour did not occur in the game." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Seen exactly, with a total of +300." },
    { "claim": "After War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "That exact state was not reproduced. Separately, Tithe at 380 gave +270 / +30, and War Chest raised the cap to 75." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "role=dialog with a focused Close button, fully on screen; Close dismissed it." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card goes from +50 to +40 interest", "verdict": "works", "evidence": "Checked with Tithe instead of Recruiting Post, both costing 100. The card stayed open and went from +250 / +50 to +270 / +40 at 400 points." }
  ],
  "bugs": [
    { "title": "Points hint description omits the total, income and interest", "steps": "In an Arena run, hover or keyboard-focus the Points stat and inspect the button's accessible description (aria-describedby=hint-card).", "expected": "The description includes the total, income and interest shown on the card.", "actual": "It reads 'Points After this battle Interest pays 10 for every 100 points you keep, up to 50.' with no income, interest or total. Likely caused by aria-label on the dl in PointsCard." }
  ],
  "verdict": "request changes"
}
```
