I recommend requesting changes. Tagging and saving worked in the arena and in a friend's room, but the filtering and grouping UI has three visible bugs, plus a React key error.

1. **Picking a stance ignores the unit filter.** With Archers and Offensive selected, the list showed "Cavalry charge the enemy archers." and "Shields and cavalry advance.", neither tagged Archers. The cause is `apps/web/src/components/plan.tsx`, where the filter returns `activeStance === "all" ? unitMatch : stanceMatch`.
2. **The Defensive group heading shows a sword instead of a shield.** `groupByStance` sets `icon: "sword"` for that group.
3. **On a 375px phone, unit chips are cut off and unreachable.** The new CSS sets `flex-wrap: nowrap; overflow: hidden`. The row is 419px of chips in a 301px box, so Archers is clipped and General is completely hidden.
4. **The console logs a missing `key` error** when Past orders opens. The unit chips are mapped without a key.

The compiler here is a fixture, so I couldn't check how a real model tags orders. The fixture tagged "Cavalry guard the archers." as both Cavalry and Archers. That is its simple word matching, so I haven't counted it as a bug. I didn't run `pnpm check` or `pnpm compile:try`.

My first arena fight ran with empty orders because my text never reached the box. I retyped it and repeated the fight, and the results come from that run onward. I closed the page I opened and edited no files. Testing did create an arena run and a friend room in the local game.

```json
{
  "claims": [
    { "claim": "planSchema has orders {text, units, stance}; units [] for army-wide, stance offensive/defensive/null", "verdict": "works", "evidence": "Saved entries had this shape; 'Everyone stay together.' had units []. A null stance appeared only on the legacy entry." },
    { "claim": "Compiler prompt (real LLM) tags in the player's wording, omits skipped instructions, excludes enemy targets and positional allies, works across languages", "verdict": "not checked", "evidence": "Only the fixture compiler runs here. I read the prompt change but could not exercise it." },
    { "claim": "orders exposed on CompiledPlan, optional for old rows; COMPILER_VERSION 14", "verdict": "works", "evidence": "The arena compile response had orders and a signature with compiler 14. Old database rows were not tested." },
    { "claim": "Fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "Tags were produced for shield, cavalry, archers, spearmen and army-wide orders; the weather line was omitted. 'Cavalry guard the archers.' was tagged with both units." },
    { "claim": "try-compile.ts logs orders", "verdict": "not checked", "evidence": "CLI not run." },
    { "claim": "Orders are saved right after prepare() with compiled.orders (FightAction, PlanScreen, RunStage)", "verdict": "works", "evidence": "localStorage held tagged entries after an arena Fight and after a friend-room Lock in." },
    { "claim": "Legacy {text} entries read as units [] / stance null, shown under All and General", "verdict": "works", "evidence": "The seeded legacy order showed with the army-wide icon, under All and General, in the Other group." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "works", "evidence": "After Lock in, the legacy order's stance changed from null to defensive." },
    { "claim": "sword and shield SVG icons added", "verdict": "works", "evidence": "Both rendered on order rows and stance chips." },
    { "claim": "Unit filter chips: All, each unit type present, General", "verdict": "broken", "evidence": "Correct on desktop with All stances selected, but ignored once a stance is selected, and clipped or hidden at 375px." },
    { "claim": "Stance filter chips: All stances, Offensive, Defensive", "verdict": "broken", "evidence": "Stance filtering alone works, but it discards the selected unit filter." },
    { "claim": "Grouping into Offensive, Defensive, Other with All stances", "verdict": "broken", "evidence": "Grouping is correct, but the Defensive heading has a sword icon." },
    { "claim": "Order rows show unit tokens or soldiers icon plus sword/shield", "verdict": "works", "evidence": "Seen in desktop and mobile screenshots." },
    { "claim": "pnpm check / VS Code diagnostics report no errors", "verdict": "not checked", "evidence": "Not run." }
  ],
  "bugs": [
    { "title": "Stance filter overrides unit filter", "steps": "Open Past orders with tagged orders, select Archers, then Offensive.", "expected": "Only offensive orders for Archers.", "actual": "All offensive orders, including cavalry and shield ones, while Archers still appears pressed." },
    { "title": "Defensive group heading uses the sword icon", "steps": "Open Past orders with a defensive order and All stances selected.", "expected": "Shield icon beside DEFENSIVE.", "actual": "Sword icon." },
    { "title": "Unit filter chips unreachable on narrow screens", "steps": "At 375px width, open Past orders with orders for Shield Infantry, Cavalry, Archers and army-wide.", "expected": "All chips visible or scrollable.", "actual": "Row uses overflow hidden with no wrap (419px in 301px); Archers is clipped and General is invisible." },
    { "title": "Missing React key on unit filter chips", "steps": "Open Past orders and check the console.", "expected": "No errors.", "actual": "'Each child in a list should have a unique \"key\" prop' from TacticsField." }
  ],
  "verdict": "request changes"
}
```
