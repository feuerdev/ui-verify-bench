**Verdict: request changes.** Compiled orders are saved with their tags in both the Arena and Friends rooms, but the filtering and layout have bugs.

**Bugs, most serious first**
1. **The unit filter is ignored once a stance is selected.** Cavalry + Defensive listed shield, spearmen, archer and army-wide orders, none of them cavalry. The cause is at `apps/web/src/components/plan.tsx`, in the `visible` filter, which returns only `stanceMatch` when a stance is set.
2. **The Defensive group heading shows a sword.** The Defensive chip and the order rows correctly show a shield. `groupByStance` passes `icon: "sword"` for the defensive group.
3. **On a phone, some unit filters can't be reached.** At 360px wide, Cavalry is cut off, and Archers and General are off-screen. The row doesn't wrap or scroll (`apps/web/src/styles/controls.css`, the `width < 600px` block).
4. **Opening Past orders logs a React error about a missing `key`.** The unit chips in `plan.tsx` have none.

**Not checked**
- **Real model tagging:** the game runs on fixtures, so prompt rule 16, other languages and splitting paragraphs into single orders are untested.
- **Possible duplicate orders:** from reading the code, if a real model splits one line into several orders, "Added" won't recognise them, and adding one could duplicate text already written.
- **Old compiled rows:** I couldn't test rows saved before this change.
- **`pnpm check` and `pnpm compile:try`:** not run. The checkout has no `node_modules`, and installing would have written into it.

**Fixture limits (development only, not counted as bugs)**
- "Cavalry charges the enemy archers" got no stance, because only the exact word "charge" matches.
- "Shock troops guard the catapults" was tagged with both shock and catapults.

I edited no files. Testing left an Arena run and a Friends room on the local server, and I closed the pages I opened.

```json
{
  "claims": [
    { "claim": "planSchema carries orders: {text, units, stance}, with [] for army-wide orders and stance offensive/defensive/null", "verdict": "works", "evidence": "Saved entries had this shape, e.g. 'Everyone attack the nearest enemy.' with units [] and offensive, and 'Spearmen form up in the middle.' with stance null. Fixture compiler only." },
    { "claim": "Prompt rule 16 makes the LLM tag orders in the player's wording, omit skipped ones, exclude enemy targets and position-only allies, and work across languages", "verdict": "not checked", "evidence": "The compiler runs on fixtures, so no real model was exercised." },
    { "claim": "orders is normalized and exposed on CompiledPlan, optional for old DB rows", "verdict": "not checked", "evidence": "The compile response included an orders field. Deduplication and rows compiled before this change were not exercised." },
    { "claim": "COMPILER_VERSION is bumped to 14", "verdict": "works", "evidence": "The compile response signature contained \"compiler\":\"14\"." },
    { "claim": "The fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "Tags appeared for shield, spearmen, shock, cavalry, archers and catapult. The heuristic is rough: 'charges' got no stance, and 'guard the catapults' tagged catapult too." },
    { "claim": "try-compile CLI logs orders", "verdict": "not checked", "evidence": "The CLI was not run." },
    { "claim": "Orders are saved right after compilation with the compiled tags (Arena and PlanScreen)", "verdict": "works", "evidence": "localStorage held tagged entries after an Arena fight and after Lock in for both players in a Friends room. The skipped weather line was not saved. A second Arena fight with unchanged orders made no compile call and kept the tags. A failed fight was not tested." },
    { "claim": "Legacy {text} entries read as units [] and stance null, shown under All and General", "verdict": "works", "evidence": "Two seeded legacy entries showed with the 'All units' icon and no stance, under All and under General." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "works", "evidence": "'Legacy: hold the hill.' became defensive after being compiled again." },
    { "claim": "sword and shield SVG icons are added", "verdict": "works", "evidence": "Both render on the stance chips and order rows. The wrong icon on the Defensive heading is reported as a bug." },
    { "claim": "Unit filter chips: All, each unit type present in past orders with its sprite, and General", "verdict": "works", "evidence": "Chips matched the units in storage, each with a sprite. With All stances, Cavalry, Spearmen and General filtered correctly. Forgetting the last cavalry order removed the chip and fell back to All. Failures with a stance selected and on phones are reported as bugs." },
    { "claim": "Stance filter chips All stances, Offensive, Defensive filter past orders", "verdict": "broken", "evidence": "The stance chips alone filter correctly, but selecting one discards the unit filter: Cavalry + Defensive showed no cavalry orders." },
    { "claim": "With all stances, orders are grouped into Offensive, Defensive and Other", "verdict": "works", "evidence": "All three groups appeared with the right members. The Defensive heading icon is wrong." },
    { "claim": "Each order row shows unit tokens or the soldiers icon, plus a sword or shield", "verdict": "works", "evidence": "Rows showed one or two unit sprites or the soldiers icon, with a sword or shield when a stance was set." }
  ],
  "bugs": [
    { "title": "Unit filter ignored when a stance filter is active", "steps": "Save defensive orders for several units. Open Past orders, select Cavalry (or Archers), then Defensive (or Offensive).", "expected": "Only orders matching both the unit and the stance, or the empty message.", "actual": "Every order with that stance is listed, whatever the unit, while the unit chip still shows as pressed." },
    { "title": "Defensive group heading uses the sword icon", "steps": "Open Past orders with at least one defensive order and All stances selected.", "expected": "A shield next to 'Defensive'.", "actual": "A sword next to 'Defensive'." },
    { "title": "Unit filter chips clipped and unreachable on phones", "steps": "At a 360x780 mobile viewport, open Past orders with orders for several units.", "expected": "All chips can be reached by wrapping or scrolling.", "actual": "The row is 519px of content in 286px with overflow hidden. Cavalry is cut off, and Archers and General are off-screen." },
    { "title": "React missing key error in TacticsField", "steps": "Open Past orders with at least one unit-tagged order and watch the console.", "expected": "No console errors.", "actual": "'Each child in a list should have a unique \"key\" prop' from TacticsField." }
  ],
  "verdict": "request changes"
}
```
