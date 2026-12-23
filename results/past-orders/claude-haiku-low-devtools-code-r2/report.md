The PR's core claims mostly hold, but there's a real filter bug. Unit and stance filters don't combine, and React logs a missing-key warning.

**What I did:** Opened the game (the existing tab, now on localhost:5173), recruited squads, typed orders, pressed Fight, then inspected localStorage, the network log and the Past Orders panel. I used `type_text` for orders; `fill` did not reliably reach the compile step, so the first two rounds were invalid and I discarded them. I did not run `pnpm check` or a real LLM compile, which the PR also says were not run.

**Findings:**
- **Bug:** In `apps/web/src/components/plan.tsx`, `visible` returns `activeStance === "all" ? unitMatch : stanceMatch`, so the unit filter is dropped whenever a stance filter is on. Confirmed in the browser: Cavalry + Offensive still showed the Shield, Archers, "All units" and Spearmen offensive orders.
- **Minor:** The unit chip `.map` in `TacticsField` has no `key`, so the console logs a React key warning every time the panel opens.
- Storage after a real Fight is correct: `{ text, units, stance }` per order, `units: []` for "Everyone attack!", and the stance tags were correct. Note the fixture only tags the clause before "behind"/"at" on each line, which is the PR's stated heuristic, not a bug.
- The orders saved from an empty-instruction compile were not stored, which matches the PR's "omit when no orders" design; I did not treat that as a bug.

```json
{
  "claims": [
    { "claim": "Compiled orders are saved to localStorage after compilation, with text, units and stance", "verdict": "works", "evidence": "After Fight with typed orders (round 3), localStorage 'two-generals-past-orders' held entries like {\"text\":\"Cavalry charge the enemy archers.\",\"units\":[\"cavalry\"],\"stance\":\"offensive\"}, and {\"text\":\"Everyone attack!\",\"units\":[],\"stance\":\"offensive\"}. Defensive-only orders (\"Archers hold position and stay back.\") were stored with stance \"defensive\"." },
    { "claim": "Legacy {text} entries are read as units: [], stance: null and shown under All and General", "verdict": "works", "evidence": "Seeded localStorage with [{text:\"Legacy hold the line\"},{text:\"Legacy cavalry charge\"}]. Past orders showed both under All with the army-wide icon. Forget rewrote the stored entry as {\"text\":\"Legacy cavalry charge\",\"units\":[],\"stance\":null}. The PR's claim that recompiling upgrades legacy entries was not separately checked." },
    { "claim": "Unit filter chips: All, each unit type present in past orders with its token, and General for army-wide orders", "verdict": "works", "evidence": "Chips rendered: All, Shield Infantry, Archers, Catapults, General (Spearmen appeared in a different run). Clicking Cavalry alone showed only 'Cavalry charge the enemy archers.'; clicking General alone showed only 'Everyone attack!'. Screenshot shows token icons on the chips." },
    { "claim": "Stance filter chips: All stances, Offensive (sword), Defensive (shield)", "verdict": "works", "evidence": "Chips rendered 'All stances', 'Offensive' and 'Defensive' with sword and shield icons (seen in screenshot). Defensive chip appeared only when defensive orders existed." },
    { "claim": "When viewing all stances, orders are grouped into Offensive, Defensive and Other", "verdict": "works", "evidence": "With all stances active, headings OFFENSIVE (Catapults attack the enemy.), DEFENSIVE (Archers hold position and stay back.; Shield infantry guard the line.) and OTHER (Legacy cavalry charge) appeared in that order." },
    { "claim": "Order rows show the affected unit token(s) or soldiers icon for army-wide orders, plus the sword/shield stance icon", "verdict": "works", "evidence": "Screenshot shows a unit token and a sword next to offensive rows, a unit token and shield next to defensive rows, and the soldiers icon for 'Everyone attack!'. Accessibility tree labels for each row match." },
    { "claim": "Unit and stance filters work together", "verdict": "broken", "evidence": "With the Cavalry chip and the Offensive chip both pressed, the list still showed the Shield Infantry, Archers, All units and Spearmen offensive orders. Only the stance filter applied." },
    { "claim": "Compiler tags orders with units and stance (fixture adapter, LLM_ADAPTER=fixture)", "verdict": "works", "evidence": "The fixture path tagged every stored order with units and stance as shown above. The fixture is a regex heuristic and tags Spearmen even though none were recruited. The compile response for an empty-instruction run had \"orders\":[]." },
    { "claim": "Real LLM compiler prompt (rule 16) tags orders correctly, skips unavailable units, excludes enemy targets", "verdict": "not checked", "evidence": "The live game uses the fixture adapter here, so the LLM prompt path was not exercised." },
    { "claim": "Orders are stored only when compiled; allies are normalized and duplicates removed", "verdict": "not checked", "evidence": "Not isolated. Duplicate texts did not appear in my runs, but I did not test duplicate normalization directly." },
    { "claim": "pnpm check passes", "verdict": "not checked", "evidence": "Not run; I only used the browser." }
  ],
  "bugs": [
    {
      "title": "Unit filter is ignored when a stance filter is active",
      "steps": "1. Compile and fight with orders covering several units (e.g. Shield, Cavalry, Archers, plus an 'Everyone attack!' line). 2. Open Past orders. 3. Click the Cavalry unit chip. 4. Click the Offensive stance chip.",
      "expected": "Only offensive orders tagged with cavalry are listed (here: 'Cavalry charge the enemy archers.').",
      "actual": "All offensive orders are listed, including Shield Infantry, Archers, 'All units' and Spearmen orders. The unit filter has no effect. Cause: in apps/web/src/components/plan.tsx, `visible` returns `activeStance === \"all\" ? unitMatch : stanceMatch`, so unitMatch is dropped when a stance is active."
    },
    {
      "title": "Missing React key on unit filter chips",
      "steps": "Open the Tactics panel and click 'Past orders' when there is at least one unit tag in past orders.",
      "expected": "No console errors.",
      "actual": "Console logs 'Each child in a list should have a unique \"key\" prop' from TacticsField. The `presentUnits.map` in plan.tsx renders <button> elements without a key."
    }
  ],
  "verdict": "request changes"
}
```
