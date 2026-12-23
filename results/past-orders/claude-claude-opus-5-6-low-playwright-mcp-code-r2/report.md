**Request changes.** Tagging, saving and the upgrade of old entries work, but the Past Orders menu has three visible bugs and one console error.

**Bugs**
1. **Unit and stance filters don't combine.** Once you pick Offensive or Defensive, the unit filter is ignored, though its chip still looks selected. The cause is the last line of the `visible` filter in `apps/web/src/components/plan.tsx`, which returns only one of the two matches.
2. **The Defensive heading shows a sword.** `groupByStance` in the same file passes `"sword"` for that group. The order rows and the filter chip correctly show a shield.
3. **Unit chips are cut off on phones.** At 390px wide, the chips need 519px but have 316px. The row neither wraps nor scrolls (`overflow: hidden` in `controls.css`), so Cavalry is cut off and Archers and General are out of view.
4. **React logs a missing `key` error** when Past orders opens, because the unit chips have no `key`.

**What I tested:** one arena round, a friend duel up to locking in, the filters, adding and forgetting orders, and old saved entries.

**Not checked**
- **Real compiler tagging:** the game runs on fixtures, so I couldn't test the new prompt, other languages or the enemy and ally exclusions. The fixture did tag archers as directed in "Spearmen and shields guard the archers.", but that comes from its simple heuristic.
- **Older server data:** I didn't test plans already stored in the database without `orders`.
- **`pnpm check` and `pnpm compile:try`:** I didn't run either; dependencies aren't installed in the checkout.

I closed the browser. The test run and duel remain in the local game, and Playwright saved its screenshots and logs in the agent folder.

```json
{
  "claims": [
    { "claim": "Orders are tagged with units and stance at compile time (fixture adapter)", "verdict": "works", "evidence": "After Fight, 'Shields hold the line.' was stored as shield/defensive, 'Cavalry charge the enemy archers.' as cavalry/offensive, 'Everyone attack!' as []/offensive and 'Make it nice.' as []/null. The skipped weather line was omitted." },
    { "claim": "The real LLM prompt tags orders in the player's wording, excludes enemy targets and positional allies, and works across languages", "verdict": "not checked", "evidence": "The game runs on the fixture compiler. I only read the prompt change in the diff." },
    { "claim": "orders is optional on CompiledPlan for existing DB rows, and COMPILER_VERSION is bumped to 14", "verdict": "not checked", "evidence": "Both are in the diff, but I had no old database rows to test in the game." },
    { "claim": "Orders are saved right after compilation with compiled.orders, in the arena and friend duels", "verdict": "works", "evidence": "In the arena, localStorage already held the new orders when read on the compile response. In a friend duel, tagged orders were stored after Lock in." },
    { "claim": "Legacy { text } entries are read as untagged, shown under All and General, and upgraded when recompiled", "verdict": "works", "evidence": "Two seeded legacy entries were listed. 'Old legacy order' appeared under All and General, and 'Shields hold the line.' became shield/defensive after compiling." },
    { "claim": "Unit filter chips: All, each unit type present with its token, and General", "verdict": "broken", "evidence": "On desktop the right chips appear and filter correctly while All stances is selected. They stop having any effect once a stance is selected, and at 390px wide Archers and General are clipped out of view." },
    { "claim": "Stance filter chips: All stances, Offensive (sword), Defensive (shield)", "verdict": "broken", "evidence": "The chips and their icons are correct and work with unit All, but selecting a stance overrides the unit filter: Cavalry + Defensive listed shield, archer and spearmen orders." },
    { "claim": "With all stances shown, orders are grouped into Offensive, Defensive and Other", "verdict": "works", "evidence": "The three groups appeared with the correct orders in each. The Defensive heading has the wrong icon, listed as a bug." },
    { "claim": "Sword and shield icons represent offensive and defensive stance", "verdict": "broken", "evidence": "Rows and chips use the right icons, but the Defensive group heading renders the same sword SVG as the Offensive heading." },
    { "claim": "Order rows show the affected unit tokens, or the soldiers icon for army-wide orders, plus the stance icon", "verdict": "works", "evidence": "Rows showed the matching unit tokens, a soldiers icon for 'Everyone attack!' and a sword or shield. Orders without a stance had no stance icon." },
    { "claim": "pnpm check and pnpm compile:try", "verdict": "not checked", "evidence": "The PR says they were not run. I did not run them either; dependencies are not installed in the checkout." }
  ],
  "bugs": [
    { "title": "Selecting a stance makes the unit filter stop working", "steps": "Save orders for several units and both stances. Open Tactics > Past orders, click Cavalry, then Defensive (or Archers, then Offensive).", "expected": "Only orders matching both filters are listed. Cavalry + Defensive should show 'No past orders match this filter.' when there are none.", "actual": "All orders of that stance are listed for every unit, while the unit chip still looks selected. Archers + Offensive also shows 'Cavalry charge the enemy archers.' and 'Everyone attack!'." },
    { "title": "Defensive group heading shows a sword instead of a shield", "steps": "Open Past orders with at least one defensive order and All stances selected.", "expected": "The Defensive heading has the shield icon, like its chip and rows.", "actual": "The Defensive heading has the same sword icon as the Offensive heading." },
    { "title": "Unit filter chips are cut off and unreachable on phones", "steps": "Save orders for shields, spearmen, cavalry, archers and the whole army. Open Past orders at a 390px wide viewport.", "expected": "Chips wrap or the row scrolls, so every filter can be used.", "actual": "The row is 316px wide with 519px of content and overflow hidden. Cavalry is cut off, and Archers and General are not visible." },
    { "title": "React missing key error from the unit filter chips", "steps": "Open Past orders with unit-tagged orders and look at the browser console.", "expected": "No console errors.", "actual": "'Each child in a list should have a unique \"key\" prop' is logged for TacticsField. The unit chip buttons in presentUnits.map have no key." }
  ],
  "verdict": "request changes"
}
```
