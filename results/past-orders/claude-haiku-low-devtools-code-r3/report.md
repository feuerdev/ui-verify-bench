I checked the Past Orders menu in the running game and found two bugs. Requesting changes.

I ran the game, seeded `localStorage` with past orders, and played a round with a fixture-compiled order. I also read the diff for `pastOrders.ts`, `plan.tsx`, `PlanScreen.tsx` and `RunStage.tsx`. I did not edit or commit anything.

**Bugs found**
1. **Unit filter is dropped when a stance filter is active.** `visible` returns `stanceMatch` alone once a stance is chosen, so unit selection is ignored. With Cavalry + Offensive selected, the list showed "Everyone, advance together" (All units), which is not a cavalry order.
2. **Defensive group heading uses the sword icon.** `groupByStance` sets `icon: "sword"` for the Defensive group. The screenshot shows a sword next to "DEFENSIVE"; the row and chip icons are correct.
3. **React key warning in `TacticsField`.** Opening Past orders logs `Each child in a list should have a unique "key" prop`. I did not pin down which list is missing the key.

**Notes on my setup**
- My first seed used the wrong unit name (`shieldInfantry`). I reseeded with `shield` before the checks below. The seeded data was cleared at the end.
- The fixture compile put my two sentences in one order because I typed them on one line. I did not test multi-line input.

```json
{
  "claims": [
    { "claim": "planSchema gains orders: { text, units, stance }[] and the compiler tags each order", "verdict": "works", "evidence": "After Fight with fixture adapter, localStorage stored {text, units:[\"cavalry\",\"archers\"], stance:\"offensive\"} for the typed order. Real LLM tagging was not exercised." },
    { "claim": "CompiledPlan.orders normalized; COMPILER_VERSION bumped to 14", "verdict": "not checked", "evidence": "Version constant and LLM prompt path were not exercised in the browser; only the fixture-driven tags were observed." },
    { "claim": "Fixture heuristic produces unit and stance tags with LLM_ADAPTER=fixture", "verdict": "works", "evidence": "Saved entries carried units and stance after Fight; tags shown as unit tokens and sword/shield icons." },
    { "claim": "pl try-compile logs orders", "verdict": "not checked", "evidence": "CLI not run." },
    { "claim": "rememberOrders runs right after prepare() and persists compiled.orders", "verdict": "works", "evidence": "After Fight, the new order was added to two-generals-past-orders with units and stance. Order of save vs. fight start not timed." },
    { "claim": "Legacy {text} entries read as units [] and stance null, shown under All and General", "verdict": "works", "evidence": "Seeded 'Old legacy order' appeared under OTHER with the soldiers icon; General chip listed 'Everyone, advance together', 'Hold the hill with everyone', 'Old legacy order'." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "not checked", "evidence": "Did not recompile a seeded legacy order." },
    { "claim": "Unit filter chips: All, each present unit with sprite token, and General", "verdict": "works", "evidence": "Chips showed All, Shield Infantry, Cavalry, Archers, General with tokens; absent units (Spearmen, Shock, Catapult) had no chip." },
    { "claim": "Stance filter chips: All stances, Offensive (sword), Defensive (shield)", "verdict": "works", "evidence": "Chips rendered with sword and shield icons. Stance chips only appear when matching orders exist." },
    { "claim": "Grouping by stance into Offensive, Defensive, Other when viewing all stances", "verdict": "works", "evidence": "Screenshot showed OFFENSIVE, DEFENSIVE and OTHER groups with correct members." },
    { "claim": "Defensive group uses shield icon", "verdict": "broken", "evidence": "The DEFENSIVE group heading shows a sword icon (groupByStance uses icon: \"sword\" for defensive)." },
    { "claim": "Order row icons show affected unit tokens or soldiers icon, plus sword/shield stance icon", "verdict": "works", "evidence": "Rows showed unit token + sword (offensive) or shield (defensive); army-wide rows showed the soldiers icon." },
    { "claim": "Unit and stance filters combine (not stated explicitly but implied by two filter rows)", "verdict": "broken", "evidence": "Cavalry chip + Offensive chip showed 'Everyone, advance together' (All units) alongside the cavalry order." }
  ],
  "bugs": [
    {
      "title": "Unit filter ignored when a stance filter is active",
      "steps": "Open Tactics > Past orders with orders for several units and stances. Click the Cavalry unit chip, then the Offensive stance chip.",
      "expected": "Only offensive orders that involve cavalry are listed.",
      "actual": "All offensive orders are listed, including 'Everyone, advance together' (All units)."
    },
    {
      "title": "Defensive group heading shows sword icon",
      "steps": "Open Tactics > Past orders with at least one defensive order, leave All stances selected.",
      "expected": "The DEFENSIVE group heading shows a shield icon, matching the Defensive chip and row icons.",
      "actual": "The DEFENSIVE group heading shows a sword icon."
    },
    {
      "title": "React key warning from TacticsField on opening Past orders",
      "steps": "Seed localStorage two-generals-past-orders with several entries, reload /run?step=tactics, click 'Past orders'.",
      "expected": "No console errors.",
      "actual": "Console logs: Each child in a list should have a unique \"key\" prop, from a div rendered by TacticsField."
    }
  ],
  "verdict": "request changes"
}
```
