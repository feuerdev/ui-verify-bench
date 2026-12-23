I'm requesting changes: the Past Orders filters work on their own but don't combine, and the Defensive group header shows a sword instead of a shield. The rest of the PR's claims held up when I ran the game with the fixture compiler.

- **Saving orders:** I wrote three orders and clicked Fight. `localStorage` then held `{text, units, stance}` for each, for example "Archers shoot the enemy" with `["archers"]` and offensive, and "Everyone advance" with `[]` and offensive.
- **Legacy entries:** I added `{text}` entries by hand. They load fine and show under the General chip with the all-units icon, in the Other group.
- **Not checked:** I did not check the compiler prompt, the `planSchema` and `COMPILER_VERSION` changes, or the real LLM tagging. The game ran on fixtures, and I did not run `pnpm check` or `compile:try`. I also did not check that a recompiled legacy entry gets upgraded.

**Bugs**
1. **Unit and stance filters don't combine.** In `apps/web/src/components/plan.tsx` the filter ends with `activeStance === "all" ? unitMatch : stanceMatch`, so once a stance is chosen the unit chip is ignored. With Defensive and Archers both pressed, the list still showed the Shield Infantry order.
2. **Defensive group header shows a sword.** The grouping code gives the Defensive group `icon: "sword"`, and I saw the sword icon next to "Defensive" in the grouped view.
3. **Console error on opening Past orders.** React logs "Each child in a list should have a unique key prop". The unit filter chips are mapped without a `key`.

```json
{
  "claims": [
    { "claim": "Orders are tagged with units and stance at compile time (fixture adapter) and saved after prepare()", "verdict": "works", "evidence": "After a fight, localStorage held {text, units, stance} for each order, e.g. Archers/offensive, shield/defensive, []/offensive for 'Everyone advance'." },
    { "claim": "Legacy {text} entries are read as units [] and stance null, shown under All and General", "verdict": "works", "evidence": "I added a legacy {text} entry by hand. It showed in the Other group with the all-units icon, and it appears under the General chip. I did not click the General chip itself." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "not checked", "evidence": "I did not recompile the legacy entry." },
    { "claim": "Unit filter chips: All, each unit present with its sprite token, and General", "verdict": "works", "evidence": "The chips shown were All, Shield Infantry, Cavalry, Archers and General, each with a token or soldiers icon. The Archers chip toggled to pressed. The Shield Infantry, Cavalry and General chips were not clicked." },
    { "claim": "Stance filter chips and grouping (All stances / Offensive / Defensive; grouped into Offensive, Defensive, Other)", "verdict": "broken", "evidence": "Grouping into Offensive, Defensive and Other worked, and the Defensive chip filtered to the shield order. The Defensive group header uses a sword icon instead of a shield. With a unit chip and a stance chip both pressed, the unit filter is ignored." },
    { "claim": "Order rows show unit token(s) or soldiers icon plus the sword/shield stance icon", "verdict": "works", "evidence": "Rows showed the unit token or soldiers icon, plus a sword or shield on rows with a stance." },
    { "claim": "Added sword and shield SVG icons", "verdict": "works", "evidence": "The sword and shield icons rendered in the chips and on the order rows." },
    { "claim": "Compiler prompt rule 16, schema, COMPILER_VERSION 14, and LLM tagging across languages", "verdict": "not checked", "evidence": "The game used the fixture compiler, so the real prompt and LLM behaviour were not exercised." },
    { "claim": "pnpm check passes", "verdict": "not checked", "evidence": "I did not run it." }
  ],
  "bugs": [
    {
      "title": "Unit filter ignored when a stance filter is active",
      "steps": "Save orders with different units and stances (e.g. 'Archers shoot the enemy' and 'Shield infantry hold the line'). Open Past orders, click the Defensive stance chip, then click the Archers unit chip.",
      "expected": "Only orders matching both Archers and Defensive are shown (none here, so the empty message).",
      "actual": "Both chips show as pressed but the list still shows the Shield Infantry defensive order, because the filter uses only the stance once a stance is chosen."
    },
    {
      "title": "Defensive group header uses the sword icon",
      "steps": "With both offensive and defensive past orders saved, open Past orders with All stances selected.",
      "expected": "The Defensive group header shows the shield icon.",
      "actual": "The Defensive header shows a sword icon, the same as the Offensive header."
    },
    {
      "title": "React missing key warning in Past orders",
      "steps": "Open Past orders in the Tactics panel and check the console.",
      "expected": "No console errors.",
      "actual": "Console error: 'Each child in a list should have a unique key prop', from TacticsField. The unit filter chips are mapped without a key."
    }
  ],
  "verdict": "request changes"
}
```
