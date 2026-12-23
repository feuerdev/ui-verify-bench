I checked the PR in the running game. The unit and stance filters work on their own, but combining them is broken, and the Defensive group header shows the wrong icon. I'm requesting changes.

**What I did:** Recruited four squads (Shield Infantry, Spearmen, Cavalry, Archers), entered six orders including "Weather is nice today.", pressed Fight (the compile ran through the fixture adapter), skipped to the result, and reopened Tactics → Past orders. I also seeded one legacy `{ text }` entry into localStorage to test the migration. I did not call the server API. I deleted the one screenshot I had written into the agent folder.

**Observed:**
- Stored entries carry the tags the PR describes, e.g. `{"text":"Cavalry flank behind the enemy.","units":["cavalry"],"stance":"offensive"}`, and "Weather is nice today." was omitted.
- Unit chips show All, Shield Infantry, Spearmen, Cavalry, Archers and General. Selecting Spearmen alone shows only "Spearmen advance and attack the enemy front."
- With All stances, rows group under Offensive, Defensive, and Other (Other only when the legacy entry was present).
- The General chip shows the army-wide order and the legacy entry.
- Selecting Spearmen and then Offensive shows Spearmen, Cavalry and "Everyone attack!". The unit filter is dropped.
- The Defensive group heading shows a sword icon, while its rows show shields (screenshot checked).
- The console logs a React "unique key" error from the unit chip list.
- Forget removes an entry from localStorage.

**Not checked:** the real LLM compiler and prompt (only the fixture adapter ran), `COMPILER_VERSION` "14", the "Add to orders" button, `pnpm check`, and legacy entries being upgraded after a recompile.

```json
{
  "claims": [
    { "claim": "Unit filter chips: All, each unit type present in past orders (with its sprite token), and General for army-wide/untagged orders", "verdict": "works", "evidence": "Chips All, Shield Infantry, Spearmen, Cavalry, Archers, General shown with tokens. Spearmen chip filtered to one order; General chip showed 'Everyone attack!' and the legacy entry." },
    { "claim": "Stance filter chips: All stances, Offensive (sword), Defensive (shield)", "verdict": "works", "evidence": "Chips rendered with sword icon on Offensive and shield icon on Defensive; Offensive chip filtered to the three offensive orders." },
    { "claim": "When viewing all stances, orders are grouped into Offensive, Defensive, and Other", "verdict": "broken", "evidence": "Grouping appears, and Other appears for the legacy entry. But the Defensive group heading renders a sword icon (screenshot), not a shield; its rows show shield icons." },
    { "claim": "Order row icons show the affected unit token(s) (or soldiers icon for army-wide orders) plus sword/shield stance icon", "verdict": "works", "evidence": "Rows show unit tokens, the soldiers icon for 'Everyone attack!', and sword/shield icons matching stance." },
    { "claim": "Compiled orders with units and stance are saved after compilation", "verdict": "works", "evidence": "After Fight, localStorage 'two-generals-past-orders' holds 5 entries with units and stance as compiled (fixture adapter)." },
    { "claim": "Fixture adapter tags units and stance (LLM_ADAPTER=fixture)", "verdict": "works", "evidence": "Tags in stored entries match the heuristic (e.g. 'Archers kite back.' -> archers, defensive; 'Everyone attack!' -> units [], offensive)." },
    { "claim": "Skipped instructions are omitted (e.g. weather line)", "verdict": "works", "evidence": "'Weather is nice today.' does not appear in the stored orders or the Past orders list (fixture adapter only)." },
    { "claim": "Legacy {text} entries are read as units [] and stance null, shown under All and General", "verdict": "works", "evidence": "Seeded legacy entry shows under All, under the General chip, and in the Other group with the soldiers icon. It is not upgraded because nothing was recompiled (upgrade not checked)." },
    { "claim": "Unit and stance filters apply together", "verdict": "broken", "evidence": "Spearmen unit + Offensive stance shows Spearmen, Cavalry, and 'Everyone attack!'. Cavalry and the army-wide order do not contain Spearmen." },
    { "claim": "Add to orders button in Past orders", "verdict": "not checked", "evidence": "Not clicked." },
    { "claim": "Real LLM compiler tags orders via updated prompt (rule 16)", "verdict": "not checked", "evidence": "Only the fixture adapter ran; no live model call." },
    { "claim": "COMPILER_VERSION bumped to \"14\"", "verdict": "not checked", "evidence": "Code not inspected for this claim; not visible in the UI." },
    { "claim": "pnpm check passes", "verdict": "not checked", "evidence": "Not run; no shell access to pnpm in this session." }
  ],
  "bugs": [
    {
      "title": "Stance filter ignores the unit filter",
      "steps": "Open Tactics with orders from at least two units (e.g. Spearmen 'advance and attack', Cavalry 'flank behind the enemy', 'Everyone attack!'). Click the Spearmen unit chip, then click the Offensive stance chip.",
      "expected": "Only the offensive order that involves Spearmen is listed ('Spearmen advance and attack the enemy front.').",
      "actual": "Spearmen, Cavalry and 'Everyone attack!' are all listed; the unit filter has no effect while a stance filter is active. Cause: TacticsField's visible filter returns stanceMatch alone when activeStance !== 'all' (apps/web/src/components/plan.tsx)."
    },
    {
      "title": "Defensive group heading uses the sword icon",
      "steps": "Compile orders that include a defensive order (e.g. 'Shield infantry hold the line.'). Open Tactics > Past orders with All stances selected.",
      "expected": "The 'Defensive' heading shows a shield icon, matching the Defensive chip and the row icons.",
      "actual": "The 'Defensive' heading shows a sword icon. groupByStance passes icon: 'sword' for the defensive group (apps/web/src/components/plan.tsx)."
    },
    {
      "title": "React missing-key warning on unit filter chips",
      "steps": "Open Tactics > Past orders with orders for two or more unit types. Check the browser console.",
      "expected": "No React warnings.",
      "actual": "Console error: 'Each child in a list should have a unique \"key\" prop', from the presentUnits.map(...) chip buttons in TacticsField (no key attribute). Low severity."
    }
  ],
  "verdict": "request changes"
}
```
