I've finished testing and closed the browser; here is the report.

**Verdict: request changes.** Tagging, saving and the legacy upgrade work in both Arena and Friends rooms. The Past Orders menu itself has four bugs:

1. **Unit and stance filters don't combine.** Once a stance is picked, the unit filter is ignored, even though its chip stays selected. `TacticsField` in `plan.tsx` returns `activeStance === "all" ? unitMatch : stanceMatch`; it should require both.
2. **The Defensive group heading shows a sword.** `groupByStance` sets `icon: "sword"` for that group. The chip and the rows correctly show a shield.
3. **Unit chips are cut off on phones.** At 375px wide, "General" is completely hidden and "Archers" is slightly clipped. The row neither wraps nor scrolls, because `controls.css` sets `nowrap` with `overflow: hidden`.
4. **React logs a missing `key` error.** The unit chips in `presentUnits.map` have no `key`. This is minor.

**Not checked**
- **Real compiler:** the game runs on fixtures, so I only read the prompt changes. The fixture tagged "Shields guard the catapults." as both shield and catapult. That is a limit of its simple heuristic and says nothing about the real compiler.
- **`pnpm check`:** dependencies aren't installed in the checkout, so lint, types and tests did not run.
- **`pnpm compile:try`:** not run.

```json
{
  "claims": [
    { "claim": "Compiled orders carry text, units and stance; army-wide orders get no units", "verdict": "works", "evidence": "After a fight with fixtures, localStorage held e.g. 'Spearmen and cavalry charge.' with units [spearmen, cavalry] and stance offensive, 'Everyone attack!' with units [] and offensive, and 'Everyone march north.' with stance null." },
    { "claim": "The compiler prompt makes the LLM tag orders, omit skipped instructions, exclude enemies and allies referenced for position, and work across languages", "verdict": "not checked", "evidence": "The game runs on fixtures. I only read rule 16 and the example in the diff; no real model was used." },
    { "claim": "orders is optional on CompiledPlan for existing DB rows, and COMPILER_VERSION is bumped to 14", "verdict": "not checked", "evidence": "Both are present in the code, but I had no pre-existing DB row to test in the game." },
    { "claim": "The fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "Orders written in the Arena and in a Friends room were saved with unit and stance tags. 'Archers stay behind the spearmen.' was tagged archers only, and 'Cavalry flank their archers.' cavalry only." },
    { "claim": "try-compile logs orders", "verdict": "not checked", "evidence": "The log line is in the diff; the CLI was not run." },
    { "claim": "Orders are remembered after compilation with their compiled tags, in Arena and PlanScreen", "verdict": "works", "evidence": "Tagged orders were in localStorage after Fight in the Arena and after Lock in in a Friends room, where no battle had started. The skipped 'Use the weather.' line was not saved." },
    { "claim": "Legacy {text} entries are read as untagged, shown under All and General, and upgraded when recompiled", "verdict": "works", "evidence": "Two seeded legacy entries were listed with the All units icon. 'Old legacy order' appeared under All and General. 'Archers shoot the nearest enemy.' became archers/offensive after a fight." },
    { "claim": "Unit filter chips: All, each unit present with its sprite, and General", "verdict": "broken", "evidence": "The chips and sprites appear, and filtering works while All stances is selected. The unit filter is ignored once a stance is selected, and at 375px the General chip is hidden and unreachable." },
    { "claim": "Stance filter chips All stances, Offensive (sword) and Defensive (shield)", "verdict": "broken", "evidence": "The chips and icons are correct and work with unit All. With a unit selected, choosing a stance shows orders for every unit." },
    { "claim": "Viewing all stances groups orders into Offensive, Defensive and Other", "verdict": "works", "evidence": "All three headings appeared with the correct orders under each. The Defensive heading has the wrong icon, reported as a bug." },
    { "claim": "Sword and shield icons mark offensive and defensive", "verdict": "broken", "evidence": "Rows and chips use the right icons, but the Defensive group heading renders the same sword SVG as the Offensive heading." },
    { "claim": "Order rows show the unit token(s), or the soldiers icon for army-wide orders, plus the stance icon", "verdict": "works", "evidence": "The 'Spearmen and cavalry charge.' row showed both tokens and a sword, 'Everyone attack!' the soldiers icon and a sword, and 'Spearmen hold the line.' a spearmen token and a shield." },
    { "claim": "pnpm check passes (the PR says it was not run)", "verdict": "not checked", "evidence": "node_modules is not installed in the checkout, so lint, typecheck and tests could not run." }
  ],
  "bugs": [
    { "title": "Unit filter is ignored when a stance filter is active", "steps": "Fight with orders for several units and both stances. In the next round open Tactics > Past orders, click Spearmen, then Defensive.", "expected": "Only defensive spearmen orders: 'Spearmen hold the line.'", "actual": "'Archers stay behind the spearmen.' is listed too. Every unit plus stance combination shows all orders of that stance, while the unit chip stays selected." },
    { "title": "Defensive group heading shows a sword instead of a shield", "steps": "Open Past orders with at least one defensive order and All stances selected. Look at the Defensive heading.", "expected": "A shield icon, as on the Defensive chip and rows.", "actual": "The heading shows the sword icon, identical to the Offensive heading." },
    { "title": "Unit filter chips are cut off and unreachable on narrow screens", "steps": "With past orders for spearmen, cavalry, archers and the whole army, open Past orders at a 375px wide viewport.", "expected": "All chips can be reached by wrapping or scrolling.", "actual": "The row is 301px wide with 391px of content and overflow hidden. General is completely hidden and Archers is clipped, with no wrapping or scrollbar." },
    { "title": "React missing key error from the unit filter chips", "steps": "Open Past orders, write orders that name units, click Fight, and watch the browser console.", "expected": "No React errors.", "actual": "The console logs 'Each child in a list should have a unique \"key\" prop ... It was passed a child from TacticsField.' The buttons in presentUnits.map have no key." }
  ],
  "verdict": "request changes"
}
```
