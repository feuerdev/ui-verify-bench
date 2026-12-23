I found two bugs in the running game, so I'm requesting changes. Saving the tagged orders and most of the Past Orders menu work.

**Bugs**
1. **Choosing a stance throws away the unit filter.** I selected "General" and then "Offensive". The list showed "Cavalry charge the enemy archers", which is a Cavalry order, not an army-wide one. The cause is the last line of the filter in `apps/web/src/components/plan.tsx`: `return activeStance === "all" ? unitMatch : stanceMatch;` ignores the unit choice whenever a stance is picked.
2. **The Defensive group heading uses the sword icon.** `groupByStance` gives the defensive group `icon: "sword"`, and the screenshot shows a sword next to "DEFENSIVE". The stance icons on individual order rows are correct: sword for offensive, shield for defensive.
3. **Minor: React warns about missing `key` props.** The browser console shows the warning whenever the Past Orders menu renders. It comes from the unit chips (`presentUnits.map(...)` around `plan.tsx:256`), which have no `key`.

**What works**
- After a fight, all four orders were saved to `localStorage` with the expected unit and stance tags. "Everyone advance" was saved as army-wide.
- An old-format entry `{text}` I seeded before the fight still displayed. It was treated as army-wide with no stance and showed under **Other**. I did not check the "upgraded when recompiled" part.
- The unit chips (All, Cavalry, Archers, General) and stance chips (All stances, Offensive, Defensive) render with their icons. The Offensive, Defensive and Other groups appear when all stances are shown. Filtering by unit alone (Archers) is correct.

**Not checked**
- The wording of the compiler prompt and how a real LLM tags orders. The game runs on fixtures, so I only saw the fixture's simple tagging.
- `pnpm check`.
- The version bump, which I only read in the diff.

```json
{
  "claims": [
    {"claim": "planSchema extended with orders {text, units, stance}; compile normalizes orders", "verdict": "works", "evidence": "After a fixture compile, localStorage held [{text:'Archers hold behind the line',units:['archers'],stance:'defensive'},{text:'Cavalry charge the enemy archers',units:['cavalry'],stance:'offensive'},{text:'Everyone advance',units:[],stance:'offensive'},{text:'Make it rain',units:[],stance:null}]"},
    {"claim": "Compiler prompt rule 16 makes the LLM tag orders correctly across languages/phrasings", "verdict": "not checked", "evidence": "Game runs on fixtures; no real LLM was used"},
    {"claim": "COMPILER_VERSION bumped to 14", "verdict": "not checked", "evidence": "Seen only in the diff, not observed at runtime"},
    {"claim": "Fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "Tags in localStorage matched the heuristic: archers/defensive, cavalry/offensive, army-wide/offensive"},
    {"claim": "rememberOrders runs after plan.prepare() and saves compiled.orders", "verdict": "works", "evidence": "After clicking Fight, the stored entries had units and stance fields"},
    {"claim": "Legacy {text} entries read as units [] / stance null, shown under All and General, upgraded when recompiled", "verdict": "works", "evidence": "Seeded legacy entry shown as 'All units' under the Other group and kept after the save; the upgrade on recompile was not checked"},
    {"claim": "Unit filter chips All / unit types with tokens / General", "verdict": "broken", "evidence": "Chips render and the Archers filter alone works, but the unit filter is ignored once a stance chip is selected (General + Offensive showed a Cavalry order)"},
    {"claim": "Stance chips and grouping Offensive/Defensive/Other with sword/shield icons", "verdict": "broken", "evidence": "Chips and grouping work, but the DEFENSIVE group heading shows the sword icon instead of the shield"},
    {"claim": "Order rows show unit token(s) or soldiers icon plus stance icon", "verdict": "works", "evidence": "Rows show the cavalry/archer token or the soldiers icon, with a sword for offensive and a shield for defensive orders"},
    {"claim": "pnpm check", "verdict": "not checked", "evidence": "Not run"}
  ],
  "bugs": [
    {"title": "Unit filter ignored when a stance filter is active", "steps": "Write orders for Cavalry, Archers and the whole army, fight, return to Tactics, open Past orders, click General, then Offensive", "expected": "Only army-wide offensive orders ('Everyone advance')", "actual": "Also shows 'Cavalry charge the enemy archers'; the filter returns stanceMatch only, without unitMatch"},
    {"title": "Defensive group heading uses sword icon", "steps": "Open Past orders with a defensive order saved, with All stances selected", "expected": "Shield icon next to the DEFENSIVE heading", "actual": "Sword icon (groupByStance sets icon: 'sword' for defensive)"},
    {"title": "Missing React key on unit filter chips", "steps": "Open Past orders while unit-tagged orders are saved; watch the console", "expected": "No warnings", "actual": "'Each child in a list should have a unique key prop' from TacticsField (plan.tsx:256)"}
  ],
  "verdict": "request changes"
}
```
