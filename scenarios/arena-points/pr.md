**feat: the Arena points stat explains income and interest**

Closes [#181](https://github.com/feuerdev/llm-autobattler/issues/181).

Hovering, focusing or tapping the Points stat in the Arena run bar opens a hint card with this battle's income and interest for the points you hold, and the interest rule with the run's own step and cap. Items are included in the numbers but not named.

## Verification

- `pnpm check`: ✅ lint, typecheck, 182 tests passed, 1 skipped
- Review: approved in round 2. Round 1 found the card kept the numbers it opened with (fixed). One nit about a title `div` inside the `dl` declined, it follows UnitCard's existing pattern.

In the game: `pnpm dev` with `LLM_ADAPTER=fixture`, agent-browser.
- 1280 wide, 500 points, hover: +250 income, +50 interest, up to 50
- After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75
- 390×844, tap: the card pins as a dialog with a close button
- Card pinned by keyboard, then Buy Recruiting Post: the open card went from +50 to +40 interest

Skipped: nothing

