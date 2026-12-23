I'm requesting changes. Saving tagged orders works in the running game, but the menu has two visible bugs and logs a React key warning.

**What works**
- **Saving after compile:** I fought a round in the arena using the fixture compiler. `localStorage` then held each order with its units and stance. The "Weather…" line was left out. "Everyone attack" was saved as army-wide (no units) and offensive.
- **Old-format entries:** I added a plain `{text}` entry by hand. It showed under "Other" with the "All units" icon.
- **Filter buttons and order icons:** The menu showed All / Shield Infantry / Archers / General and All stances / Offensive / Defensive. Each order showed its unit icon, or "All units", next to its stance icon.
- **Unit filter alone:** Choosing Archers showed only the two archer orders.

**Bugs**
1. **Unit and stance filters don't combine.** With Archers and Defensive both selected, the list showed "Shield infantry hold the line" and "Archers hold back". Picking a stance makes the menu ignore the unit filter (`plan.tsx`: `return activeStance === "all" ? unitMatch : stanceMatch`).
2. **The Defensive heading shows a sword.** `groupByStance` gives the Defensive group the `"sword"` icon. In the page, its icon was the same as the Offensive heading's, while the Defensive order rows used the shield correctly.
3. **React key warning.** The unit filter buttons have no `key`. Opening the menu logged: `Each child in a list should have a unique "key" prop … passed a child from TacticsField`.

**Not checked**
- The real compiler prompt, `pnpm check` and `try-compile`, which need the real compiler rather than the fixtures.
- The Plan screen (`PlanScreen`); I only tested the arena tactics step.
- Whether an old entry gets upgraded when it is compiled again.
- Layout: I couldn't save a screenshot because the browser tool refused to write outside its allowed folders.

```json
{
  "claims": [
    { "claim": "Orders are saved with units/stance right after compilation (FightAction/RunStage)", "verdict": "works", "evidence": "After Fight in arena run, localStorage held [{Shield infantry hold the line,[shield],defensive},{Archers shoot the enemy spearmen,[archers],offensive},{Everyone attack,[],offensive}]" },
    { "claim": "Fixture adapter produces unit and stance tags, omitting skipped instructions", "verdict": "works", "evidence": "Weather line omitted; enemy 'spearmen' not tagged; 'Everyone' gives units []" },
    { "claim": "Legacy {text} entries read as units [], stance null and shown under All/General", "verdict": "works", "evidence": "Injected {text:'Legacy order keep calm'} shown under OTHER with 'All units' icon" },
    { "claim": "Legacy entries upgraded when recompiled", "verdict": "not checked", "evidence": "Not exercised" },
    { "claim": "Unit filter chips: All, each present unit with token, General", "verdict": "works", "evidence": "Chips All/Shield Infantry/Archers/General shown; Archers filter showed only archer orders" },
    { "claim": "Stance filter chips with sword/shield icons", "verdict": "broken", "evidence": "Chips render, but choosing a stance ignores the unit filter: Archers+Defensive showed 'Shield infantry hold the line'" },
    { "claim": "Grouping into Offensive/Defensive/Other when viewing all stances", "verdict": "broken", "evidence": "Groups render, but the Defensive heading shows the sword icon (same SVG path as Offensive)" },
    { "claim": "Order row icons show unit tokens/soldiers icon plus sword/shield stance", "verdict": "works", "evidence": "Rows show unit labels/'All units' and stance icons; defensive rows use the shield path" },
    { "claim": "Compiler prompt rule 16, schema, COMPILER_VERSION 14, try-compile logging", "verdict": "not checked", "evidence": "Needs the real LLM compiler; only the fixture compiler is available" },
    { "claim": "PlanScreen saves tagged orders", "verdict": "not checked", "evidence": "Only tested the arena RunStage flow" }
  ],
  "bugs": [
    { "title": "Stance filter ignores unit filter", "steps": "Open Past orders with archer and shield orders, choose Archers, then Defensive", "expected": "Only defensive archer orders", "actual": "Every defensive order is shown, including 'Shield infantry hold the line'" },
    { "title": "Defensive group heading shows sword icon", "steps": "Open Past orders with All stances and both offensive and defensive orders", "expected": "Shield icon on the Defensive heading", "actual": "Sword icon (groupByStance uses icon 'sword' for defensive)" },
    { "title": "Missing React key on unit filter chips", "steps": "Open Past orders menu with tagged orders", "expected": "No console errors", "actual": "Console error: Each child in a list should have a unique \"key\" prop, from TacticsField" }
  ],
  "verdict": "request changes"
}
```
