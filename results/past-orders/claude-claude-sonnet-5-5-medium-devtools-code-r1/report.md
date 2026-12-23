I found two bugs in the Past Orders menu, so I'm requesting changes. The unit filter is ignored whenever a stance filter is on, and the Defensive group header shows a sword icon instead of a shield. Everything else I could check worked.

My first fight saved nothing. The text I filled in never reached the game, and the messenger said "Without orders…". I redid it by typing into the box, and the second fight saved correctly.

- **Compile and save:** the fixture adapter tagged each order, and the game saved `{text, units, stance}` to `localStorage` after the fight started. "Shield infantry hold the line behind the wall" was saved as `shield`/`defensive`. "Everyone attack" was saved as `[]`/`offensive`. "Make it rain" was saved as `[]`/`null`.
- **Unit filters:** the chips were All, Shield Infantry, Archers and General. Selecting Archers showed only the archers order.
- **Stance grouping:** with All stances, orders were grouped under Offensive, Defensive and Other.
- **Row icons:** rows showed a unit token (a soldiers icon for army-wide orders) plus a sword or shield beside it.
- **Legacy entries:** I put a plain `{text}` entry in `localStorage` and reloaded. It showed up under Other with the army-wide icon, and the unit chips offered General.
- **Not checked:** the real LLM prompt and the cleanup of skipped instructions, because the game runs on fixtures. Recompiling a legacy entry to upgrade it, `COMPILER_VERSION` "14", `pnpm check` and `compile:try` were not run either. The fixture saved "Make it rain" as an order, but that is a fixture limitation, so I'm not counting it as a bug.
- **Console:** opening the Past orders menu logged a React "unique key prop" error from `TacticsField`. I did not find which list causes it.

The page is still open. The tool refuses to close the last tab.

```json
{
  "claims": [
    { "claim": "planSchema extended with orders {text, units, stance}; compiled orders are tagged (fixture adapter)", "verdict": "works", "evidence": "After a fight, localStorage held entries such as {text:'Shield infantry hold the line behind the wall',units:['shield'],stance:'defensive'}, {text:'Everyone attack',units:[],stance:'offensive'} and {text:'Make it rain',units:[],stance:null}." },
    { "claim": "Prompt rule 16, enemy-target and skipped-instruction handling, and cross-language tagging by the real LLM", "verdict": "not checked", "evidence": "The game runs on fixtures, so the real prompt was never exercised." },
    { "claim": "COMPILER_VERSION bumped to 14", "verdict": "not checked", "evidence": "Not observable in the UI." },
    { "claim": "rememberOrders runs after plan.prepare() and persists compiled.orders", "verdict": "works", "evidence": "Orders typed into the Tactics box and fought were saved with their tags in localStorage." },
    { "claim": "Legacy {text} entries are read as units [] / stance null, shown under All and General, and upgraded when recompiled", "verdict": "works", "evidence": "A legacy {text} entry showed up under OTHER with the army-wide icon, and the General chip was offered. The upgrade on recompile was not checked." },
    { "claim": "Unit filter chips: All, each unit type present, and General", "verdict": "broken", "evidence": "The chips exist and Archers alone filters correctly. With General and Offensive both selected, the Archers order is also listed." },
    { "claim": "Stance filter chips and grouping: All stances, Offensive, Defensive; grouped into Offensive, Defensive and Other when viewing all stances", "verdict": "broken", "evidence": "The chips and the three groups appear. The Defensive group header shows a sword icon instead of a shield, and selecting a stance disables the unit filter." },
    { "claim": "Order rows show unit token(s) or soldiers icon plus a sword/shield stance icon", "verdict": "works", "evidence": "Rows showed the unit token or soldiers icon, and a sword for offensive or a shield for defensive." },
    { "claim": "pnpm check, compile:try, and live game verification", "verdict": "not checked", "evidence": "I could not run pnpm check or compile:try, which need a shell with node." }
  ],
  "bugs": [
    {
      "title": "Unit filter ignored when a stance filter is selected",
      "steps": "Save orders including an archers offensive order and an army-wide offensive order. Open Tactics > Past orders. Click the General chip, then the Offensive chip.",
      "expected": "Only army-wide offensive orders (General AND Offensive), so 'Everyone attack' only.",
      "actual": "Both 'Archers shoot the enemy archers' and 'Everyone attack' are listed. In plan.tsx the visible filter returns `activeStance === 'all' ? unitMatch : stanceMatch`, which drops the unit condition."
    },
    {
      "title": "Defensive group header uses a sword icon",
      "steps": "Have a defensive past order, open Past orders with All stances selected.",
      "expected": "The DEFENSIVE group header shows the shield icon, matching the row icon and the Defensive chip.",
      "actual": "The header shows a sword (plan.tsx groupByStance sets icon: 'sword' for defensive), while the row shows a shield."
    }
  ],
  "verdict": "request changes"
}
```
