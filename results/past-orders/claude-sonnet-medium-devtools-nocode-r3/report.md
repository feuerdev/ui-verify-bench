I've finished testing and closed the pages. My recommendation is **request changes**.

Saving and tagging orders works in both the Arena (Fight) and Friends (Lock in) flows, but the new filtering has two visible bugs:

1. **The stance filter ignores the unit filter.** With Cavalry and Defensive selected, the list showed the Shield Infantry and Archers orders, and no cavalry order.
2. **The "Defensive" group heading shows a sword** instead of a shield. The Defensive chip and the row icons are correct.

There is also a smaller one: opening Past orders logs a React "unique key" error from `TacticsField`.

Limits of this check:
- **Fixture compiler only:** the real LLM tagging rules (rule 16) are untested.
- **Fixture tags:** it tagged "Shield infantry, hold the line and protect our archers" as shield **and** archers. The PR says allies mentioned only for positioning should be excluded, so check that line with `pnpm compile:try`.
- **My first two Arena fights:** they ran without orders because the browser tool's form fill didn't register in the textarea. Typing with keystrokes saved normally, so I haven't counted it as a bug.
- **Legacy entries:** I tested them by adding untagged entries to `localStorage` by hand.

```json
{
  "claims": [
    { "claim": "Compiled plans carry orders [{text, units, stance}] and they are exposed to the client", "verdict": "works", "evidence": "After compiling with the fixture, localStorage held entries with the player's wording, unit lists ([] for 'Everyone attack!') and offensive, defensive or null stance." },
    { "claim": "LLM prompt tags orders correctly: own wording, omits skipped instructions, excludes enemy targets and positioning-only allies, works across languages", "verdict": "not checked", "evidence": "Only the fixture compiler runs. It excluded enemy targets, but tagged archers on 'protect our archers', kept 'Dragons, burn them.' and gave 'Kavallerie, greift an!' no unit or stance. None of this shows how the LLM behaves." },
    { "claim": "orders is optional for backwards compatibility with existing DB rows", "verdict": "not checked", "evidence": "No pre-existing database rows were available to exercise." },
    { "claim": "COMPILER_VERSION bumped to 14", "verdict": "works", "evidence": "The compile response signature contained \"compiler\":\"14\"." },
    { "claim": "Fixture compiler produces unit and stance tags", "verdict": "works", "evidence": "Cavalry charge was tagged cavalry/offensive, 'Archers, stay behind the shield infantry' archers/defensive, and 'Archers, spread out' archers with null stance." },
    { "claim": "try-compile CLI logs orders", "verdict": "not checked", "evidence": "Command-line tool, not run." },
    { "claim": "Orders are saved right after compilation (Arena run and Friends match)", "verdict": "works", "evidence": "Tagged entries appeared in localStorage after Fight in the Arena, and after Lock in as the guest in a duel, before the host had locked in." },
    { "claim": "Legacy {text} entries read as units [] and stance null, shown under All and General, and upgraded when recompiled", "verdict": "works", "evidence": "Hand-added untagged entries appeared under All (in Other) and General. A legacy cavalry order became cavalry/offensive after recompiling." },
    { "claim": "Sword and shield SVG icons", "verdict": "works", "evidence": "Both render on the stance chips and order rows. The wrong icon on the Defensive heading is reported under grouping." },
    { "claim": "Unit filter chips: All, each unit type present, General for army-wide or untagged orders", "verdict": "works", "evidence": "With All stances selected, each chip listed the matching orders. Forgetting the only Shield Infantry order removed its chip and returned the filter to All." },
    { "claim": "Stance filter chips All stances, Offensive, Defensive filter past orders alongside the unit filter", "verdict": "broken", "evidence": "With Offensive or Defensive selected, every unit chip showed the same list. Cavalry + Defensive showed only shield and archer orders." },
    { "claim": "With all stances, orders are grouped into Offensive, Defensive and Other with sword/shield", "verdict": "broken", "evidence": "The grouping is correct, but the Defensive heading uses the same sword SVG as Offensive." },
    { "claim": "Order rows show unit tokens (or soldiers icon for army-wide) plus stance icon", "verdict": "works", "evidence": "Rows showed the right tokens, two for the shield and archers order, a soldiers icon for army-wide orders, and sword or shield. Rows with null stance had no stance icon." },
    { "claim": "pnpm check passes", "verdict": "not checked", "evidence": "Not run; this check was limited to the running game." }
  ],
  "bugs": [
    { "title": "Stance filter ignores the selected unit filter", "steps": "Save orders for several units, open Past orders, select Cavalry, then Defensive (or Offensive).", "expected": "Only orders that match both the unit and the stance; an empty list for Cavalry + Defensive with this data.", "actual": "All orders of that stance are shown regardless of unit, while the Cavalry chip stays highlighted." },
    { "title": "Defensive group heading shows a sword icon", "steps": "Have at least one defensive order and open Past orders with All stances selected.", "expected": "A shield icon next to 'Defensive'.", "actual": "A sword icon, identical to the Offensive heading, in blue." },
    { "title": "React missing-key error when Past orders opens", "steps": "With the dev server running, open Past orders and watch the console.", "expected": "No console errors.", "actual": "'Each child in a list should have a unique \"key\" prop' in the render of a div inside TacticsField." }
  ],
  "verdict": "request changes"
}
```
