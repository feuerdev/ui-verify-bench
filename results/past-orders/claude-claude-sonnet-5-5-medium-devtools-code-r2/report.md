I found one real bug: the unit filter stops working once a stance filter is chosen. Everything else I could test worked. The only page left open is the browser's last tab, which can't be closed, so I reset it to about:blank.

Before testing, I seeded localStorage with extra past orders, including a legacy `{text}` entry and a two-unit entry. The game's own fixture compiler only produced the first two orders. I did not run `pnpm check` or `pnpm compile:try`, and I did not check the compiler prompt rules or the schema change in the running game.

```json
{
  "claims": [
    {
      "claim": "Orders are saved with unit and stance tags right after compilation (rememberOrders after plan.prepare)",
      "verdict": "works",
      "evidence": "I typed 'Archers hold back and shoot' and 'Cavalry charge and flank' and pressed Fight. localStorage then held {text, units:['archers'], stance:'offensive'} and {text, units:['cavalry'], stance:'offensive'}. The fixture tagged 'hold back and shoot' as offensive, which fits its keyword heuristic."
    },
    {
      "claim": "Legacy {text} entries are read as units [] / stance null and shown under All and General (and Other when grouped)",
      "verdict": "works",
      "evidence": "A seeded legacy entry 'Legacy order' showed in the OTHER group with the soldiers icon and 'All units'. I did not check the General chip with it selected, and I did not recompile it to see it upgrade."
    },
    {
      "claim": "Unit filter chips: All, each unit type present in past orders (with sprite token), and General",
      "verdict": "works",
      "evidence": "Chips shown were All, Shield Infantry, Spearmen, Cavalry, Archers and General, each with a token. Only unit types present in the seeded orders appeared. Selecting Shield Infantry with All stances listed only the shield orders (the offensive one with spearmen, and the defensive one)."
    },
    {
      "claim": "Stance filter chips and grouping: All stances / Offensive / Defensive, grouped Offensive / Defensive / Other when viewing all stances",
      "verdict": "broken",
      "evidence": "The chips and the grouping into OFFENSIVE, DEFENSIVE and OTHER rendered correctly. But once Offensive or Defensive is selected, the unit filter is ignored (see bug). With Cavalry and Defensive selected, the list showed the Shield Infantry order and the army-wide 'Everyone hold', and no cavalry orders."
    },
    {
      "claim": "Order row icons: unit token(s) (or soldiers icon for army-wide) plus sword/shield stance icon",
      "verdict": "works",
      "evidence": "Rows showed the unit token or tokens, or the soldiers icon for army-wide orders, plus a sword or shield icon. Screen-reader labels were 'Archers', 'Offensive', 'All units' and so on. A two-unit row ('Shield and spearmen advance') had its text wrapped narrow and misaligned against single-icon rows. This is cosmetic."
    },
    {
      "claim": "Compiler schema, prompt rule 16, COMPILER_VERSION 14, and LLM tagging across languages",
      "verdict": "not checked",
      "evidence": "The game runs on the fixture compiler, so LLM prompt behavior can't be exercised. I did not read the prompt, schema or version changes."
    },
    {
      "claim": "pnpm check passes / tests pass",
      "verdict": "not checked",
      "evidence": "I did not run the test suite or type checks."
    }
  ],
  "bugs": [
    {
      "title": "Unit filter ignored when a stance filter is active",
      "steps": "Seed or create past orders for several unit types, with some defensive. Start a run, buy two squads and open Tactics, then open Past orders. Click the Cavalry chip, then the Defensive chip.",
      "expected": "Only defensive orders that direct cavalry (or army-wide orders, if General counts as matching) are listed, or an empty-state message.",
      "actual": "The list shows all defensive orders regardless of unit, including 'Shield defend the line' (shield infantry only) while Cavalry is selected. Cause: `plan.tsx:159` returns only `stanceMatch` when a stance is active, so `unitMatch` is dropped."
    },
    {
      "title": "React key warning in the Past orders list",
      "steps": "Open Tactics with saved past orders and click Past orders. Check the console.",
      "expected": "No console errors.",
      "actual": "Console error: 'Each child in a list should have a unique \"key\" prop. Check the render method of `div`. It was passed a child from TacticsField.' I did not identify which list triggers it."
    }
  ],
  "verdict": "request changes"
}
```
