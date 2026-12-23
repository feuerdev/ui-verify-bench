I'm requesting changes. Saving tagged orders works in every path I tried, but I confirmed four bugs in the Past Orders menu.

**What works**
- **Saving after compile:** in the arena, Fight saved tagged orders to `localStorage`. The room's "Lock in" did too. So did a second Fight with unchanged orders, which reuses the existing compile.
- **Old-format entries:** plain `{ text }` entries show as army-wide (soldiers icon). After a recompile they are replaced by tagged versions.
- **Filters and grouping:** the unit chips (with unit icons), the General chip, the stance chips and the Offensive / Defensive / Other groups all render. Add to orders and Forget still work, and a unit chip disappears once its last order is forgotten.

**Bugs**
1. **Unit and stance filters don't combine.** With Cavalry and Defensive both selected, the list shows "Archers hold back and kite." and "Spearmen guard the archers.", not cavalry orders. Once a stance is chosen, the unit filter is ignored (`plan.tsx`, the `visible` filter).
2. **The Defensive group heading shows a sword icon.** The order rows correctly use the shield; only the heading is wrong (`groupByStance` sets the icon to `"sword"`).
3. **On phones, some unit chips can't be reached.** At 390px wide the unit-chip row is 487px wide but only 316px is visible. Catapults and General are cut off and the row can't be scrolled, because the narrow-screen CSS turns off wrapping and hides overflow.
4. **React warns about a missing `key`.** Opening Past orders logs "Each child in a list should have a unique key prop … passed a child from TacticsField". The unit chips are rendered in a list without keys.

**Smaller observations (not counted as bugs)**
- **Test compiler tagging:** "Cavalry charges their archers." got no stance, because the pattern matches "charge" but not "charges". "Spearmen guard the archers." also tagged archers, although archers are only mentioned there for position. This only affects the test compiler, not the real one.
- **Old entries only:** if every saved order is in the old format, no filter chips appear at all, so "General" is only offered once tagged orders exist.
- **First Fight saved nothing:** my first arena Fight compiled with empty orders. The text I'd entered with the browser tool's fill action was never sent to the server. Typing it key by key worked, so I believe this was the tool, not the PR.

**Not checked:** the real AI compiler and its prompt (only the test compiler runs here), `pnpm check`, `pnpm compile:try`, other languages and phrasings, and the version bump forcing a recompile of old saved plans.

**Housekeeping:**
- I left a room locked in.
- I removed the one temporary file I'd saved.
- I accidentally closed the browser's original blank tab. One blank tab is still open, because the browser won't let the last tab close.

```json
{
  "claims": [
    { "claim": "planSchema extended with orders: { text, units, stance }[]; compiled plan exposes normalized orders", "verdict": "works", "evidence": "Fixture compiles saved entries shaped {text, units, stance} with units in canonical UNIT_TYPES order (e.g. [\"spearmen\",\"archers\"]) and stance offensive/defensive/null." },
    { "claim": "Compiler prompt rule 16 makes the LLM tag orders in the player's wording, omit skipped instructions, exclude enemy/positional allies, across languages", "verdict": "not checked", "evidence": "Only the fixture adapter runs here; the real LLM prompt behaviour was not exercised." },
    { "claim": "COMPILER_VERSION bumped to 14 so stale compiles are redone", "verdict": "not checked", "evidence": "Seen in the diff; no pre-existing v13 DB rows to observe recompilation." },
    { "claim": "Fixture adapter produces unit and stance tags with LLM_ADAPTER=fixture", "verdict": "works", "evidence": "Tags were produced, e.g. 'Archers hold back and kite.' -> archers/defensive, 'Everyone stays in formation.' -> []/null. Heuristic misses: 'Cavalry charges their archers.' -> stance null ('charges' not matched); 'Spearmen guard the archers.' also tags archers." },
    { "claim": "try-compile CLI logs orders", "verdict": "not checked", "evidence": "CLI not run." },
    { "claim": "rememberOrders runs right after plan.prepare() and persists compiled.orders (FightAction, PlanScreen, RunStage)", "verdict": "works", "evidence": "Arena Fight (stale and non-stale) and room Lock in both wrote tagged entries to localStorage key two-generals-past-orders." },
    { "claim": "Legacy {text} entries read as units [], stance null and are upgraded when recompiled", "verdict": "works", "evidence": "Seeded [{text:'Spearmen guard t archers.'},{text:'Legacy everyone attack.'}]; both showed with the 'All units' icon; after Fight the first was stored as spearmen+archers/defensive while the other stayed []/null. With only legacy entries no filter chips are shown." },
    { "claim": "sword and shield SVG icons added", "verdict": "works", "evidence": "Sword shown on the Offensive chip/rows, shield on the Defensive chip/rows." },
    { "claim": "Unit filter chips: All, each unit type present (with sprite token), and General", "verdict": "works", "evidence": "Chips All, Spearmen, Cavalry, Archers, Catapults, General with tokens; Cavalry chip shows only the cavalry order; Catapults chip vanished after forgetting its only order. On a 390px viewport the Catapults and General chips are clipped and unreachable." },
    { "claim": "Stance filter chips All stances / Offensive (sword) / Defensive (shield)", "verdict": "broken", "evidence": "Chips render, but selecting a stance ignores the selected unit filter: Cavalry + Defensive lists archers/spearmen defensive orders." },
    { "claim": "When viewing all stances, orders are grouped into Offensive, Defensive and Other", "verdict": "broken", "evidence": "Groups render correctly, but the DEFENSIVE heading shows a sword icon instead of the shield." },
    { "claim": "Order rows show unit token(s) (or soldiers icon for army-wide) plus sword/shield stance icon", "verdict": "works", "evidence": "Rows show unit tokens, soldiers icon for 'Everyone stays in formation.', and the sword/shield stance icons." },
    { "claim": "pnpm check / compile:try / live dev check", "verdict": "not checked", "evidence": "PR states these were skipped; I did not run the test suite." }
  ],
  "bugs": [
    { "title": "Stance filter ignores the selected unit filter", "steps": "Save orders for several units with mixed stances, open Tactics > Past orders, click the Cavalry chip, then click Defensive", "expected": "Only orders that are cavalry AND defensive (here: 'No past orders match this filter.')", "actual": "All defensive orders are listed ('Archers hold back and kite.', 'Spearmen guard the archers.') while Cavalry still shows as pressed" },
    { "title": "Defensive group heading uses the sword icon", "steps": "Have offensive and defensive past orders, open Past orders with 'All stances' selected", "expected": "DEFENSIVE heading shows the shield icon, like the Defensive chip and rows", "actual": "DEFENSIVE heading shows the sword icon (same as OFFENSIVE)" },
    { "title": "Unit filter chips cut off and unreachable on narrow screens", "steps": "Emulate a 390x844 mobile viewport, save orders for 4+ unit types plus an army-wide order, open Past orders", "expected": "All unit chips can be reached (wrapping or scrolling)", "actual": "The chip row is 487px wide in a 316px box with overflow hidden and no wrapping; Catapults is half-hidden and General cannot be seen or tapped" },
    { "title": "React missing key warning in TacticsField", "steps": "Open Past orders when there are tagged orders, then check the console", "expected": "No React warnings", "actual": "Console error: 'Each child in a list should have a unique \"key\" prop … It was passed a child from TacticsField' (unit filter chips rendered without key)" }
  ],
  "verdict": "request changes"
}
```
