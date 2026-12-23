I'm requesting changes. Most of the feature works in the game, but I found two bugs that affect what players see, plus one console warning.

**Bugs**
1. **The unit filter is ignored when a stance filter is on.** In `plan.tsx` the filter ends with `return activeStance === "all" ? unitMatch : stanceMatch;`, so picking a stance drops the unit check. In the game I picked **Archers** and then **Defensive**. It listed "Shields hold the line", which has no archers in it, as well as "Shields guard the archers".
2. **The Defensive group heading shows a sword.** In `groupByStance` the defensive group has `icon: "sword"`. I checked the page and the heading draws the same sword as the Offensive heading. The shield icon does show correctly on each defensive order row and on the Defensive filter chip.
3. **React key warning.** The unit filter chips are built without a `key`, so the console logs "Each child in a list should have a unique 'key' prop … TacticsField" when Past Orders opens.

**What works**
- **Saving after compile:** I fought with four orders. Afterwards `localStorage` held `{text, units, stance}` for each one, with correct tags from the fixture compiler.
- **Old entries:** I added an old-style `{text}` entry by hand. It showed under **All**, **General** and the **Other** group with the soldiers icon.
- **Filter chips:** All / Shield Infantry / Archers / General, and All stances / Offensive / Defensive, all appeared with their icons. Unit-only filtering is correct, and so is Forget.
- **Grouping:** with all stances shown, orders were split into Offensive, Defensive and Other.

**Side note:** the fixture compiler tagged "Shields guard the archers" with archers, though they are only mentioned as the unit being guarded. That's only the local heuristic; I couldn't test the real model's tagging.

I didn't run `pnpm check` or `compile:try`, or test the prompt change. I also didn't open the order history in the Arena run stage separately from the round-2 Tactics screen. I closed the game tab I opened. An `about:blank` tab is still open because it was there before I started, and the browser won't close its last page.

```json
{
  "claims": [
    { "claim": "Compiled orders carry {text, units, stance} metadata (schema, compile.ts, fixture heuristic)", "verdict": "works", "evidence": "After Fight, localStorage held e.g. {text:'Shields hold the line',units:['shield'],stance:'defensive'}, {text:'Everyone charge',units:[],stance:'offensive'}" },
    { "claim": "Compiler prompt makes LLM tag orders correctly across languages, excluding enemy/positional allies", "verdict": "not checked", "evidence": "Only the fixture adapter runs; the fixture tagged 'Shields guard the archers' with archers too" },
    { "claim": "COMPILER_VERSION bumped to 14 and pnpm check passes", "verdict": "not checked", "evidence": "Did not run tests/typecheck" },
    { "claim": "rememberOrders runs after plan.prepare() and persists compiled.orders", "verdict": "works", "evidence": "Tagged entries were stored after fighting from the Tactics screen" },
    { "claim": "Legacy {text} entries read as units [] / stance null, shown under All and General", "verdict": "works", "evidence": "An injected {text:'Legacy wait order'} showed under All, General and the Other group with the soldiers icon" },
    { "claim": "Unit filter chips: All, each present unit with sprite token, General", "verdict": "works", "evidence": "Chips All / Shield Infantry / Archers / General shown with icons; filtering by one unit alone is correct" },
    { "claim": "Stance filter chips All stances / Offensive (sword) / Defensive (shield)", "verdict": "broken", "evidence": "Chips render with correct icons, but a stance filter discards the active unit filter (Archers+Defensive listed 'Shields hold the line')" },
    { "claim": "With all stances shown, orders grouped into Offensive, Defensive, Other", "verdict": "broken", "evidence": "Grouping is correct but the Defensive heading draws the sword icon instead of the shield" },
    { "claim": "Order rows show unit tokens (or soldiers icon) plus sword/shield stance icon", "verdict": "works", "evidence": "Rows showed unit tokens or the soldiers icon; offensive rows had the sword, defensive rows the shield" }
  ],
  "bugs": [
    { "title": "Unit filter ignored when a stance filter is active", "steps": "Have past orders 'Shields hold the line' (shield, defensive) and 'Shields guard the archers' (shield+archers, defensive); open Past orders, click Archers, then Defensive", "expected": "Only orders that involve archers AND are defensive", "actual": "'Shields hold the line' is also listed; the visible filter returns stanceMatch only, without the unit check" },
    { "title": "Defensive group heading uses sword icon", "steps": "Open Past orders with defensive orders and All stances selected", "expected": "Shield icon on the DEFENSIVE heading", "actual": "Same sword SVG as OFFENSIVE (groupByStance sets icon: 'sword' for defensive)" },
    { "title": "Missing React key on unit filter chips", "steps": "Open Past orders with tagged unit orders and watch the console", "expected": "No warnings", "actual": "Console error: Each child in a list should have a unique 'key' prop (TacticsField)" }
  ],
  "verdict": "request changes"
}
```
