**Request changes.** Tagging, saving and the legacy migration worked in the game, but I found four bugs, two of which break the new filtering.

1. **The stance filter ignores the unit filter** (`apps/web/src/components/plan.tsx`, the `visible` filter). With Cavalry and Defensive both pressed, the list showed the Shield Infantry and Archers orders and no cavalry order.
2. **Unit chips are cut off on phones** (`apps/web/src/styles/controls.css`, the `width < 600px` block). At 375px wide, General is completely hidden and Archers is partly hidden, and the row can't be scrolled by touch.
3. **The Defensive group heading shows a sword** instead of a shield (`groupByStance`).
4. **React logs a missing `key` error** when the panel renders, because the unit chips have no `key`.

I tested an arena fight and a friend-room lock-in on the fixture compiler, so nothing here says how the real model tags orders. I did not run `pnpm check` or `pnpm compile:try`.

I closed the page I opened. The test data is still there: an arena run at round 2, a locked-in room (`2ZYXM35T`), and test past orders in the browser's `localStorage`, including a seeded "Legacy: march forward" entry.

```json
{
  "claims": [
    { "claim": "planSchema is extended with orders {text, units, stance}; units list only directed allied types, [] for army-wide, stance offensive/defensive/null", "verdict": "works", "evidence": "With the fixture compiler, saved entries had this shape: 'Cavalry charge their archers' gave [cavalry]/offensive, 'Everyone attack the nearest enemy' gave []/offensive, 'Cavalry sings a song' gave [cavalry]/null." },
    { "claim": "Compiler prompt (rule 16) makes the LLM tag orders in the player's wording, omit skipped ones, exclude enemy targets, and work across languages", "verdict": "not checked", "evidence": "The game runs on fixtures, so the real model was never called. I only read the prompt change." },
    { "claim": "orders is normalized and exposed on CompiledPlan, optional for existing DB rows", "verdict": "not checked", "evidence": "Orders reached the client after compiling. I did not test an old DB row, duplicate orders or normalization of unusual model output." },
    { "claim": "COMPILER_VERSION bumped to 14", "verdict": "not checked", "evidence": "Seen in the diff only; its effect was not observable in the game." },
    { "claim": "Fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "Shield, cavalry, archers and spearmen orders were tagged, and the 'weather' line was left out." },
    { "claim": "try-compile CLI logs orders", "verdict": "not checked", "evidence": "CLI not run." },
    { "claim": "rememberOrders runs right after prepare() and persists compiled.orders (arena and room screens)", "verdict": "works", "evidence": "localStorage held the tagged entries after an arena Fight and after a room Lock in. The case where the fight itself fails was not tested." },
    { "claim": "Legacy {text} entries are read as units [] / stance null, shown under All and General, and upgraded when recompiled", "verdict": "works", "evidence": "Seeded 'Legacy: march forward' appeared under All and General. Seeded 'Cavalry charge their archers' became [cavalry]/offensive after a fight." },
    { "claim": "Sword and shield SVG icons added", "verdict": "works", "evidence": "Both rendered on the stance chips and order rows. The Defensive group heading uses the wrong one (see bugs)." },
    { "claim": "Unit filter chips: All, each unit type present in past orders with its token, and General", "verdict": "broken", "evidence": "At desktop width with stance on All stances, the chips filtered correctly. At 375px General is hidden and unreachable, and the unit filter is ignored once a stance is selected." },
    { "claim": "Stance filter chips and grouping into Offensive, Defensive and Other", "verdict": "broken", "evidence": "Grouping and single stance filtering worked with unit on All. Combined with a unit chip, the unit was ignored, and the Defensive heading has a sword." },
    { "claim": "Order rows show unit token(s) or the soldiers icon, plus the stance icon", "verdict": "works", "evidence": "Rows showed the cavalry, shield and archer tokens, the soldiers icon for army-wide orders, and sword or shield. No row with several units was tested." },
    { "claim": "pnpm check passes (PR says not run)", "verdict": "not checked", "evidence": "Not run." }
  ],
  "bugs": [
    { "title": "Stance filter discards the selected unit filter", "steps": "Have past orders for several units with stances. Open Past orders, press Cavalry, then Defensive.", "expected": "Only defensive cavalry orders, or 'No past orders match this filter.'", "actual": "Both chips show as pressed, but the list is 'Shield infantry hold the line' and 'Archers kite'. Archers + Offensive and General + Defensive also ignore the unit." },
    { "title": "Unit filter chips clipped and unreachable on narrow screens", "steps": "Open Past orders at 375px width with Shield Infantry, Cavalry, Archers and army-wide orders saved.", "expected": "All chips visible, by wrapping or scrolling.", "actual": "The row is 301px wide with 419px of content and overflow hidden. General starts past the right edge and Archers is cut off." },
    { "title": "Defensive group heading uses the sword icon", "steps": "Open Past orders with All stances and at least one defensive order.", "expected": "A shield next to 'DEFENSIVE'.", "actual": "A blue sword, while the rows under it show shields." },
    { "title": "React missing key error in TacticsField", "steps": "Open Past orders with unit-tagged orders and watch the console (dev build).", "expected": "No console errors.", "actual": "'Each child in a list should have a unique \"key\" prop ... passed a child from TacticsField.'" }
  ],
  "verdict": "request changes"
}
```
