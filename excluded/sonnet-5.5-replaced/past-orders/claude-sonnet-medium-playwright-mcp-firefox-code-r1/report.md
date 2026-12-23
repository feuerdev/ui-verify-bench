I found one bug, so I'm requesting changes. With a unit chip and a stance chip both selected, the list ignores the unit chip and shows orders for other units.

**What I did.** I seeded a legacy `{text}` entry in `localStorage`, started a run, recruited Shield Infantry, Archers and Cavalry, and wrote five orders. Then I clicked Fight and reopened Past orders in round 2.

**What worked**
- Compiled orders are saved with their tags. After the fight, `localStorage` held `units` and `stance` for each order, e.g. Archers → `["archers"]`/offensive, Shield → `["shield"]`/defensive, and "Everyone attack" → `[]`/offensive. The weather line was left out.
- The legacy `{text}` entry loaded as `units: []`, `stance: null`. It shows under All and General, and under "Other" when stances are grouped.
- The chip rows show up as described: All, Shield Infantry, Cavalry, Archers and General for units. All stances, Offensive and Defensive for stances.
- Each row shows the unit token (a soldiers icon for army-wide orders) and a sword or shield icon. With all stances shown, the groups are Offensive, Defensive and Other.
- The General chip on its own shows only the army-wide orders.
- Upgrading a legacy entry on recompile, the 50-entry cap, the Add to orders button and the Forget (×) button were not checked.
- The compiler prompt, schema and `COMPILER_VERSION` "14" were not checked, because I only exercised the fixture compiler.

**What I couldn't check.** With a single legacy entry and nothing else, the Past orders list showed one row labelled "All units" and no chips. Showing chips only once there is more than one kind of order may be intended, but the PR doesn't say so.

**Other issue.** The browser console logged a React warning, "Each child in a list should have a unique key prop", from `TacticsField`, when Past orders opened. I didn't track down which list causes it.

```json
{
  "claims": [
    { "claim": "Compiled orders are tagged with units and stance and saved to localStorage after compilation", "verdict": "works", "evidence": "After a fight, the stored orders had correct units/stance (archers/offensive, shield/defensive, cavalry/offensive, []/offensive). The weather line was omitted." },
    { "claim": "Legacy {text} entries are read as units [] / stance null and shown under All and General", "verdict": "works", "evidence": "The legacy entry showed under All, General and the 'Other' group with the soldiers icon and no stance icon." },
    { "claim": "Unit filter chips: All, each unit type present (with token), and General", "verdict": "works", "evidence": "Chips: All, Shield Infantry, Cavalry, Archers, General, with tokens. The General chip alone listed only the army-wide orders." },
    { "claim": "Stance filter chips and grouping into Offensive / Defensive / Other", "verdict": "broken", "evidence": "Grouping and the sword/shield chips render correctly. But when a unit chip and a stance chip are both selected, the list ignores the unit chip. General + Defensive and Archers + Defensive both listed 'Shield infantry hold the line behind the river'." },
    { "claim": "Order rows show unit token(s) or soldiers icon plus sword/shield stance icon", "verdict": "works", "evidence": "Rows showed the unit token or soldiers icon next to a sword or shield icon." },
    { "claim": "Upgrade of legacy entries when recompiled", "verdict": "not checked", "evidence": "I did not recompile the legacy text." },
    { "claim": "Compiler prompt, schema, COMPILER_VERSION 14 and LLM tagging across languages", "verdict": "not checked", "evidence": "Only the fixture compiler was used. The real prompt was not exercised." },
    { "claim": "pnpm check passes", "verdict": "not checked", "evidence": "Not run." }
  ],
  "bugs": [
    {
      "title": "Stance filter overrides the unit filter",
      "steps": "Have past orders for several units. Start a run, open Tactics > Past orders. Select the Archers chip (or General), then select the Defensive stance chip.",
      "expected": "No orders, or only orders that are both for Archers (or army-wide) and defensive.",
      "actual": "The list shows 'Shield infantry hold the line behind the river', a Shield Infantry order, while the Archers or General chip is still highlighted."
    }
  ],
  "verdict": "request changes"
}
```
