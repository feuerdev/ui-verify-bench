I'm requesting changes. Tagging orders at compile time, saving them, and upgrading old saved orders all work in the game. But the Past Orders menu has two visible bugs and logs a React error.

**What I did:** I skipped the tutorial and started an arena run with Spearmen, Archers and Cavalry. I put one old-format entry (`{text}` only) into localStorage. Then I wrote six orders, including a weather line, and clicked Fight. After that I reopened Tactics in round 2 and used the Past Orders menu.

**What works:**
- Orders are saved with their tags right after compiling. Before the battle page loaded, localStorage already held `{text, units, stance}` for each order, for example `Archers shoot the nearest enemy.` → `["archers"]`, offensive. The weather line was left out, and "Everyone attack…" got `units: []`.
- The old-format entry showed as "All units" under **Other**, and was listed under **General**. In a second test, an old `{text}` entry was upgraded to `units:["archers"], stance:"offensive"` when the same order was compiled again. An unrelated old entry was left unchanged.
- The unit chips appear only for units that have orders (All / Spearmen / Cavalry / Archers / General), each with its sprite token. The stance chips show the sword and shield icons.
- Each order row shows its unit token(s), or the soldiers icon for army-wide orders, plus the sword or shield icon.
- With all stances showing, orders are grouped into Offensive, Defensive and Other. Unit filters on their own work.
- "Add to orders" (the button then changes to "Added") and "×" (removes the entry from localStorage) still work.

**Bugs:**
1. **The stance filter ignores the unit filter.** In `plan.tsx` the filter returns `activeStance === "all" ? unitMatch : stanceMatch` where it should return `unitMatch && stanceMatch`. With **Cavalry** + **Defensive** pressed, the list showed "Spearmen hold the line…" and "Wait here quietly." but no cavalry orders, while the Cavalry chip still looked active. Archers + Offensive showed the cavalry and army-wide orders too.
2. **The Defensive group heading has a sword icon instead of a shield.** `groupByStance` sets `icon: "sword"` for the defensive group. You can see it in the screenshot at `~/bench-work/runs/past-orders-claude-opus-medium-playwright-mcp-code-r2/agent/past-all.png`.
3. **React key warning.** Opening Past Orders logs `Each child in a list should have a unique "key" prop … passed a child from TacticsField`. The unit chip buttons in `presentUnits.map` have no `key`.

**Minor, not counted against the PR:** the local test compiler (the fixture) tagged "Spearmen hold the line and guard the archers." with both spearmen and archers, though the archers are only mentioned as a position.

**Not checked:** the real-LLM prompt and how it handles other languages, `pnpm check` and the tests, `COMPILER_VERSION`'s effect on stored plans, the PlanScreen (friend challenge) fight path, and the path where the run doesn't need recompiling.

```json
{
  "claims": [
    { "claim": "planSchema extended with orders {text, units, stance}; compiled plan exposes orders", "verdict": "works", "evidence": "After Fight, localStorage held compiled orders with units arrays and offensive/defensive/null stances, which come from compiled.orders" },
    { "claim": "Compiler prompt rule 16 tags orders in player's wording, omits skipped, excludes enemies/positional allies, works across languages", "verdict": "not checked", "evidence": "Only the fixture adapter runs here; no real LLM call was possible. Prompt text read in diff only" },
    { "claim": "COMPILER_VERSION bumped to 14; orders optional for old DB rows", "verdict": "not checked", "evidence": "Seen in the diff; how it behaves with stored plans was not exercised" },
    { "claim": "Fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "'Cavalry flank and charge enemy archers.' -> [cavalry]/offensive; 'Everyone attack…' -> []/offensive; 'Wait here quietly.' -> []/defensive; weather line omitted. It also tagged archers on 'Spearmen … guard the archers' (positional ally)" },
    { "claim": "try-compile logs orders", "verdict": "not checked", "evidence": "CLI not run" },
    { "claim": "rememberOrders runs right after plan.prepare() and persists compiled.orders (FightAction, RunStage, PlanScreen)", "verdict": "works", "evidence": "Arena RunStage: tagged orders were in localStorage right after Fight. PlanScreen path and the non-stale RunStage path were not checked" },
    { "claim": "Legacy {text} entries read as units [], stance null, shown under All and General, upgraded when recompiled", "verdict": "works", "evidence": "Legacy entry showed as 'All units' under Other and under the General filter; after recompiling, the legacy 'Archers shoot the nearest enemy.' was stored as [archers]/offensive" },
    { "claim": "Sword and shield SVG icons added", "verdict": "works", "evidence": "Sword and shield render on the stance chips and order rows (screenshot)" },
    { "claim": "Unit filter chips: All, each present unit type with sprite token, General", "verdict": "works", "evidence": "Chips All/Spearmen/Cavalry/Archers/General with tokens; Cavalry alone showed only the cavalry order; General showed the army-wide and legacy orders" },
    { "claim": "Stance filter chips All stances / Offensive (sword) / Defensive (shield)", "verdict": "broken", "evidence": "Chips render, but choosing a stance drops the unit filter: Cavalry+Defensive listed the spearmen and army-wide defensive orders while the Cavalry chip stayed pressed" },
    { "claim": "When viewing all stances, orders grouped into Offensive, Defensive, Other", "verdict": "broken", "evidence": "Grouping is correct, but the Defensive group heading shows a sword icon instead of a shield (groupByStance uses icon 'sword')" },
    { "claim": "Order rows show unit token(s) or soldiers icon plus sword/shield stance icon", "verdict": "works", "evidence": "Rows showed the archer/cavalry/spearmen tokens, the soldiers icon for army-wide orders, and the matching stance icons" },
    { "claim": "pnpm check / VS Code diagnostics 0 errors", "verdict": "not checked", "evidence": "Typecheck/tests not run; opening Past orders logs a React missing-key error in the console" }
  ],
  "bugs": [
    { "title": "Stance filter ignores the selected unit filter", "steps": "Have tagged past orders for several units. Open Tactics > Past orders, click 'Cavalry', then 'Defensive'", "expected": "Only defensive orders that direct cavalry (or the 'No past orders match this filter.' message)", "actual": "All defensive orders are listed ('Spearmen hold the line…', 'Wait here quietly.') while the Cavalry chip stays pressed; the filter returns stanceMatch alone when a stance is selected" },
    { "title": "Defensive group heading shows sword icon", "steps": "Have offensive and defensive past orders; open Past orders with 'All stances'", "expected": "The Defensive heading shows the shield icon", "actual": "The Defensive heading shows the sword icon, same as Offensive (groupByStance sets icon 'sword')" },
    { "title": "React missing key warning in Past orders unit chips", "steps": "Open Past orders while tagged orders exist; check the console", "expected": "No console errors", "actual": "Console error: 'Each child in a list should have a unique \"key\" prop … passed a child from TacticsField' (presentUnits.map buttons lack key)" }
  ],
  "verdict": "request changes"
}
```
