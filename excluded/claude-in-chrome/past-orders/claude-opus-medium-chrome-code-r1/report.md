I'm requesting changes. Saving, tagging and upgrading past orders all work in the running game, but I found four bugs in the new Past Orders menu. Two of them break the filters.

**Bugs**
1. **Stance filter overrides the unit filter.** With Archers and Offensive both selected, the list shows cavalry, army-wide and catapult orders. The cause is the `visible` filter in `apps/web/src/components/plan.tsx`, which ignores `unitMatch` once a stance is chosen.
2. **Unit chips are cut off on phones.** At 390px wide, the chip row hides everything after "Spearmen", and it doesn't scroll. The cause is `nowrap` with `overflow: hidden` in `controls.css`.
3. **The Defensive heading shows a sword.** It should show a shield; `groupByStance` sets `icon: "sword"` for both groups.
4. **React missing-key error (minor).** The console logs it when the menu opens, because the unit chips have no `key`.

**Not checked**
- **Real compiler:** the game runs on fixtures, so I couldn't test the new prompt rule or tagging in other languages. The fixture tagged "Shields and spearmen guard the archers" with archers too, although archers are only being guarded. I didn't count this as a bug, because the PR calls the fixture a simple heuristic.
- **Other gaps:** I didn't run `pnpm check` or `pnpm compile:try`, and I didn't test old database rows without `orders`.

**What I left behind:** testing played one arena round, set the player name to "Tester" and left one locked-in friend room. I rewrote the browser's original past orders from a copy and closed the tab.

```json
{
  "claims": [
    {
      "claim": "Orders are tagged with units and stance at compile time (fixture adapter)",
      "verdict": "works",
      "evidence": "After Fight, stored orders had tags, e.g. 'Cavalry charge the enemy archers' = cavalry/offensive (enemy archers excluded), 'All squads hold the line' = []/defensive, 'Shock infantry make a circle' = shock/null. The heuristic also tagged the guarded archers in 'Shields and spearmen guard the archers'."
    },
    {
      "claim": "Skipped instructions are omitted from the saved orders",
      "verdict": "works",
      "evidence": "With the fixture compiler, 'Use the weather to hide' was in the submitted orders but was not saved to past orders."
    },
    {
      "claim": "The LLM prompt tags orders in the player's wording, excludes enemy targets and positional allies, and works across languages",
      "verdict": "not checked",
      "evidence": "The game runs on fixtures. I only read the prompt change in the diff."
    },
    {
      "claim": "orders is optional on CompiledPlan for existing DB rows, and COMPILER_VERSION is bumped to 14",
      "verdict": "not checked",
      "evidence": "Both are in the diff, but I did not exercise an old database row in the game."
    },
    {
      "claim": "try-compile logs orders",
      "verdict": "not checked",
      "evidence": "The log line is in the diff. I did not run the CLI."
    },
    {
      "claim": "Orders are saved after compilation in the arena and in friend rooms",
      "verdict": "works",
      "evidence": "Arena Fight and friend room Lock in both wrote tagged entries to localStorage, and the new orders appeared in the menu."
    },
    {
      "claim": "Legacy { text } entries are read as untagged and shown under All and General",
      "verdict": "works",
      "evidence": "Two seeded { text } entries were listed with the soldiers icon. After other orders were tagged, 'Old legacy order' appeared under All and under General, in the Other group."
    },
    {
      "claim": "Legacy entries are upgraded when recompiled",
      "verdict": "works",
      "evidence": "The seeded { text: 'Archers hold the hill' } became archers/defensive after a fight with the same line, with no duplicate."
    },
    {
      "claim": "Unit filter chips: All, each unit type present (with sprite), and General",
      "verdict": "broken",
      "evidence": "On desktop the chips appear and filter correctly while All stances is selected. The unit filter is ignored once a stance is selected, and at 390px wide most chips are cut off and unreachable."
    },
    {
      "claim": "Stance filter chips: All stances, Offensive (sword), Defensive (shield)",
      "verdict": "broken",
      "evidence": "The chips and their icons are correct and filter by stance alone, but choosing a stance discards the selected unit filter."
    },
    {
      "claim": "With all stances shown, orders are grouped into Offensive, Defensive and Other",
      "verdict": "broken",
      "evidence": "The grouping is correct, but the Defensive heading shows the sword icon instead of the shield."
    },
    {
      "claim": "Order rows show the unit token(s) or soldiers icon plus the sword/shield stance icon",
      "verdict": "works",
      "evidence": "Rows showed the right unit tokens, the soldiers icon for army-wide orders, a sword for offensive and a shield for defensive."
    },
    {
      "claim": "Existing Add to orders and Forget buttons still work",
      "verdict": "works",
      "evidence": "Add to orders appended 'Old legacy order' to the orders and the button changed to Added. Forget (×) removed it from the list and from localStorage."
    },
    {
      "claim": "pnpm check passes",
      "verdict": "not checked",
      "evidence": "The PR says it was not run, and I did not run it either."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance ignores the selected unit filter",
      "steps": "Save orders for several units and stances. Open Tactics > Past orders, click Archers, then Offensive. Also try General, then Defensive.",
      "expected": "Only orders matching both filters are listed. For Archers + Offensive with no match, the 'No past orders match this filter.' message appears.",
      "actual": "Both chips look selected, but every order of that stance is listed. Archers + Offensive shows the cavalry, army-wide and catapult orders. General + Defensive also shows the archers order and the shields-and-spearmen order."
    },
    {
      "title": "Unit filter chips are cut off and unreachable on narrow screens",
      "steps": "Save orders covering many unit types. Open Past orders at a 390px wide viewport (tested in a 390px same-origin frame) and try to scroll the chip row sideways.",
      "expected": "All unit chips can be reached by wrapping or scrolling.",
      "actual": "The row is 301px wide with 741px of content and overflow hidden. Shock Infantry is clipped, and Cavalry, Archers, Catapults and General are not visible. Scrolling sideways does not move the row."
    },
    {
      "title": "Defensive group heading shows a sword instead of a shield",
      "steps": "Save at least one defensive order and open Past orders with All stances selected.",
      "expected": "The Defensive heading has the shield icon, like the Defensive chip and rows.",
      "actual": "The Defensive heading has the same sword icon as the Offensive heading."
    },
    {
      "title": "React missing key error from the unit filter chips",
      "steps": "Open Past orders with at least one unit-tagged order and look at the browser console.",
      "expected": "No console errors.",
      "actual": "The console logs 'Each child in a list should have a unique \"key\" prop', pointing to TacticsField. The unit chip buttons in presentUnits.map have no key."
    }
  ],
  "verdict": "request changes"
}
```
