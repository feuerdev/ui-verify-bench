Verdict: request changes. The Defensive group header shows the wrong icon, and the unit filter is ignored whenever a stance filter is active. Both reproduce in the running game. Compile-time tagging worked for the fixture adapter, but the LLM prompt path was not exercised.

**What I did:** The game was at http://localhost:5173. I seeded `two-generals-past-orders` in localStorage with tagged, untagged, and legacy entries, then reached the Tactics step through a new run. I checked the Past Orders menu through the DOM snapshot and SVG markup. I also ran a real Fight to check that orders are saved after compilation. I did not do a visual review of the styling. The browser is closed, and I removed the one screenshot I had written. Playwright writes its snapshot and console log files into `agent/.playwright-cli/`.

**Other observations:**
- After Fight, the saved entry was `"Cavalry, charge the left flank. Shield infantry, hold the bridge."` with `units: ["shield","cavalry"]` and `stance: "offensive"`. The stance is wrong for the "hold the bridge" half. The PR calls this a dev-only fixture heuristic, so I did not count it as a bug.
- `FightAction` lives in `plan.tsx`, not in a file the commit lists separately. It does call `rememberOrders`, so the claim holds.

```json
{
  "claims": [
    { "claim": "planSchema gains orders: { text, units, stance }[] (units directed allied UnitTypes, stance offensive|defensive|null)", "verdict": "works", "evidence": "After Fight, localStorage held an entry with units [\"shield\",\"cavalry\"] and a stance field, so the compiled orders carry the new shape end to end." },
    { "claim": "Compiler prompt (rule 16, plan format, example) makes the LLM tag each order in the player's wording, omit skipped instructions, exclude enemy targets", "verdict": "not checked", "evidence": "The game ran on the fixture adapter. The LLM prompt path was not exercised, so no real-model tagging was observed." },
    { "claim": "COMPILER_VERSION bumped to \"14\"", "verdict": "not checked", "evidence": "Not visible in the UI and not verified in code during this run." },
    { "claim": "Fixture heuristic produces unit and stance tags for LLM_ADAPTER=fixture", "verdict": "works", "evidence": "Units were tagged correctly (shield, cavalry). Stance was tagged offensive for a mixed order that also contains 'hold the bridge', which is defensive. Recorded as an observation only, since this is a dev fixture." },
    { "claim": "rememberOrders runs right after plan.prepare() and persists compiled.orders", "verdict": "works", "evidence": "Clicking Fight navigated to /battles/<id>, and localStorage was updated with the tagged order from the compile result." },
    { "claim": "Legacy {text} entries read as units [] and stance null, shown under All and General", "verdict": "works", "evidence": "Seeded legacy entry 'Legacy order text' rendered with the 'All units' icon under the Other group. The General unit chip was shown because it is present." },
    { "claim": "Unit filter chips: All, each unit type present in past orders with its sprite token, and General", "verdict": "works", "evidence": "Chips were All, Shield Infantry, Cavalry, Archers, General. Units absent from past orders (spearmen, shock, catapult) were not shown. Token rendering was confirmed only via DOM, not visually." },
    { "claim": "Stance filter chips: All stances, Offensive (sword), Defensive (shield)", "verdict": "works", "evidence": "Chips All stances, Offensive, and Defensive were present and toggled aria-pressed. The sword and shield icons on the chips were not inspected." },
    { "claim": "When viewing all stances, orders are grouped into Offensive, Defensive, and Other", "verdict": "works", "evidence": "Groups Offensive, Defensive, and Other rendered with the correct orders in each. Empty groups were not shown." },
    { "claim": "Group headers use sword and shield icons (sword for Offensive, shield for Defensive)", "verdict": "broken", "evidence": "The Defensive group header SVG has the same sword path as the Offensive header (M13.5 2.5 6.5 9.5 ...). The defensive order row uses the shield path (M8 2.2 13 4v3.8...), so the header and rows disagree." },
    { "claim": "Order rows show affected unit token(s) or soldiers icon for army-wide orders, plus sword/shield stance icon", "verdict": "works", "evidence": "Rows showed unit tokens for unit-specific orders and the soldiers icon (title 'All units') for army-wide ones. Offensive rows had the sword and defensive rows the shield." },
    { "claim": "Sword and shield SVG icons added", "verdict": "works", "evidence": "Both icons rendered in the DOM: the sword in the Offensive header and the shield in defensive rows." },
    { "claim": "Past orders menu shows filtered orders correctly", "verdict": "broken", "evidence": "With unit Cavalry selected, switching the stance filter to Defensive showed 'Shield, hold the bridge' and 'Hold the line' (not Cavalry). The unit filter is dropped whenever a stance filter is active, and the empty state never appeared." },
    { "claim": "pnpm check passes (PR states not run)", "verdict": "not checked", "evidence": "Not run. The PR says node/pnpm are unavailable here and I did not attempt it." }
  ],
  "bugs": [
    {
      "title": "Defensive group header shows the sword icon instead of the shield",
      "steps": "Open the game, seed or create past orders that include a defensive order, go to /run?step=tactics, open 'Past orders' with 'All stances' selected, and inspect the 'Defensive' group heading's SVG.",
      "expected": "The Defensive group header uses the shield icon, matching the defensive order rows.",
      "actual": "The Defensive header SVG has the sword path (M13.5 2.5 6.5 9.5 ...). Only the Offensive header should use the sword. In plan.tsx the groupByStance entry for 'defensive' has icon: \"sword\"."
    },
    {
      "title": "Unit filter is ignored when a stance filter is active",
      "steps": "Seed past orders with a Cavalry offensive order, a Shield Infantry defensive order and a General defensive order. Open 'Past orders', click the 'Cavalry' unit chip, then click the 'Defensive' stance chip.",
      "expected": "Only defensive orders for Cavalry are shown. None exist, so 'No past orders match this filter.' is shown.",
      "actual": "'Shield, hold the bridge' and 'Hold the line' are shown. The unit filter is dropped because visible = activeStance === 'all' ? unitMatch : stanceMatch in plan.tsx ignores unitMatch when a stance is selected."
    },
    {
      "title": "React key warning for unit filter chips",
      "steps": "Open the game at /run?step=tactics with past orders containing unit tags, open 'Past orders', and read the browser console.",
      "expected": "No React warnings.",
      "actual": "Console error: 'Each child in a list should have a unique \"key\" prop' from TacticsField. The presentUnits.map(...) buttons in plan.tsx have no key."
    }
  ],
  "verdict": "request changes"
}
```
