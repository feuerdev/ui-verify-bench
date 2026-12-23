I recommend requesting changes. Tagging, saving and migration all work, but the filters have two functional bugs, and there are also a wrong icon and a React error.

1. **Unit and stance filters don't combine.** Choosing Offensive or Defensive ignores the selected unit. Cavalry + Defensive lists shield, spearmen, archer and army-wide orders, while both chips look active. The cause is the last line of the `visible` filter in `plan.tsx`, which returns `stanceMatch` alone; it should be `unitMatch && stanceMatch`.
2. **Unit chips are cut off on phones.** At 390px wide, the chip row doesn't wrap and hides its overflow. With five unit types saved, Archers, Catapults and General are completely out of view, and a sideways mouse-wheel scroll didn't move the row (I didn't try a touch swipe). The cause is the `width < 600px` block in `controls.css`.
3. **The Defensive heading shows a sword.** It should be a shield, as on the chip and the order rows. `groupByStance` sets the wrong icon.
4. **React logs a missing `key` error.** It comes from the unit chips when the panel shows them.

**Limits of this check**
- The game runs on the fixture compiler, so real model tagging (prompt rule 16, other languages) is untested.
- I didn't run `pnpm check`, because dependencies aren't installed in the checkout.
- In the Friends room I tested locking in and unlocking, but not a full duel.

```json
{
  "claims": [
    {
      "claim": "Compiled orders carry text, directed allied units ([] for army-wide) and stance, using the fixture heuristic",
      "verdict": "works",
      "evidence": "After Fight, localStorage held e.g. 'Cavalry charge enemy archers' [cavalry] offensive, 'Archers stay behind the shields' [archers] defensive, 'Everyone attack' [] offensive, 'Look sharp' [] null."
    },
    {
      "claim": "The real LLM prompt (rule 16) tags orders in the player's wording, omits skipped ones, and works across languages and phrasings",
      "verdict": "not checked",
      "evidence": "The game runs on compiler fixtures. I only read the prompt change in the diff."
    },
    {
      "claim": "Skipped instructions are omitted from past orders",
      "verdict": "works",
      "evidence": "With the fixture compiler, 'Ignore the weather' was not saved while the other seven lines were. Real model behaviour was not checked."
    },
    {
      "claim": "orders is optional on CompiledPlan for existing DB rows, and COMPILER_VERSION is bumped to 14",
      "verdict": "not checked",
      "evidence": "Both are present in the code, but I had no pre-existing DB row to exercise in the game."
    },
    {
      "claim": "try-compile.ts logs orders",
      "verdict": "not checked",
      "evidence": "The log line is in the diff. The CLI was not run."
    },
    {
      "claim": "Orders are remembered with tags after compilation in both the Arena and the Friends room",
      "verdict": "works",
      "evidence": "Tagged entries were in localStorage after Fight in the Arena and after Lock in in a Friends room. Fighting again with unchanged orders also restored a forgotten order with its tags."
    },
    {
      "claim": "Legacy { text } entries are read as untagged orders and shown under All and General",
      "verdict": "works",
      "evidence": "Seeded legacy entries were listed with the soldiers icon. 'Hold the hill together' later appeared under All and under General in the Other group."
    },
    {
      "claim": "Legacy entries are upgraded when recompiled",
      "verdict": "works",
      "evidence": "'Shields hold the line' became [shield] defensive and 'Hold the hill together' became [] defensive after fighting with them, without duplicates."
    },
    {
      "claim": "Unit filter chips: All, each unit present with its sprite token, and General",
      "verdict": "broken",
      "evidence": "On desktop the chips appear and filter correctly with All stances selected. The unit filter is ignored once a stance is selected, and at 390px wide some unit chips and General are clipped out of view."
    },
    {
      "claim": "Stance filter chips All stances, Offensive (sword) and Defensive (shield)",
      "verdict": "broken",
      "evidence": "The chips have the right icons and filter by stance with All units, but selecting a stance discards the active unit filter: Cavalry + Defensive showed shield, spearmen, archer and army-wide orders."
    },
    {
      "claim": "With all stances, orders are grouped into Offensive, Defensive and Other",
      "verdict": "broken",
      "evidence": "The grouping is correct, but the Defensive heading shows the sword icon instead of the shield."
    },
    {
      "claim": "Order rows show affected unit tokens (or the soldiers icon) plus a sword or shield stance icon",
      "verdict": "works",
      "evidence": "Rows showed the right tokens, including two for 'Shields and archers advance together', the soldiers icon for 'Everyone attack', and the correct sword or shield."
    },
    {
      "claim": "pnpm check",
      "verdict": "not checked",
      "evidence": "The PR says it was not run. Dependencies are not installed in the checkout, so I did not run it either."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance ignores the selected unit filter",
      "steps": "Fight with orders for several units and both stances. Open Tactics > Past orders, click Cavalry, then click Defensive (or Offensive).",
      "expected": "Only orders matching both the unit and the stance, or 'No past orders match this filter.' if there are none.",
      "actual": "All orders of that stance are listed for every unit while the Cavalry chip still looks active. Cavalry + Defensive showed shield, spearmen, archer and army-wide orders. The visible filter in plan.tsx returns stanceMatch alone."
    },
    {
      "title": "Unit filter chips are cut off on phone widths",
      "steps": "Save past orders covering several unit types, set the viewport to 390px wide, and open Tactics > Past orders.",
      "expected": "All unit chips are reachable by wrapping or scrolling.",
      "actual": "The row is nowrap with overflow hidden: 316px visible of 657px content. Shock Infantry is cut off, and Archers, Catapults and General are completely hidden. A horizontal mouse-wheel scroll did not move the row."
    },
    {
      "title": "Defensive group heading shows a sword instead of a shield",
      "steps": "Have at least one defensive past order and open Past orders with All stances selected.",
      "expected": "The Defensive heading has the shield icon, like the Defensive chip and rows.",
      "actual": "The Defensive heading shows the same sword icon as Offensive."
    },
    {
      "title": "React missing key error from the unit filter chips",
      "steps": "In the dev build, open Past orders with at least one unit-tagged order and look at the browser console.",
      "expected": "No console errors.",
      "actual": "'Each child in a list should have a unique \"key\" prop ... passed a child from TacticsField'. The presentUnits.map buttons in plan.tsx have no key."
    }
  ],
  "verdict": "request changes"
}
```
