I recommend requesting changes. All four claims work in the game, but I found two problems with the new Points button: screen readers don't get the numbers, and the button is a small tap target on phones.

**What I checked**
- **1280 wide, 500 points, hover:** the card shows +250 income, +50 interest, "After this battle: +300", and "Interest pays 10 for every 100 points you keep, up to 50." This matches the PR.
- **After buying Tithe and War Chest:** the cap went to 75 and income to +270. I had paid 10 points for a reroll to find War Chest, so I held 310 points instead of the PR's 320 and saw +30 interest. That is the right result for 310 points. No item is named on the card.
- **390×844 with touch emulation, tap:** the card pins as a dialog with a 44×44 close button, and focus moves to that button. Close, tapping outside the card, and Escape all close it, and focus returns to the Points button.
- **Pinned by keyboard, then Buy Recruiting Post with the keyboard:** the open card changed from +30 to +20 interest and the cap stayed at 75. The PR's +50 → +40 is the same 10-point drop from a different starting balance.
- **The card against a real battle:** the card said +280 (270 + 10). After the battle the game paid "+280 points, 270 income and 10 interest", and round 2 opened with 115 + 280 = 395 points. The card on the tactics step and in round 2 was also correct. The keyboard focus ring is visible.
- **Console:** only PixiJS warnings from the battle screen, which this PR doesn't touch.
- **Not run:** `pnpm check` and the review rounds. I didn't run `pnpm check` because this was read-only verification.

**Bugs**
1. **Screen readers don't get the numbers.** The `dl` in `apps/web/src/components/Hint.tsx:202` has `aria-label="After this battle"`. That label replaces the list's content when the browser builds the button's description. So the hover/focus description reads only "Points After this battle Interest pays 10 for every 100 points you keep, up to 50." The income, interest and total are missing, and they are the point of the feature. UnitCard has the same pattern, but here it hides all the figures.
2. **Small tap target on phones.** At 390 wide the Points button is about 70×32px. The rest of the phone layout uses at least 44px, including the Replay link in the same bar.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card with this battle's income and interest and the interest rule with the run's own step and cap", "verdict": "works", "evidence": "Hover and keyboard focus open role=tooltip; click/tap pins role=dialog. Card shows Income, Interest, 'After this battle' total and 'Interest pays {step} for every 100 points you keep, up to {cap}'." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "With Tithe and War Chest owned, income showed +270 and cap 75; the card text names no item." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Fresh run with Merchant Guild, 500 points, hover: '+300 total, Income +250, Interest +50, up to 50'." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Bought Tithe, rerolled once (10 points), bought War Chest: at 310 points the card showed Income +270, Interest +30, up to 75." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "Touch emulation 390x844: tap pinned role=dialog, aria-labelledby=hint-title, 44x44 Close button focused; Close, tap outside and Escape close it and focus returns to the Points button." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card updates its interest", "verdict": "works", "evidence": "Pinned with Enter, bought Recruiting Post with Enter: points 310 to 210, the open dialog changed from Interest +30 to +20 and total from +300 to +290 (the PR's +50 to +40 is the same drop from a different balance)." },
    { "claim": "Card numbers match what the battle pays", "verdict": "works", "evidence": "Card said +280 (270+10) at 115 points; after the battle the result showed '+280 points, 270 income and 10 interest' and round 2 opened at 395." },
    { "claim": "pnpm check: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "Read-only verification; I did not run the test suite." },
    { "claim": "Review approved in round 2 after the stale-numbers fix", "verdict": "not checked", "evidence": "No access to the review; the stale-numbers behaviour itself is fixed in the running game (card updates live)." }
  ],
  "bugs": [
    { "title": "Points hint's accessible description omits all the numbers", "steps": "Arena run at 1280 wide, hover or focus the Points button, read the button's accessible description (aria-describedby=hint-card) in the accessibility tree", "expected": "Description includes the total, income and interest, e.g. 'After this battle: +300, Income +250, Interest +50'", "actual": "Description is 'Points After this battle Interest pays 10 for every 100 points you keep, up to 50.': the dl's aria-label='After this battle' (Hint.tsx:202) replaces the income, interest and total" },
    { "title": "Points hint button is a 32px tap target on phones", "steps": "Open an Arena run at 390x844 with touch, measure the Points button in the run bar", "expected": "At least 44px tall, like the other phone tap targets (for example .run-replay has min-height: 44px in the same bar)", "actual": "About 70x32px" }
  ],
  "verdict": "request changes"
}
```
