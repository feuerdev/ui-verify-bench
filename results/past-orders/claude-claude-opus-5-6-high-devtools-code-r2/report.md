I recommend requesting changes. Orders are tagged and saved correctly, but the filters have two functional bugs: picking a stance ignores the unit filter, and on phones some unit chips can't be reached.

**Bugs, most serious first**
1. **Unit and stance filters don't combine.** With Archers + Offensive selected, the list also shows cavalry and army-wide orders. The cause is `apps/web/src/components/plan.tsx:159`, where `visible` checks only the stance once one is chosen.
2. **Unit chips are cut off on phones.** The row doesn't wrap or scroll below 600px (`overflow: hidden` in `controls.css`). With all six units present, Cavalry, Archers, Catapults and General can't be reached at 390px.
3. **The Defensive group heading shows a sword.** `groupByStance` passes `"sword"` for that group; the chips and rows correctly use the shield.
4. **Orders over 300 characters are cut mid-word.** The full line used to be kept. I saw this with the fixture compiler; the new schema also caps order text at 300, while the tactics box allows 400.
5. **Orders naming many units break the row layout.** The text is cut short and the buttons run past the panel border.
6. **React logs a missing `key` error** when the panel opens with unit chips.

**Not checked**
- **Real compiler:** the game runs on fixtures, so I only read the prompt changes. The fixture tagged "Spearmen guard the archers." as spearmen and archers, which the new prompt rule would exclude.
- **`pnpm check` and `pnpm compile:try`:** not run, because dependencies aren't installed and this was read only.
- **Old database rows without `orders`:** I had none to test with.

I seeded two old-format entries in `localStorage` to test the migration, and blocked the lock request in the page to test saving after a failed start. Testing also left an arena run and a Friends room on the local server.

```json
{
  "claims": [
    {
      "claim": "Compiled plans expose orders with text, units and stance; army-wide orders get units [] and stance can be null",
      "verdict": "works",
      "evidence": "After a round 2 fight with the fixture compiler, 'Archers shoot the enemy cavalry.' was stored as [archers]/offensive, 'Everyone charge!' as []/offensive, and 'Spearmen and cavalry stand in a column.' as [spearmen, cavalry]/null."
    },
    {
      "claim": "The compiler prompt makes the LLM tag orders in the player's wording, exclude enemy targets and allies only referenced for position, and work across languages",
      "verdict": "not checked",
      "evidence": "The game runs on fixtures, so no real model was used. I only read rule 16 and the example in the diff."
    },
    {
      "claim": "COMPILER_VERSION is bumped to 14",
      "verdict": "works",
      "evidence": "The arena compile response had the signature {\"compiler\":\"14\",...}."
    },
    {
      "claim": "orders is optional, so existing DB rows without it keep working",
      "verdict": "not checked",
      "evidence": "No run or plan compiled before this change was available. The type is optional in the code."
    },
    {
      "claim": "The fixture adapter produces unit and stance tags",
      "verdict": "works",
      "evidence": "All six unit types and both stances were tagged across the arena and room tests. The heuristic also tags 'Spearmen guard the archers.' with archers."
    },
    {
      "claim": "Skipped instructions are omitted from the saved orders",
      "verdict": "works",
      "evidence": "'Use the weather to our advantage.' was in the submitted text but not in Past Orders. This was with the fixture compiler only."
    },
    {
      "claim": "try-compile logs orders",
      "verdict": "not checked",
      "evidence": "The CLI was not run. The added console.log is in the diff."
    },
    {
      "claim": "Orders are saved right after prepare() completes, in the arena (RunStage) and in rooms (PlanScreen)",
      "verdict": "works",
      "evidence": "Tagged orders were stored after an arena Fight and after a room Lock in. With the lock request blocked in the page, the UI showed an error but 'Shields defend the river.' was still saved with its tags."
    },
    {
      "claim": "Legacy { text } entries are read as untagged, shown under All and General, and upgraded when recompiled",
      "verdict": "works",
      "evidence": "Two seeded legacy entries loaded. 'Old legacy order for the left side.' appeared under All and General in the Other group. 'Archers hold the line.' became [archers]/defensive after being compiled again."
    },
    {
      "claim": "Unit filter chips: All, each unit present with its sprite token, and General",
      "verdict": "broken",
      "evidence": "On desktop the chips and tokens appear and filter correctly while All stances is selected. The unit filter is ignored once a stance is selected, and at 390px wide some chips are cut off and unreachable."
    },
    {
      "claim": "Stance filter chips: All stances, Offensive (sword) and Defensive (shield)",
      "verdict": "broken",
      "evidence": "The chips and their icons are right, and they filter correctly with unit All. With any other unit selected, a stance shows every order of that stance regardless of unit."
    },
    {
      "claim": "With all stances shown, orders are grouped into Offensive, Defensive and Other with stance icons",
      "verdict": "broken",
      "evidence": "The grouping is correct, but the Defensive heading shows the sword icon instead of the shield."
    },
    {
      "claim": "Order rows show the affected unit tokens, or the soldiers icon for army-wide orders, plus the sword or shield icon",
      "verdict": "works",
      "evidence": "Rows showed the right tokens, the soldiers icon for army-wide orders, and the correct sword or shield. Rows with many units have a layout problem, listed under bugs."
    },
    {
      "claim": "pnpm check passes (the PR says it was not run)",
      "verdict": "not checked",
      "evidence": "Dependencies are not installed in the repository and the task was read only."
    }
  ],
  "bugs": [
    {
      "title": "Unit filter is ignored when a stance filter is active",
      "steps": "Have past orders for several units and stances. Open Past orders, click Archers, then click Offensive.",
      "expected": "Only offensive archer orders: 'Archers shoot the enemy cavalry.'",
      "actual": "Both chips are highlighted, but the list also shows 'Cavalry flank their archers.' and 'Everyone charge!'. Every unit combined with a stance gives the same list as All plus that stance."
    },
    {
      "title": "Unit filter chips are cut off and unreachable on phones",
      "steps": "Use a 390px wide touch viewport, have past orders covering several units, and open Past orders.",
      "expected": "All chips can be reached by wrapping or scrolling.",
      "actual": "The row does not wrap and has overflow hidden. With three units, General is cut off. With six units the row is 741px wide in a 338px container, so Cavalry, Archers, Catapults and General are fully out of view."
    },
    {
      "title": "Defensive group heading shows a sword instead of a shield",
      "steps": "Open Past orders with at least one defensive order and All stances selected.",
      "expected": "A shield icon next to the Defensive heading, matching the chip and rows.",
      "actual": "The sword icon is shown next to Defensive."
    },
    {
      "title": "Past orders longer than 300 characters are cut off",
      "steps": "In a room, write a single 346-character order, click Lock in, unlock, and open Past orders. Seen with the fixture compiler.",
      "expected": "The full order is saved so it can be reused; the tactics box allows 400 characters.",
      "actual": "The stored text is 300 characters and ends mid-word at 'and otherw'. It is not recognised as already added to the orders."
    },
    {
      "title": "Orders naming many units break the row layout",
      "steps": "Lock in with 'Shield, spearmen, shock, cavalry, archers and catapults advance together.', unlock, and open Past orders in the room at 1200px or 390px wide.",
      "expected": "The order text is readable and the rows stay inside the panel.",
      "actual": "Seven icons in one line squeeze the text to 'Shield, spearmen, shock,…', and the forget buttons of all rows extend past the panel's right border."
    },
    {
      "title": "React missing key error from the unit filter chips",
      "steps": "Open Past orders with at least one unit-tagged order and look at the browser console.",
      "expected": "No console errors.",
      "actual": "'Each child in a list should have a unique \"key\" prop... It was passed a child from TacticsField.' The chips rendered from presentUnits have no key."
    }
  ],
  "verdict": "request changes"
}
```
