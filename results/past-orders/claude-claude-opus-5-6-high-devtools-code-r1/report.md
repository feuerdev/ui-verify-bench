**Request changes.** Tagging, saving, the legacy upgrade and the row icons work. The filters and group headings have three visible bugs, and opening the panel logs a React error.

**Bugs**
1. **Picking a stance ignores the unit filter.** With Cavalry and Defensive both highlighted, the list shows archer, spearmen and army-wide orders. The cause is the last line of the `visible` filter in `apps/web/src/components/plan.tsx`, which returns only `stanceMatch` once a stance is active.
2. **The Defensive group heading shows a sword.** `groupByStance` sets `icon: "sword"` for that group. The Defensive chip and the order rows correctly show a shield.
3. **Unit chips are cut off on phones.** At 390 px wide, Catapults is almost entirely clipped and General is completely hidden. The row can't be swiped, because `controls.css` sets `nowrap` with `overflow: hidden` below 600 px.
4. **React logs a missing-key error** when the panel opens with unit chips. The chips in `presentUnits.map` have no `key`.

**Also checked, no problems found**
- Adding and forgetting orders works, and the filter falls back to All when its last matching order is forgotten.
- Locking in and starting a duel in Friends works.
- Compiling in the Lab and the tutorial still works.

**Worth knowing**
- The fixture compiler tags "Spearmen guard the catapults" as both Spearmen and Catapults. The PR says allies who are only mentioned shouldn't be tagged. This is the fixture's simple word matching, so it says nothing about the real compiler, and I didn't count it as a bug.
- If a player has only legacy orders, no filter chips appear until a tagged order is saved.

**Not checked**
- The real compiler's tagging, including other languages and phrasings, because the game runs on fixtures.
- `pnpm check` and `pnpm compile:try`, because dependencies aren't installed in the checkout and the task was read-only.
- Loading old database rows that have no `orders`.

```json
{
  "claims": [
    { "claim": "Compiled plans carry orders with text, units and stance; army-wide orders get [] and unclear stance is null", "verdict": "works", "evidence": "After Fight, 'Cavalry charge the enemy archers' was saved as cavalry/offensive, 'Everyone advance' as []/offensive and 'Cavalry eat lunch' as cavalry/null. The game's own /api/arena response contained compiled.orders in the same shape." },
    { "claim": "The updated prompt makes the LLM tag orders in the player's wording, omit skipped instructions, exclude enemy targets and merely referenced allies, and work across languages", "verdict": "not checked", "evidence": "The game runs on the fixture compiler. I only read the prompt change in the diff." },
    { "claim": "COMPILER_VERSION is bumped to 14", "verdict": "works", "evidence": "The compiled signature in the game's /api/arena response contained \"compiler\":\"14\"." },
    { "claim": "orders is optional for backwards compatibility with existing DB rows", "verdict": "not checked", "evidence": "No pre-PR database rows were available. The type is optional in the code." },
    { "claim": "The fixture adapter produces unit and stance tags with a simple heuristic", "verdict": "works", "evidence": "Orders fought in the Arena and Friends came back with unit and stance tags, and the weather line was omitted. The heuristic also tagged Catapults for 'Spearmen guard the catapults'." },
    { "claim": "try-compile logs orders", "verdict": "not checked", "evidence": "The CLI was not run because dependencies are not installed in the checkout. The log line is present in the diff." },
    { "claim": "Orders are remembered right after prepare() completes, using compiled.orders", "verdict": "works", "evidence": "With the fight request blocked in the browser after a successful compile, the tagged orders were already in localStorage. Lock in in a Friends room also saved tagged orders." },
    { "claim": "Legacy {text} entries are read as untagged and shown under All and General", "verdict": "works", "evidence": "Seeded legacy entries rendered with the soldiers icon. 'Old legacy order' appeared under All and under General once chips were present. With only legacy entries, no filter chips are shown." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "works", "evidence": "The seeded legacy entry 'Cavalry charge the enemy archers' became units [cavalry], stance offensive after the fight, with no duplicate." },
    { "claim": "Unit filter chips: All, each unit type present with its sprite token, and General", "verdict": "broken", "evidence": "On desktop the right chips appear and filter correctly while All stances is selected. The unit filter is ignored once a stance is selected, and at 390 px wide Catapults is almost entirely clipped and General is hidden, with no way to scroll." },
    { "claim": "Stance filter chips: All stances, Offensive (sword) and Defensive (shield)", "verdict": "broken", "evidence": "The chips and icons are correct and work with unit All, but selecting a stance discards the active unit filter: Cavalry + Defensive listed archer, spearmen and army-wide orders." },
    { "claim": "With all stances shown, orders are grouped into Offensive, Defensive and Other", "verdict": "works", "evidence": "All three groups appeared with the correct orders in each. The Defensive heading's icon is wrong, reported as a bug." },
    { "claim": "Sword and shield icons are used for offensive and defensive", "verdict": "broken", "evidence": "Chips and order rows use the correct icons, but the Defensive group heading shows a sword instead of a shield." },
    { "claim": "Order rows show affected unit tokens, or the soldiers icon for army-wide orders, plus the stance icon", "verdict": "works", "evidence": "Rows showed one token per tagged unit, the soldiers icon for 'Everyone' orders, a sword or shield by stance, and no stance icon for null." },
    { "claim": "pnpm check has not been run", "verdict": "not checked", "evidence": "I did not run it either: node_modules is missing in the checkout and the task was read-only." }
  ],
  "bugs": [
    { "title": "Selecting a stance ignores the unit filter", "steps": "Fight with orders for several units and both stances, then open Tactics > Past orders in the next round. Click Cavalry, then Defensive.", "expected": "Only defensive cavalry orders, or the message 'No past orders match this filter.' when there are none.", "actual": "Both chips are highlighted but every defensive order is listed: 'Archers hold the hill behind the shields', 'Spearmen guard the catapults' and 'Everyone hold the line'. Every unit and General behaved the same with Offensive and with Defensive." },
    { "title": "Defensive group heading shows a sword instead of a shield", "steps": "Open Past orders with at least one defensive order and All stances selected. Look at the Defensive heading.", "expected": "A shield icon, matching the Defensive chip and order rows.", "actual": "The Defensive heading shows the same sword icon as the Offensive heading." },
    { "title": "Unit filter chips are cut off and unreachable on phones", "steps": "At a 390x844 mobile viewport, open Past orders with orders for spearmen, cavalry, archers and catapults plus an army-wide order.", "expected": "All unit chips can be reached by wrapping or horizontal scrolling.", "actual": "The chip row is 487 px wide in a 316 px container with overflow hidden. Catapults is almost entirely clipped and General is completely hidden, and the row cannot be swiped." },
    { "title": "React missing-key error when the Past orders panel opens", "steps": "Open Past orders with at least one unit-tagged order and check the browser console.", "expected": "No console errors.", "actual": "Console error: 'Each child in a list should have a unique \"key\" prop ... It was passed a child from TacticsField.' Seen in both the Arena and a Friends room." }
  ],
  "verdict": "request changes"
}
```
