I recommend **requesting changes**. Saving and tagging orders works in both Arena and friend rooms, but the new filter menu has real bugs.

**Bugs, most serious first**
1. **The unit filter is ignored once a stance is picked.** With Shield Infantry and Offensive selected, the list shows "Archers shoot enemy cavalry." The cause is at `apps/web/src/components/plan.tsx`, in the `visible` filter: it returns `stanceMatch` alone instead of `unitMatch && stanceMatch`.
2. **Unit chips are cut off on phones.** At 375 px wide, General is completely off-screen and Archers is partly hidden. The row can't be swiped because of `overflow: hidden` in `controls.css`.
3. **The Defensive heading shows a sword, not a shield** (`groupByStance`).
4. **Opening Past orders logs a React error** about a missing `key`. The unit chips in `presentUnits.map` have none.
5. **The test compiler misses common verb forms** (development only). "Cavalry charges…" and "Cavalry retreats…" get no stance.

**Not checked**
- **Real compiler:** the game runs on fixtures, so I couldn't test the new prompt rule, other languages or `compile:try`.
- **`pnpm check`:** I didn't run it, as the repository has no installed dependencies. From reading the code, I suspect `groupByStance` fails the type check: after `.filter`, `id` and `icon` are likely typed as plain `string`. Run `pnpm typecheck` before merging, even though the PR says the editor showed no errors.

**Testing notes**
- My first two Arena fights went in with empty orders because my tool's form fill didn't register with the page. Typing with the keyboard saved normally, so I haven't counted it as a bug.
- I closed the pages I opened. The test Arena run and friend room are still on the local server, and the repository is unchanged.

```json
{
  "claims": [
    { "claim": "planSchema extended with orders: {text, units, stance}[]", "verdict": "works", "evidence": "The compile response carried an orders field, and saved entries had text, units and stance (null, offensive or defensive)." },
    { "claim": "Compiler prompt tags orders in the player's wording, omits skipped ones, excludes enemy targets and positional allies, works across languages", "verdict": "not checked", "evidence": "The game uses the fixture compiler, so the LLM prompt was never exercised." },
    { "claim": "orders normalized and exposed on CompiledPlan; COMPILER_VERSION bumped to 14", "verdict": "works", "evidence": "The compile response signature showed compiler \"14\" and included orders. Trimming and dedupe edge cases were not exercised." },
    { "claim": "Fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "Tags were produced for all six unit-directed test phrasings that named shields, archers or catapults, and units for cavalry. 'Cavalry charges' and 'Cavalry retreats' got no stance, and 'Shields guard the catapults' also tagged catapults." },
    { "claim": "try-compile CLI logs orders", "verdict": "not checked", "evidence": "compile:try was not run." },
    { "claim": "Orders are saved right after compilation, persisting compiled.orders", "verdict": "works", "evidence": "After Fight (Arena) and Lock in (friend room), localStorage held the tagged orders and the skipped weather line was left out. Saving when the fight request fails was not tested." },
    { "claim": "Legacy {text} entries read as units [] and stance null, shown under All and General, upgraded on recompile", "verdict": "works", "evidence": "Seeded legacy entries appeared with the all-units icon and under General. A legacy 'Cavalry charges the enemy.' gained units [cavalry] after recompiling." },
    { "claim": "Sword and shield SVG icons", "verdict": "works", "evidence": "Both render on stance chips and order rows. The Defensive group heading wrongly uses the sword (listed as a bug)." },
    { "claim": "Unit filter chips: All, each unit type present (with sprite), and General", "verdict": "broken", "evidence": "Chips appear and filter correctly with All stances, but the unit filter is ignored when a stance is selected, and chips are clipped at 375px." },
    { "claim": "Stance filter chips All stances, Offensive, Defensive", "verdict": "works", "evidence": "With the unit filter on All, Offensive and Defensive showed only matching orders." },
    { "claim": "All stances view groups orders into Offensive, Defensive and Other", "verdict": "works", "evidence": "All three groups appeared with the right members. The Defensive heading icon is wrong." },
    { "claim": "Order rows show unit tokens or soldiers icon plus stance icon", "verdict": "works", "evidence": "Rows showed one or two unit tokens, or the soldiers icon for army-wide orders, plus sword or shield where a stance was set." },
    { "claim": "pnpm check (PR says not run; VS Code reported 0 errors)", "verdict": "not checked", "evidence": "No node_modules in the repository. Code reading suggests a possible type error in groupByStance, unverified." }
  ],
  "bugs": [
    { "title": "Unit filter ignored when a stance filter is active", "steps": "Have tagged past orders, open Past orders, select Shield Infantry, then Offensive.", "expected": "Only offensive Shield Infantry orders, or 'No past orders match this filter.'", "actual": "Shows 'Archers shoot enemy cavalry.' Archers, General or Cavalry combined with a stance likewise show every order of that stance." },
    { "title": "Unit filter chips clipped and unreachable on narrow screens", "steps": "Emulate 375x812, have past orders for Shield Infantry, Cavalry, Archers and army-wide, open Past orders.", "expected": "All chips visible or scrollable.", "actual": "The row is 301px wide with 419px of content and overflow hidden. General (x 374-456) is off-screen and Archers is cut off." },
    { "title": "Defensive group heading uses the sword icon", "steps": "Open Past orders with a defensive order and All stances selected.", "expected": "Shield icon beside DEFENSIVE.", "actual": "Sword icon beside DEFENSIVE." },
    { "title": "React missing key error in Past orders", "steps": "Open Past orders with at least one unit-tagged order and watch the console.", "expected": "No console errors.", "actual": "'Each child in a list should have a unique \"key\" prop' from TacticsField." },
    { "title": "Fixture compiler gives no stance to third-person verbs (development only)", "steps": "With the fixture adapter, fight with 'Cavalry charges the enemy.' or 'Cavalry retreats when outnumbered.'", "expected": "Offensive and defensive respectively.", "actual": "Both have stance null and appear under Other." }
  ],
  "verdict": "request changes"
}
```
