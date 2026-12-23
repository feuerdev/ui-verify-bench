**Request changes.** Tagging, saving and migration work, but I found three bugs players will see in the Past Orders menu, plus a React console error. I tested in an arena run (three fights) and in a friend room.

**Bugs**
1. **Combined filters ignore the unit.** With Archers and Defensive both selected, the list shows every defensive order, including shield, spearmen and army-wide ones. The cause is the last line of the `visible` filter in `plan.tsx`, which returns only the stance match once a stance is picked.
2. **The Defensive heading shows a sword.** `groupByStance` sets `icon: "sword"` for that group. The Defensive chip and the order rows correctly use the shield.
3. **Unit chips are cut off on phones.** At 390px wide, the General chip is completely off-screen and Archers is clipped. The row doesn't wrap and has `overflow: hidden`, so you can't swipe to them.
4. **React logs a missing `key` error.** It appears when the unit filter chips render, because the mapped chips have no `key`.

**Not a bug, but worth knowing:** the fixture tagged "Shock infantry guard the catapults." as both shock infantry and catapults. The PR says allies mentioned only for positioning should be left out. That rule is in the real compiler's prompt, which I couldn't test here.

**Not checked:** real LLM tagging, other languages, `pnpm check` and `pnpm compile:try`. The checkout has no `node_modules`, and I made no changes to it.

```json
{
  "claims": [
    { "claim": "Compiled orders carry text, units and stance; army-wide orders get an empty unit list", "verdict": "works", "evidence": "With the fixture compiler, after Fight, localStorage held e.g. 'Shields and spearmen hold the line.' with units [shield, spearmen] and stance defensive, 'Everyone attack!' with [] and offensive, and 'Spearmen walk north.' with stance null." },
    { "claim": "The LLM prompt tags orders in the player's wording, excludes enemy targets and positioning-only allies, and works across languages", "verdict": "not checked", "evidence": "The game runs on the fixture compiler, so the real prompt was only read in the code. The fixture did exclude enemy targets, but it tagged 'Shock infantry guard the catapults.' as both shock and catapult." },
    { "claim": "Skipped instructions are omitted from past orders", "verdict": "works", "evidence": "'Change the weather to rain.' was in the submitted orders but was not saved, while the other seven lines were. Seen with the fixture only." },
    { "claim": "orders is optional on CompiledPlan for existing DB rows, and COMPILER_VERSION is bumped to 14", "verdict": "not checked", "evidence": "Both are present in the code, but I had no pre-existing DB row to exercise in the game." },
    { "claim": "The fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "Fixture compiles in the arena and in a friend room produced unit and stance tags for all six unit types except a lone shield order; shield was seen in a combined order." },
    { "claim": "try-compile.ts logs orders", "verdict": "not checked", "evidence": "The log line is in the diff; the CLI was not run." },
    { "claim": "Orders are remembered with their tags after prepare() completes, in both the arena and PlanScreen", "verdict": "works", "evidence": "Tagged orders were saved after arena Fight and after friend room Lock in. A repeat arena fight with no compile request also saved tagged orders from the existing compiled plan." },
    { "claim": "Legacy {text} entries are read as untagged, shown under All and General, and upgraded when recompiled", "verdict": "works", "evidence": "I seeded three legacy entries. All were listed with the army-wide icon. After a fight, the two reused ones gained tags, and 'Legacy order kept.' stayed untagged and appeared under All and General." },
    { "claim": "Unit filter chips: All, each unit present with its sprite, and General", "verdict": "broken", "evidence": "On desktop the chips show and filter correctly when All stances is selected. The unit filter is ignored once a stance is selected, and at 390px wide the General chip is off-screen and unreachable." },
    { "claim": "Stance filter chips: All stances, Offensive (sword), Defensive (shield)", "verdict": "broken", "evidence": "The chips have the right icons and filter correctly with unit All, but choosing a stance overrides the selected unit: Cavalry + Defensive listed archer, shield/spearmen and army-wide orders." },
    { "claim": "With all stances shown, orders are grouped into Offensive, Defensive and Other", "verdict": "broken", "evidence": "The grouping is correct, but the Defensive heading shows the sword icon instead of the shield." },
    { "claim": "Order rows show unit tokens, or a soldiers icon for army-wide orders, plus a sword or shield icon", "verdict": "works", "evidence": "Screenshots show the right unit tokens, the soldiers icon for army-wide orders, a sword on offensive rows and a shield on defensive rows." },
    { "claim": "pnpm check passes", "verdict": "not checked", "evidence": "The PR says it was not run. I did not run it either, because the checkout has no node_modules and the task is read only." }
  ],
  "bugs": [
    { "title": "Selecting a stance makes the unit filter ignored", "steps": "Fight with orders for several units and both stances. Open Past orders on the next round's Tactics step, then select Defensive and Archers (or Cavalry).", "expected": "Only defensive orders for the selected unit, or 'No past orders match this filter.' if there are none.", "actual": "All defensive orders are listed whatever the unit. Cavalry + Defensive showed the archer, shield/spearmen and army-wide orders, with both chips shown as pressed." },
    { "title": "Defensive group heading shows a sword instead of a shield", "steps": "Save at least one defensive order, then open Past orders with All stances selected.", "expected": "The Defensive heading has the shield icon, like the Defensive chip and rows.", "actual": "The Defensive heading has the same sword icon as the Offensive heading." },
    { "title": "Unit filter chips are cut off and unreachable on phones", "steps": "Save orders for shield infantry, spearmen, archers and the whole army. Open Past orders at a 390x844 viewport.", "expected": "All unit chips can be reached by wrapping or scrolling.", "actual": "The chip row is 316px wide with 435px of content, no wrapping and overflow hidden. Archers is clipped and General is entirely off-screen, with no way to swipe to it." },
    { "title": "React missing key error from the unit filter chips", "steps": "Open Past orders with at least one unit-tagged order and check the browser console in the dev build.", "expected": "No console errors.", "actual": "Console error: 'Each child in a list should have a unique \"key\" prop', from TacticsField. The unit chip buttons in presentUnits.map have no key." }
  ],
  "verdict": "request changes"
}
```
