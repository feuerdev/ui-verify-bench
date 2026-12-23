I'm requesting changes: saving and tagging orders works, but the Past Orders panel has four bugs. I played two arena rounds and one friend duel from two separate browser sessions, and closed all the pages afterwards.

**Bugs**
1. **The stance filter cancels the unit filter.** With "Cavalry" and "Offensive" both selected, the list shows every offensive order, including those for archers, shields and the whole army. In `TacticsField` (`plan.tsx`), the filter returns `activeStance === "all" ? unitMatch : stanceMatch`, so the two are never combined.
2. **The "Defensive" group heading shows a sword.** The Defensive chip and the order rows correctly show a shield. `groupByStance` sets `icon: "sword"` for that group.
3. **On phones, some unit filters can't be reached.** At 375px wide, "Archers" is cut off and "General" is completely hidden. The row uses `overflow: hidden` with no wrapping, and a mouse wheel did not scroll it.
4. **React logs a missing `key` error.** The unit chips are rendered without a `key`. This is minor.

**What works**
- Orders are saved with their tags after compiling, in both the arena and friend rooms.
- Orders in the old format load correctly and gain tags when recompiled.
- Each filter works on its own, and so do adding, forgetting and reloading.

**Not checked**
- **Real compiler:** the game runs on fixtures, so I could not test the new prompt rule or real tagging in other languages. The fixture tagged "Shields guard the archers" as both shield and archers. The prompt says allies mentioned only for position should be left out, so check that case with the real model.
- **`pnpm check` and `pnpm compile:try`:** I did not run either. The checkout has no `node_modules`, and I was asked not to change files.

```json
{
  "claims": [
    { "claim": "Compiled plans carry orders tagged with text, units and stance; army-wide orders get []", "verdict": "works", "evidence": "With the fixture compiler, after Fight the stored entries had correct tags, e.g. 'Shields and spearmen advance together' -> [shield, spearmen], offensive; 'Everyone attack at once' -> [], offensive; 'Shields sing a song' -> [shield], null." },
    { "claim": "Compiler prompt makes the LLM tag orders in the player's wording, omit skipped instructions, exclude enemy targets and referenced allies, and work across languages", "verdict": "not checked", "evidence": "The game runs on the fixture compiler, so the real model was never called. I only read the prompt change in the diff." },
    { "claim": "Fixture adapter produces unit and stance tags with a simple heuristic", "verdict": "works", "evidence": "Orders were tagged in arena and friend battles, enemy targets were excluded ('Cavalry flank the enemy archers' -> [cavalry]), and the skipped weather line was not saved. The heuristic is rough: 'Shields guard the archers' was tagged [shield, archers]." },
    { "claim": "COMPILER_VERSION bumped to 14 and orders optional for existing DB rows", "verdict": "not checked", "evidence": "Seen in the code only. No plan compiled before the change was available in the game." },
    { "claim": "try-compile logs orders", "verdict": "not checked", "evidence": "The console.log is in the diff, but compile:try was not run." },
    { "claim": "Orders are remembered after compilation in the arena (RunStage)", "verdict": "works", "evidence": "In rounds 1 and 2, tactics, compile and fight requests were sent, and localStorage then held the new tagged orders." },
    { "claim": "Orders are remembered after compilation in PlanScreen (friend rooms)", "verdict": "works", "evidence": "In a duel between two browser sessions, both players' orders were stored with units and stance after Lock in." },
    { "claim": "Legacy { text } entries are read as untagged, shown under All and General, and upgraded when recompiled", "verdict": "works", "evidence": "Two seeded legacy entries were listed with the soldiers icon. 'Old legacy order' appeared under All and General. 'Archers shoot the nearest enemy' became [archers], offensive after compiling." },
    { "claim": "Unit filter chips: All, each unit type present with its token, and General", "verdict": "broken", "evidence": "On desktop the chips appear and filter correctly while All stances is selected. The unit filter is ignored once a stance is chosen, and at 375px Archers is clipped and General is unreachable." },
    { "claim": "Stance filter chips: All stances, Offensive (sword), Defensive (shield)", "verdict": "broken", "evidence": "Chips and icons are right and work with unit All, but choosing a stance overrides the selected unit: Cavalry + Offensive lists all four offensive orders." },
    { "claim": "With all stances shown, orders are grouped into Offensive, Defensive and Other", "verdict": "works", "evidence": "The three groups appeared with the correct orders in each. The Defensive heading has the wrong icon, reported as a bug." },
    { "claim": "Order rows show unit tokens (or the soldiers icon) plus a sword/shield stance icon", "verdict": "works", "evidence": "Rows showed the unit tokens, both tokens for a two-unit order, the soldiers icon for army-wide orders, a sword for offensive and a shield for defensive." },
    { "claim": "pnpm check (the PR states it was not run)", "verdict": "not checked", "evidence": "The checkout has no node_modules and the task was read only, so lint, typecheck and tests were not run." }
  ],
  "bugs": [
    { "title": "Choosing a stance filter ignores the selected unit filter", "steps": "Fight once with orders for several units, e.g. 'Archers shoot the nearest enemy', 'Cavalry flank the enemy archers', 'Everyone attack at once'. In the next round open Tactics > Past orders, click Cavalry, then Offensive.", "expected": "Only offensive cavalry orders are listed.", "actual": "Both chips are pressed, but all offensive orders are listed, including archers, shield/spearmen and army-wide ones. The same happens for every unit and for General, with Offensive or Defensive." },
    { "title": "Defensive group heading shows a sword instead of a shield", "steps": "Save at least one defensive order, then open Past orders with All stances selected and look at the Defensive heading.", "expected": "A shield icon, matching the Defensive chip and rows.", "actual": "The Defensive heading shows the same sword icon as the Offensive heading." },
    { "title": "Unit filter chips are cut off and unreachable on phone widths", "steps": "Save orders for shields, spearmen, archers and the whole army. Set the viewport to 375px wide and open Tactics > Past orders.", "expected": "All unit chips can be reached by wrapping or scrolling.", "actual": "The row is 301px wide with 435px of content and overflow hidden. Archers is clipped, General is fully hidden, and a mouse wheel does not scroll the row." },
    { "title": "React missing key error from the unit filter chips", "steps": "Open Past orders with at least one unit-tagged order and check the browser console.", "expected": "No React errors.", "actual": "Console error: 'Each child in a list should have a unique \"key\" prop', reported for a child from TacticsField. The buttons in presentUnits.map have no key." }
  ],
  "verdict": "request changes"
}
```
