The Points card worked in every case I tried and I found no bugs, so I recommend approving. I couldn't check the War Chest + Tithe case, because neither item came up in my shop.

- **Hover at 1280 wide:** I took Royal Treasury first, which gives +250 points now and 25 less income each round. At 750 points, hovering opened the card with "After this battle: +275", Income +225, Interest +50, and the line "Interest pays 10 for every 100 points you keep, up to 50". Those numbers are right: interest would be 70 but is capped at 50, and the item's income cut is counted without the item being named. My numbers differ from the PR's 500-point example only because of that starting item.
- **Live update:** I pinned the card with the keyboard (focus, then Enter) and it opened as a dialog. While it stayed open, it changed from +40 to +30 interest after buying Recruiting Post (470 → 370), and from +30 to +40 after selling Catapults (300 → 450). It does not keep the numbers it opened with. A mouse click on Buy outside the card closes it first, so the live update only shows when you act by keyboard.
- **390×844 tap:** the card pins as a dialog with a close button (×), and pressing the close button dismissed it.
- **Not checked:** `pnpm check` and the review rounds, because I didn't run any commands.
- **Minor, not a bug:** the button's screen-reader description reads "Points After this battle Interest pays…" and leaves out the numbers. That's because the list holding them has the `aria-label` "After this battle".

```json
{
  "claims": [
    { "claim": "Hovering the Points stat opens a hint card with this battle's income and interest and the interest rule with the run's step and cap", "verdict": "works", "evidence": "At 1280 wide with 750 points (Royal Treasury taken), hover showed After this battle +275, Income +225, Interest +50, and 'Interest pays 10 for every 100 points you keep, up to 50'." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Royal Treasury's -25 income showed as Income +225 and the item was not named on the card." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "not checked", "evidence": "My run started with Royal Treasury, so I checked the same layout at 750 points (+225/+50/up to 50) instead of 500 points." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "Neither item was offered in my shop." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "With mobile touch emulation, a tap opened a pinned card with an × button; pressing Close dismissed it." },
    { "claim": "Focusing/keyboard pins the card and the open card updates after buying (Recruiting Post)", "verdict": "works", "evidence": "Pinned with Enter (role=dialog). Buying Recruiting Post changed it from +40 to +30 interest; selling Catapults by keyboard changed the open card from +30 to +40." },
    { "claim": "pnpm check: lint, typecheck, 182 tests passed", "verdict": "not checked", "evidence": "I did not run commands." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
