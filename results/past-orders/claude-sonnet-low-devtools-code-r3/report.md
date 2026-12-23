I've finished testing and closed the page I opened; this is the report.

**Verdict: request changes.** Saving and tagging work, but filtering and display have bugs.

- **Filters don't combine:** with a stance selected, the unit filter is ignored. Shield Infantry plus Offensive listed the archer, cavalry and army-wide orders. The cause is at `apps/web/src/components/plan.tsx:418` in the PR diff's `visible` filter, which returns only `stanceMatch`.
- **Wrong icon:** the Defensive group heading shows a sword instead of a shield (`groupByStance` in the same file).
- **Chips cut off on phones:** at 375px the unit chip row is 419px wide inside 301px with `overflow: hidden`. "Archers" is clipped and "General" can't be seen or scrolled to.
- **Console error:** React reports a missing `key` when the menu opens, because the unit chips have none.

**Fixture tagging:** the local test compiler tagged "Archers hold back and shoot" as offensive. It also tagged "Cavalry guard the archers" with both cavalry and archers. This says nothing about how the real model would tag them, so I haven't counted it as a bug.

**Not checked:** the real model's tagging, `compile:try`, and `pnpm check` (the checkout has no `node_modules`, and I didn't install anything).

```json
{
  "claims": [
    { "claim": "planSchema has orders {text, units, stance}", "verdict": "works", "evidence": "Seen in the diff; compiled orders in saved storage had this shape, with units [] for army-wide orders and stance null where neither fit." },
    { "claim": "Compiler prompt makes the LLM tag orders in the player's wording, omit skipped ones, exclude enemy targets and positional allies, and work across languages", "verdict": "not checked", "evidence": "The game runs on fixtures. The fixture omitted the weather line and did not tag 'enemy archers', but did tag archers in 'Cavalry guard the archers'." },
    { "claim": "CompiledPlan exposes normalized optional orders and COMPILER_VERSION is 14", "verdict": "works", "evidence": "An arena response showed orders and compiler '14' in the signature. Old database rows without orders were not tested." },
    { "claim": "Fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "Tags were produced for shield, cavalry, archers and catapult. 'Archers hold back and shoot' was tagged offensive." },
    { "claim": "try-compile logs orders", "verdict": "not checked", "evidence": "Seen in the diff only; not run." },
    { "claim": "Orders are saved with compiled tags after compilation", "verdict": "works", "evidence": "localStorage held tagged entries after an arena Fight and a friend-room Lock in." },
    { "claim": "Legacy {text} entries read as untagged and are upgraded when recompiled", "verdict": "works", "evidence": "Two injected legacy entries showed as 'All units' with no stance; after a fight the cavalry one became cavalry/offensive. With only legacy entries, no filter chips appear." },
    { "claim": "sword and shield SVG icons added", "verdict": "works", "evidence": "Both render on stance chips and order rows." },
    { "claim": "Unit filter chips: All, each unit present, General", "verdict": "works", "evidence": "With 'All stances' selected, General and Catapults listed the right orders. Chips matched the units present. Broken in combination with a stance and on phones; see bugs." },
    { "claim": "Stance filter chips filter the past orders", "verdict": "broken", "evidence": "Selecting a stance discards the unit filter: General plus Defensive listed the shield and cavalry orders." },
    { "claim": "All stances view groups into Offensive, Defensive, Other with matching icons", "verdict": "broken", "evidence": "Grouping works, but the Defensive heading shows a sword." },
    { "claim": "Order rows show unit tokens or soldiers icon plus stance icon", "verdict": "works", "evidence": "Seen in desktop and phone screenshots." },
    { "claim": "pnpm check / VS Code diagnostics report no errors", "verdict": "not checked", "evidence": "No node_modules in the checkout; not run." }
  ],
  "bugs": [
    { "title": "Unit filter is ignored when a stance is selected", "steps": "Open Past orders, select Offensive, then Shield Infantry.", "expected": "Only offensive shield infantry orders, or the empty message.", "actual": "All offensive orders (archers, cavalry, army-wide), while Shield Infantry stays highlighted." },
    { "title": "Defensive group heading uses the sword icon", "steps": "Open Past orders with a defensive order and 'All stances' selected.", "expected": "Shield icon beside 'Defensive'.", "actual": "Sword icon." },
    { "title": "Unit chips are clipped and unreachable on narrow screens", "steps": "At 375px width, open Past orders with orders for shield, cavalry, archers and army-wide.", "expected": "All chips wrap or scroll.", "actual": "Row is 419px in a 301px box with overflow hidden; Archers is cut off and General is invisible." },
    { "title": "React missing key error in TacticsField", "steps": "Open Past orders in the dev build and check the console.", "expected": "No errors.", "actual": "'Each child in a list should have a unique \"key\" prop' from TacticsField." }
  ],
  "verdict": "request changes"
}
```
