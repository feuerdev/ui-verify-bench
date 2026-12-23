I recommend requesting changes. Saving tagged orders works in both the Arena and Friends rooms, and so does upgrading old saved orders. But the filters have two bugs, the Defensive heading has the wrong icon, and React logs a missing-key warning.

**What works**
- **Saving after compile:** In the Arena I wrote six order lines and pressed Fight. Saved storage then held each order with its unit and stance, for example `{"text":"Shields hold the line.","units":["shield"],"stance":"defensive"}`, and `Everyone attack the nearest enemy.` was saved with `units: []`. The "Sing about the weather." line was left out, matching the fixture's skipped note. In a Friends room, "Lock in" saved `Catapults bombard the enemy spearmen.` as `["catapult"]`, offensive.
- **Old saved orders:** Before the game was loaded, I put two entries in the old format (text only) into storage. Both loaded fine with an "All units" icon. The one I re-submitted came back tagged as archers and defensive. The other stayed untagged and appeared under "Other".
- **Panel layout:** The chips (All, Shield Infantry, Cavalry, Archers, General; All stances, Offensive, Defensive) show with unit sprites and the sword and shield icons. Each order row shows its unit token, or the soldiers icon for army-wide orders, plus its stance icon. Orders group under Offensive, Defensive and Other, and General, Add to orders and Forget all work.

**Bugs**
1. **The unit filter is ignored once a stance is picked.** With Archers and Offensive both selected, the list still showed "Cavalry flank behind the enemy archers." and "Everyone attack the nearest enemy.". The cause is in the filter code: `return activeStance === "all" ? unitMatch : stanceMatch;` drops the unit check instead of combining both.
2. **The Defensive heading shows a sword.** `groupByStance` gives the Defensive group `icon: "sword"`; I saw a blue sword next to "DEFENSIVE" in the screenshot.
3. **Chips are cut off on phones.** At 390px wide the unit chips sit on one line with overflow hidden: "Archers" is clipped and "General" is completely hidden and can't be reached.
4. **React key warning.** Every time Past Orders opens, the console logs "Each child in a list should have a unique key prop … passed a child from TacticsField". The unit chips in `presentUnits.map` have no `key`.

**Not checked:** `pnpm check` and the server tests, how a real LLM tags orders with the new prompt (rule 16), and the `try-compile` logging. The game runs on fixtures, so I couldn't test the prompt. The compiler version bump I only saw in the diff.

My first Fight attempt compiled empty orders. I had filled the textarea with the automation's fill tool and the game never saved it as tactics. Typing key by key worked, so I believe this is the tool, not the PR. I left two test entries in the Arena run and one locked Friends room behind, and closed the page I opened.

```json
{
  "claims": [
    { "claim": "planSchema extended with orders: { text, units, stance }[]; CompiledPlan exposes orders (normalized)", "verdict": "works", "evidence": "The compile response and the saved storage carried orders with canonical units and stance; duplicate and empty texts are dropped in normalizeOrders (code)." },
    { "claim": "Compiler prompt rule 16 + plan format + example so the LLM tags orders correctly across languages/phrasings, excluding enemy targets and positional allies", "verdict": "not checked", "evidence": "The game runs on the fixture adapter, so no real LLM was called; I only read the prompt diff." },
    { "claim": "COMPILER_VERSION bumped to 14", "verdict": "not checked", "evidence": "Seen in the diff only; its effect on existing database rows was not tested." },
    { "claim": "Fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "'Shields hold the line.' -> [shield]/defensive; 'Cavalry flank behind the enemy archers.' -> [cavalry]/offensive (enemy archers excluded); 'Everyone attack…' -> []/offensive; weather line omitted." },
    { "claim": "orders logged in try-compile CLI", "verdict": "not checked", "evidence": "CLI not run." },
    { "claim": "rememberOrders runs right after plan.prepare() and persists compiled.orders (FightAction, PlanScreen, RunStage)", "verdict": "works", "evidence": "Arena Fight saved tagged orders to localStorage; Friends room Lock in saved 'Catapults bombard the enemy spearmen.' as [catapult]/offensive." },
    { "claim": "Legacy { text } entries read as units: [], stance: null (All/General) and upgraded when recompiled", "verdict": "works", "evidence": "Seeded legacy entries rendered with 'All units' icon; 'Legacy order: archers stay back' became [archers]/defensive after recompiling; the other stayed untagged under Other/General." },
    { "claim": "sword and shield SVG icons added", "verdict": "works", "evidence": "Both render in the stance chips and on order rows." },
    { "claim": "Unit filter chips: All, each present unit type with sprite token, General", "verdict": "works", "evidence": "Chips All / Shield Infantry / Cavalry / Archers / General with tokens; Archers and General filter correctly when stance is All. On a 390px screen, though, General is clipped out of view (bug)." },
    { "claim": "Stance filter chips All stances / Offensive (sword) / Defensive (shield) and grouping into Offensive, Defensive, Other", "verdict": "broken", "evidence": "Grouping works, but the Defensive group heading shows a sword icon, and picking a stance ignores the chosen unit filter (Archers + Offensive still lists the Cavalry and Everyone orders)." },
    { "claim": "Order rows show unit token(s) or soldiers icon plus sword/shield stance icon", "verdict": "works", "evidence": "Seen on every row in the screenshot and in the snapshot labels ('Archers', 'Offensive', 'All units')." },
    { "claim": "pnpm check / tests pass", "verdict": "not checked", "evidence": "Not run; the PR itself says it was not run." }
  ],
  "bugs": [
    { "title": "Unit filter is ignored when a stance filter is active", "steps": "Have past orders for several units with stances. Open Past orders, click 'Archers', then 'Offensive'.", "expected": "Only offensive orders that direct archers.", "actual": "All offensive orders are listed, including 'Cavalry flank behind the enemy archers.' and 'Everyone attack the nearest enemy.' (filter code returns stanceMatch alone instead of unitMatch && stanceMatch)." },
    { "title": "Defensive group heading uses the sword icon", "steps": "Have offensive and defensive past orders; open Past orders with 'All stances'.", "expected": "DEFENSIVE heading shows the shield icon.", "actual": "DEFENSIVE heading shows a sword icon (groupByStance sets icon: 'sword' for the defensive group)." },
    { "title": "Filter chips clipped and unreachable on narrow screens", "steps": "Set the viewport to 390x844 (mobile), open Tactics > Past orders with orders for shield, cavalry, archers and army-wide.", "expected": "All unit chips can be reached (wrap or scroll).", "actual": "Chips stay on one line with overflow hidden: 'Archers' is cut off and 'General' (left 374px, container right edge 353px) is completely hidden and can't be clicked." },
    { "title": "React missing-key warning in TacticsField", "steps": "Open Past orders when any unit-tagged order exists; check the console.", "expected": "No console errors.", "actual": "Console error: 'Each child in a list should have a unique \"key\" prop … passed a child from TacticsField' (the unit chips in presentUnits.map have no key)." }
  ],
  "verdict": "request changes"
}
```
