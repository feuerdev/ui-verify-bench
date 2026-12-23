I found one real bug in the Past Orders filters. Most of the rest works, and I checked it in the running game on the fixture compiler. The browser is closed.

- **Saving and tagging:** After a fight, `localStorage` held three entries with `units` and `stance`:
  - "Shield infantry hold the line" was saved as shield / defensive.
  - "Archers shoot the spearmen" was saved as spearmen and archers / offensive.
  - "Everyone attack" was saved as `[]` / offensive.
- **Menu layout:**
  - The menu showed unit chips (All, Shield Infantry, Spearmen, Archers, General) and stance chips (All stances, Offensive, Defensive).
  - With All stances selected, orders were grouped under Offensive and Defensive headings.
  - Rows showed unit tokens, an "All units" icon for the army-wide order, and a stance icon.
  - The General filter showed only "Everyone attack". The Spearmen filter showed only the archers order.
- **Legacy entries:** Old `{text}` entries load and appear as "All units" rows with Add and Forget buttons. I didn't recompile them to check the upgrade. No filter chips appear when every entry is legacy, so I couldn't test the General chip on legacy entries.
- **Bug, stance filter ignores the unit filter:** With Spearmen and Defensive both selected, the list showed "Shield infantry hold the line". This happens because the code in `plan.tsx` returns only the stance match when a stance is active.
- **Bug, fixture tags a targeted enemy as directed:** The fixture heuristic tagged "Archers shoot the spearmen" with `spearmen` as well as `archers`. That contradicts the rule that enemy targets are excluded. It only affects the fixture compiler, so the real prompt wasn't tested.
- **Not checked:**
  - The real LLM prompt behaviour, since I only ran the fixture.
  - `pnpm check` and the `compile:try` output.
  - Recompiling a legacy entry to upgrade it.
  - The Forget button.
  - Orders in other languages.
  - Backwards compatibility with old DB rows.

```json
{
  "claims": [
    { "claim": "Compiled orders are tagged with units and stance and saved after compilation via rememberOrders", "verdict": "works", "evidence": "After a fight, localStorage held {text, units, stance} for all 3 orders: shield/defensive, spearmen+archers/offensive, []/offensive." },
    { "claim": "units lists only directed allied unit types; [] for army-wide orders", "verdict": "broken", "evidence": "'Everyone attack' gave []. But in the fixture, 'Archers shoot the spearmen' was tagged ['spearmen','archers'], so the enemy target spearmen is included. Only the fixture compiler was run, not the real LLM prompt." },
    { "claim": "Unit filter chips: All, each unit present with token, and General", "verdict": "works", "evidence": "Chips All, Shield Infantry, Spearmen, Archers, General were shown. General showed only 'Everyone attack'; Spearmen showed only the archers order." },
    { "claim": "Stance filter chips and grouping into Offensive/Defensive/Other", "verdict": "broken", "evidence": "Grouping under Offensive and Defensive headings works. The stance filter ignores the unit filter: Spearmen + Defensive listed 'Shield infantry hold the line' (a shield order)." },
    { "claim": "Order rows show unit tokens (or soldiers icon for army-wide) plus sword/shield stance icon", "verdict": "works", "evidence": "Rows showed Spearmen and Archers tokens plus an Offensive icon, an 'All units' icon plus Offensive, and a Shield Infantry token plus a Defensive icon." },
    { "claim": "Legacy {text} entries read as units [], stance null, shown under All and General, and upgraded when recompiled", "verdict": "not checked", "evidence": "Legacy entries loaded and displayed as 'All units' rows with no errors. No filter chips appeared, so General wasn't tested for them, and I didn't recompile to check the upgrade." },
    { "claim": "Compiler prompt rule 16, planSchema orders, COMPILER_VERSION 14, optional orders for old DB rows", "verdict": "not checked", "evidence": "The real LLM compiler wasn't run; only the fixture adapter was exercised in the game." },
    { "claim": "pnpm check passes", "verdict": "not checked", "evidence": "Not run." }
  ],
  "bugs": [
    {
      "title": "Stance filter overrides the unit filter",
      "steps": "Complete a fight with orders for shield, archers and army-wide. Open Past orders in the next round's Tactics step. Click the Spearmen unit chip, then the Defensive stance chip.",
      "expected": "Only orders that match both the unit filter and the stance filter are shown, or a 'No past orders match this filter' message.",
      "actual": "The list shows 'Shield infantry hold the line', a Shield Infantry order, while Spearmen is still pressed. In plan.tsx, `return activeStance === 'all' ? unitMatch : stanceMatch` ignores the unit filter."
    },
    {
      "title": "Fixture tags the enemy target as a directed unit",
      "steps": "With LLM_ADAPTER=fixture, write 'Archers shoot the spearmen' and fight. Inspect localStorage 'two-generals-past-orders'.",
      "expected": "units is ['archers'] only, because enemy targets are excluded.",
      "actual": "units is ['spearmen','archers'], so the order appears under the Spearmen filter."
    }
  ],
  "verdict": "request changes"
}
```
