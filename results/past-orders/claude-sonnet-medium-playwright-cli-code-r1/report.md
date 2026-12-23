**Request changes.** Tagging and saving orders worked in the game, but filtering and layout have bugs.

1. **Stance filter drops the unit filter.** With Archers and Offensive selected, the list shows the Cavalry and "Everyone" orders. The cause is `return activeStance === "all" ? unitMatch : stanceMatch;` in `apps/web/src/components/plan.tsx`, which should require both matches.
2. **Wrong icon on the Defensive heading.** It shows a sword, because `groupByStance` sets `icon: "sword"` for that group.
3. **Filter chips are cut off on phones.** At 390px wide, "General" is completely off screen and "Archers" is partly cut. The new CSS under 600px uses `nowrap` with `overflow: hidden`, so you can't swipe to them.
4. **React console error (minor).** Opening Past Orders logs a missing `key` warning, from the unit chips in `presentUnits.map`.

All tagging results come from the fixture compiler, so they say nothing about how well a real model follows the new prompt rule. I did not run `pnpm check`, the tests or `pnpm compile:try`.

Testing left an arena run, a friend room (name "Tester") and some past orders in that browser session's game. I also left screenshots and two small scripts in the `agent` folder. I edited nothing in the repository, and the browser is closed.

```json
{
  "claims": [
    { "claim": "planSchema has orders {text, units, stance}; units lists only directed allied types ([] for army-wide)", "verdict": "works", "evidence": "With the fixture compiler, saved entries had text, units and stance: 'Everyone attack!' had [], and 'Cavalry charge the enemy archers.' had ['cavalry'] only." },
    { "claim": "Compiler prompt makes the LLM tag orders in the player's wording, omit skipped ones, exclude enemy targets and position-only allies, across languages", "verdict": "not checked", "evidence": "The game runs on fixtures, so no real model was called. I only read the prompt change." },
    { "claim": "orders is normalized and exposed on CompiledPlan, optional for old DB rows; COMPILER_VERSION is 14", "verdict": "not checked", "evidence": "Orders reached the client after compiling. The version bump and the handling of old DB rows were only seen in code or not exercised." },
    { "claim": "Fixture compiler produces unit and stance tags", "verdict": "works", "evidence": "Shield, spearmen, cavalry, archers and catapult orders were tagged with offensive, defensive or null stances." },
    { "claim": "try-compile logs orders", "verdict": "not checked", "evidence": "CLI not run." },
    { "claim": "Orders are saved right after compilation, with compiled tags", "verdict": "works", "evidence": "With the arena fight request forced to return 500, the tagged orders were still saved after a successful compile. A later fight with no recompile re-added a forgotten order with its tags. A friend-room 'Lock in' also saved tagged orders. The skipped weather line was not saved." },
    { "claim": "Legacy {text} entries are read as units [] / stance null, shown under All and General, and upgraded when recompiled", "verdict": "works", "evidence": "A seeded legacy entry appeared under All and General, in Other. A seeded legacy 'Cavalry charge the enemy archers.' gained cavalry/offensive after compiling." },
    { "claim": "Sword and shield SVG icons added", "verdict": "works", "evidence": "Both render on the stance chips and order rows. The wrong icon on the Defensive heading is listed as a bug." },
    { "claim": "Unit filter chips: All, each unit type present (with sprite), and General", "verdict": "broken", "evidence": "With 'All stances' the chips filter correctly, but with Offensive or Defensive selected the unit chip has no effect. At 390px the General chip is off screen." },
    { "claim": "Stance filter chips and grouping into Offensive, Defensive, Other", "verdict": "broken", "evidence": "Grouping and stance-only filtering work, but choosing a stance discards the unit filter and the Defensive heading shows a sword instead of a shield." },
    { "claim": "Order rows show unit tokens (or soldiers icon) plus a sword/shield stance icon", "verdict": "works", "evidence": "Rows showed unit sprites or the soldiers icon, with sword or shield; untagged stances had no stance icon." },
    { "claim": "pnpm check / type diagnostics pass", "verdict": "not checked", "evidence": "Not run." }
  ],
  "bugs": [
    { "title": "Unit filter is ignored when a stance filter is selected", "steps": "Save orders for several units, open Past orders, select Archers, then Offensive.", "expected": "Only offensive Archers orders, or the empty-filter message.", "actual": "All offensive orders are listed ('Cavalry charge the enemy archers.', 'Everyone attack!') while Archers is the selected unit." },
    { "title": "Defensive group heading uses the sword icon", "steps": "Open Past orders with a defensive order and 'All stances' selected.", "expected": "Shield icon next to 'Defensive'.", "actual": "Sword icon next to 'Defensive'." },
    { "title": "Filter chips are clipped and unreachable on narrow screens", "steps": "Set the viewport to 390x844 and open Past orders with Shield, Cavalry, Archers and army-wide orders.", "expected": "All chips visible, by wrapping or scrolling.", "actual": "The row is 419px of content in 316px with overflow hidden; General is fully off screen and Archers is partly cut." },
    { "title": "Missing React key on unit filter chips", "steps": "Open Past orders in the dev build and check the console.", "expected": "No errors.", "actual": "'Each child in a list should have a unique \"key\" prop' error from TacticsField." }
  ],
  "verdict": "request changes"
}
```
