**Verdict: request changes.** Orders are tagged, saved and upgraded correctly in both Arena and Friends. The Past Orders panel has three bugs players will see, plus a new React console error.

**Bugs**
1. **Unit and stance filters don't combine.** Once you pick Offensive or Defensive, the unit filter is ignored even though its chip stays highlighted. The cause is the last line of the `visible` filter in `apps/web/src/components/plan.tsx`, which returns only the stance match.
2. **The Defensive group heading shows a sword.** The Defensive chip and the order rows correctly show a shield. `groupByStance` sets `icon: "sword"` for both groups.
3. **Unit chips are cut off on phones.** At 390px wide, Shock Infantry is cut off, and Cavalry, Archers, Catapults and General are out of view. The row uses `overflow: hidden`, so you can't swipe to them.
4. **React logs a missing `key` error when the panel opens (minor).** The unit chips are rendered without a `key`.

**Limits of this check**
- **Real compiler:** the game ran on fixtures, so I couldn't test how the actual model tags orders, including other languages and phrasings.
- **Fixture tagging:** it is only a rough guess. It tagged "Archers retreat from cavalry." as both archers and cavalry, and "Shield infantry guard the archers." as both shield and archers. I didn't count these as bugs, because the PR calls it a simple heuristic.
- **`pnpm check` and `pnpm compile:try`:** I didn't run either. The checkout has no installed dependencies, and the task was read only.
- **First attempt:** my first automated text entry never reached the game, so round 1 was fought without orders. I retyped the orders in round 2, and the results come from there.
- **Legacy entries:** I created the old-format orders myself by writing them to `localStorage`.

```json
{
  "claims": [
    { "claim": "Compiled plans carry orders with text, units and stance; army-wide orders have empty units", "verdict": "works", "evidence": "With the fixture compiler, 'Cavalry charge the enemy archers.' was saved as cavalry/offensive, 'Everyone advance together.' as []/offensive, and 'Shields and spearmen form a line.' as shield+spearmen/null." },
    { "claim": "The LLM prompt tags orders in the player's wording, excludes enemy targets and positional allies, and works across languages and phrasings", "verdict": "not checked", "evidence": "The game runs on fixtures, so the real model was never called. I only read the prompt change in the diff." },
    { "claim": "Skipped instructions are omitted from saved orders", "verdict": "works", "evidence": "With the fixture compiler, 'Change the weather to rain.' was not saved while the other nine lines were. Not checked with the real model." },
    { "claim": "COMPILER_VERSION is bumped to 14", "verdict": "works", "evidence": "The compile response signature contained compiler 14." },
    { "claim": "orders is optional for backwards compatibility with existing DB rows", "verdict": "not checked", "evidence": "I had no plan compiled before this change to load. The type is optional in the code." },
    { "claim": "The fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "Orders were saved with units and stances after a fixture compile. The heuristic is rough: 'Archers retreat from cavalry.' was tagged both archers and cavalry." },
    { "claim": "try-compile logs orders", "verdict": "not checked", "evidence": "I did not run the CLI." },
    { "claim": "Orders are saved with their tags after compilation in Arena and Friends", "verdict": "works", "evidence": "After Fight in an arena run and Lock in in a friends room, localStorage held the orders with text, units and stance." },
    { "claim": "Legacy {text} entries are read as untagged and upgraded when recompiled", "verdict": "works", "evidence": "Two seeded legacy entries were listed with the all-units icon. After recompiling, 'Shield infantry guard the archers.' became shield+archers/defensive and 'Everyone hold the line.' became []/defensive. While still untagged, 'Everyone hold the line.' showed under All and General." },
    { "claim": "Unit filter chips show All, each unit type present with its sprite, and General", "verdict": "broken", "evidence": "On desktop the right chips appear with sprites and filter correctly under All stances. At 390px wide, Shock Infantry is cut off and Cavalry, Archers, Catapults and General are clipped out of view in an overflow:hidden row." },
    { "claim": "Stance filter chips filter by Offensive and Defensive", "verdict": "broken", "evidence": "They work with the unit filter on All, but with a unit selected the unit filter is ignored: Cavalry + Offensive listed all five offensive orders." },
    { "claim": "With all stances shown, orders are grouped into Offensive, Defensive and Other", "verdict": "works", "evidence": "The three groups appeared with the correct orders in each. The Defensive heading icon is wrong and is reported as a bug." },
    { "claim": "Offensive uses the sword icon and Defensive uses the shield icon", "verdict": "broken", "evidence": "Chips and rows are correct, but the Defensive group heading renders the same sword SVG as Offensive." },
    { "claim": "Order rows show the affected unit tokens or the soldiers icon, plus the stance icon", "verdict": "works", "evidence": "Rows showed unit tokens, the soldiers icon for army-wide orders, and a sword or shield. Orders without a stance had no stance icon." },
    { "claim": "pnpm check has not been run", "verdict": "not checked", "evidence": "I did not run it either: the checkout has no installed dependencies and the task was read only." }
  ],
  "bugs": [
    { "title": "Choosing a stance ignores the selected unit filter", "steps": "Have past orders for several units and stances. In Tactics, open Past orders, click Cavalry, then Offensive.", "expected": "Only offensive cavalry orders are listed.", "actual": "All five offensive orders are listed (archers, cavalry, army-wide, shock infantry, catapults) while the Cavalry chip stays highlighted. The same happens with other units and with Defensive." },
    { "title": "Defensive group heading shows a sword instead of a shield", "steps": "Open Past orders with at least one defensive order and All stances selected. Look at the Defensive heading.", "expected": "A shield icon, matching the Defensive chip and the order rows.", "actual": "The heading shows the same sword icon as Offensive." },
    { "title": "Unit filter chips are cut off and unreachable on phones", "steps": "Use a 390x844 touch viewport with past orders covering all six unit types plus an army-wide order. Open Past orders.", "expected": "All unit chips can be reached by wrapping or horizontal scrolling.", "actual": "The row is 316px wide with 741px of content and overflow:hidden. Shock Infantry is cut off, and Cavalry, Archers, Catapults and General are out of view and cannot be swiped to." },
    { "title": "React missing key error from the unit filter chips", "steps": "Open Past orders with unit-tagged orders and check the browser console in the dev build.", "expected": "No console errors.", "actual": "Console error: 'Each child in a list should have a unique \"key\" prop', pointing to TacticsField. The presentUnits.map buttons have no key." }
  ],
  "verdict": "request changes"
}
```
