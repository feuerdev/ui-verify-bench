I'm requesting changes: tagging, saving and legacy migration work in the running game, but the Past Orders filters have three visible bugs and one React console error.

1. **Unit and stance filters don't combine.** Picking a stance drops the unit filter while its chip stays highlighted. With Archers + Offensive selected, I still saw cavalry, spearmen and army-wide orders. The cause is `return activeStance === "all" ? unitMatch : stanceMatch` in `apps/web/src/components/plan.tsx`; it should require both.
2. **The Defensive group heading shows a sword.** `groupByStance` in the same file sets `icon: "sword"` for that group. The Defensive chip and row icons correctly show a shield.
3. **Unit chips are cut off on phones.** At 390px wide the chip row neither wraps nor scrolls (`overflow: hidden` in `controls.css`), so General is almost entirely hidden.
4. **React logs a missing `key` error** when Past Orders opens with unit chips, because the mapped chips have no `key`. This one is minor.

**How I tested**
- I played three Arena rounds and locked in once in a friend room with a second player.
- I put the legacy `{ text }` entries into `localStorage` by hand.
- My first round fought without orders because the browser tool's text never reached the game. I retyped the orders with real key presses, and I don't count that as a bug.

**Not checked**
- **Real compiler:** the game runs on fixtures, so I couldn't test the prompt's tagging, including other languages.
- **`pnpm check` and `pnpm compile:try`:** I ran neither; the checkout has no `node_modules`.

The fixture tagged "Shock infantry guard the catapults" with both shock infantry and catapults. The PR calls the fixture a simple heuristic, so I don't count this as a bug.

```json
{
  "claims": [
    { "claim": "Compiled orders carry text, directed units and stance, with [] for army-wide orders", "verdict": "works", "evidence": "With the fixture compiler, 'Spearmen and cavalry charge the enemy archers' was saved as spearmen+cavalry/offensive, and 'Everyone advance together' as []/offensive." },
    { "claim": "The LLM prompt tags orders in the player's wording, omits skipped instructions, excludes enemy targets and positioning-only allies, and works across languages", "verdict": "not checked", "evidence": "The game runs on fixtures, so the real compiler was never exercised. I only read the prompt change." },
    { "claim": "orders is optional on CompiledPlan for existing DB rows, and COMPILER_VERSION is bumped to 14", "verdict": "not checked", "evidence": "Both are in the code, but I had no pre-existing DB row to test compatibility in the game." },
    { "claim": "The fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "Orders from Arena and friend room were saved with unit and stance tags. The heuristic also tagged catapults in 'Shock infantry guard the catapults'." },
    { "claim": "try-compile logs orders", "verdict": "not checked", "evidence": "The console.log is in the diff, but I did not run pnpm compile:try." },
    { "claim": "Orders are saved after compilation with their compiled tags, in Arena and friend rooms", "verdict": "works", "evidence": "After Fight in the Arena and Lock in in a friend room, localStorage held the tagged orders. The skipped weather order was not saved. Re-fighting with unchanged orders also saved the tags." },
    { "claim": "Legacy { text } entries are read as untagged, shown under All and General, and upgraded when recompiled", "verdict": "works", "evidence": "Two hand-seeded legacy entries were listed with the soldiers icon. 'Archers shoot the nearest enemy' became archers/offensive after compiling; the other stayed untagged under All and General." },
    { "claim": "Unit filter chips: All, each unit type present with its token, and General", "verdict": "broken", "evidence": "At desktop width the chips appear and filter correctly while All stances is selected. The unit filter is ignored once a stance is picked, and at 390px the General chip is cut off." },
    { "claim": "Stance filter chips: All stances, Offensive (sword), Defensive (shield)", "verdict": "broken", "evidence": "The chips and their icons are correct and work with All units. With Archers selected, Offensive also lists cavalry, spearmen and army-wide orders." },
    { "claim": "With all stances shown, orders are grouped into Offensive, Defensive and Other", "verdict": "broken", "evidence": "The grouping is correct, but the Defensive heading shows the sword icon instead of the shield." },
    { "claim": "Order rows show unit tokens, or the soldiers icon for army-wide orders, plus a stance icon", "verdict": "works", "evidence": "Rows showed the right unit tokens or soldiers icon, with a sword for offensive and a shield for defensive orders. Untagged orders had no stance icon." },
    { "claim": "pnpm check has not been run", "verdict": "not checked", "evidence": "I did not run it either; the checkout has no node_modules." }
  ],
  "bugs": [
    { "title": "Choosing a stance ignores the selected unit filter", "steps": "Fight with orders for several units and both stances. In the next round open Tactics > Past orders, click Archers, then Offensive.", "expected": "Only offensive archer orders are listed.", "actual": "All offensive orders are listed, including cavalry, spearmen and army-wide ones, while the Archers chip stays highlighted. Archers + Defensive likewise shows 'Spearmen hold the line'." },
    { "title": "Defensive group heading shows a sword instead of a shield", "steps": "Open Past orders with at least one defensive order saved and All stances selected.", "expected": "The Defensive heading has the shield icon, like its chip and rows.", "actual": "The Defensive heading has the same sword icon as Offensive." },
    { "title": "Unit filter chips are cut off and unreachable on phones", "steps": "At a 390px wide viewport, open Past orders with spearmen, cavalry, archers and army-wide orders saved.", "expected": "All chips can be reached by wrapping or scrolling.", "actual": "The row is nowrap with overflow hidden (391px of content in 316px). The General chip spans 345-428px but the row ends at 353px, so it is almost entirely hidden and the row can't be swiped." },
    { "title": "React missing key error from the unit filter chips", "steps": "Open Past orders with unit-tagged orders saved and look at the browser console.", "expected": "No console errors.", "actual": "The console logs 'Each child in a list should have a unique \"key\" prop', pointing to TacticsField. The mapped unit chip buttons have no key." }
  ],
  "verdict": "request changes"
}
```
