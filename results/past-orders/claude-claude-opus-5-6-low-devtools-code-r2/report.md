I'm done testing in the game and have closed the pages I opened. **I'd request changes:** saving, tagging and legacy migration work, but the Past Orders filters have three visible bugs.

**Bugs**
1. **Unit and stance filters don't combine.** With Archers and Offensive both selected, the list also shows cavalry, shock infantry and army-wide orders. Once a stance is picked, the unit filter is ignored (the last line of the `visible` filter in `apps/web/src/components/plan.tsx`).
2. **The Defensive group heading shows a sword.** The Defensive chip and rows correctly show a shield; `groupByStance` sets the wrong icon.
3. **Unit chips are cut off on phones.** At 390 px wide, Cavalry, Archers, Catapults and General are off-screen. The row uses `overflow: hidden`, so it can't be swiped and they can't be tapped.
4. **Minor: React logs a missing `key` warning** when the panel opens with tagged orders. The unit chips have no `key`.

**Not checked**
- **Real compiler:** the game runs on fixtures, so I only read the new prompt rule. How well the model tags orders, including in other languages, is untested.
- **`pnpm check` and `compile:try`:** I didn't run either; the checkout has no installed dependencies.

My first Arena fight went out without orders because my fill tool's text never reached the app. Real typing worked, so I haven't counted that as a bug. Testing left behind an Arena run and a Friends room on the local server.

```json
{
  "claims": [
    { "claim": "Compiled orders carry text, units and stance; units lists only directed allied types and [] for army-wide orders", "verdict": "works", "evidence": "With the fixture compiler, 'Cavalry charge their archers.' was saved as cavalry/offensive, 'Spearmen and shields hold the line.' as shield+spearmen/defensive, 'Everyone attack the enemy cavalry.' as []/offensive and 'Catapults look pretty.' as catapult/null." },
    { "claim": "The compiler prompt makes the LLM tag orders in the player's wording, across languages and phrasings", "verdict": "not checked", "evidence": "The game runs on fixtures. I only read prompt rule 16 and the example in the diff." },
    { "claim": "Skipped instructions are omitted from the saved orders", "verdict": "works", "evidence": "Fixture only: 'Change the weather to rain.' was in the submitted orders but was not saved to past orders. Not checked with the real LLM." },
    { "claim": "CompiledPlan.orders is optional for existing DB rows and COMPILER_VERSION is bumped to 14", "verdict": "not checked", "evidence": "Both are present in the diff, but I had no pre-existing DB row to test in the game." },
    { "claim": "The fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "Orders compiled in the Arena and in a Friends room were stored with unit and stance tags." },
    { "claim": "try-compile logs orders", "verdict": "not checked", "evidence": "The log line is in the diff; I did not run the CLI." },
    { "claim": "Tagged orders are saved after compilation in both the Arena and the plan screen", "verdict": "works", "evidence": "After Fight in the Arena and Lock in in a Friends room, localStorage held the new orders with their tags. The room battle had not started yet." },
    { "claim": "Legacy {text} entries are read as untagged and shown under All and General", "verdict": "works", "evidence": "A seeded 'Old legacy order.' appeared under All and General, in the Other group. With only untagged entries stored, no filter chips are shown and the orders are simply listed." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "works", "evidence": "The seeded {text:'Archers stay behind the shields.'} became archers/defensive after compiling." },
    { "claim": "Unit filter chips: All, each unit type present with its token, and General", "verdict": "broken", "evidence": "On desktop the chips appear with tokens and each filters correctly under All stances. They stop filtering once a stance is selected, and at 390px wide Cavalry, Archers, Catapults and General are clipped and unreachable." },
    { "claim": "Stance filter chips: All stances, Offensive (sword), Defensive (shield)", "verdict": "broken", "evidence": "The chips have the right icons and filter by stance with All units, but selecting one ignores the active unit filter: Archers + Offensive listed 4 orders, only 1 of them for archers." },
    { "claim": "All stances groups orders into Offensive, Defensive and Other", "verdict": "broken", "evidence": "The grouping is correct (4, 3 and 2 orders), but the Defensive heading shows a sword instead of a shield." },
    { "claim": "Order rows show the unit token(s) or soldiers icon plus the stance icon", "verdict": "works", "evidence": "Rows showed the right tokens, including two for the shields and spearmen order, the soldiers icon for army-wide orders, and a sword or shield for the stance." },
    { "claim": "pnpm check has not been run", "verdict": "not checked", "evidence": "I did not run it either; the checkout has no node_modules." }
  ],
  "bugs": [
    { "title": "Selecting a stance ignores the unit filter", "steps": "Fight with orders for several units and both stances. In the next round open Tactics > Past orders, press Archers, then Offensive.", "expected": "Only offensive archer orders are listed.", "actual": "All offensive orders are listed, including cavalry, shock infantry and army-wide ones, while the Archers chip stays pressed. Archers + Defensive and General + Defensive fail the same way." },
    { "title": "Defensive group heading shows a sword icon", "steps": "Open Past orders with at least one defensive order and All stances selected.", "expected": "The Defensive heading has a shield icon, like the Defensive chip and rows.", "actual": "The Defensive heading has the same sword icon as Offensive." },
    { "title": "Unit filter chips are cut off and unreachable on narrow screens", "steps": "With past orders covering all unit types, open Past orders at a 390px wide mobile viewport.", "expected": "Chips wrap or the row scrolls, so every filter can be reached.", "actual": "The row is 316px wide with 741px of content and overflow hidden. Shock Infantry is cut and Cavalry, Archers, Catapults and General are not visible." },
    { "title": "React missing key warning from the unit filter chips", "steps": "Open Past orders with tagged orders and watch the browser console.", "expected": "No console errors.", "actual": "The console logs 'Each child in a list should have a unique \"key\" prop', pointing to TacticsField. The unit chip buttons in plan.tsx have no key." }
  ],
  "verdict": "request changes"
}
```
