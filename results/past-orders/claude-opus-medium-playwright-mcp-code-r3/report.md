**Verdict: request changes.** Orders are tagged, saved and migrated correctly. The Past Orders panel itself has five bugs, and the first three break claims the PR makes.

I played two Arena rounds and one friends duel, at desktop width and at 390px wide.

**Bugs**
1. **Stance ignores the unit filter.** Picking Offensive or Defensive shows every order of that stance, even with a unit chip still pressed. The cause is the filter's return value in `plan.tsx`, `return activeStance === "all" ? unitMatch : stanceMatch`.
2. **The Defensive heading shows a sword.** `groupByStance` uses `icon: "sword"` for the defensive group. The chip and the order rows correctly show a shield.
3. **Unit chips are cut off on phones.** The chip row is 741px wide in a 316px space with `overflow: hidden`. Cavalry, Archers, Catapults and General are out of view, and the row did not scroll.
4. **Long orders are cut when saved.** A 374-character order was saved as 299 characters, ending mid-sentence. The tactics box allows 400, and the old code saved whole lines. The cut comes from the fixture compiler, but the new schema also caps order text at 300, so the real compiler can't return a longer one.
5. **React logs a missing `key` error.** It appears when the panel opens, because the unit chips have no `key`.

**Fixture limits, not counted as bugs**
- "Cavalry charges…" got no stance, because the pattern only matches "charge".
- "Cavalry flank the archers" was also tagged Archers.

**Not checked**
- **Real model tagging:** the game runs on fixtures, so I only read the prompt change.
- **`pnpm check` and `pnpm compile:try`:** dependencies aren't installed in the checkout, and the task was read-only.
- **Plans compiled before this PR:** I had no old database rows to test with.

I closed the browser and deleted my screenshots.

```json
{
  "claims": [
    { "claim": "Compiled orders carry text, directed allied units ([] for army-wide) and stance", "verdict": "works", "evidence": "After Fight, localStorage held e.g. 'Spearmen and shield infantry guard the center.' with units [shield, spearmen] and stance defensive, and 'Everyone attack now.' with units [] and stance offensive. Observed with the fixture compiler only." },
    { "claim": "The updated compiler prompt makes the LLM tag orders in the player's wording, omit skipped instructions, exclude enemy targets and work across languages", "verdict": "not checked", "evidence": "The game runs on the fixture compiler. I only read the prompt change." },
    { "claim": "orders is optional on CompiledPlan for backwards compatibility with existing DB rows, and COMPILER_VERSION is 14", "verdict": "not checked", "evidence": "Both are in the diff, but I had no plans compiled before this PR to test with." },
    { "claim": "The fixture compiler produces unit and stance tags with a simple heuristic", "verdict": "works", "evidence": "Orders came back with unit and stance tags, and the weather line was omitted. The heuristic is rough: 'Cavalry charges the nearest enemy.' got a null stance and 'Cavalry flank the archers.' was also tagged archers." },
    { "claim": "try-compile logs orders", "verdict": "not checked", "evidence": "The line is in the diff. I did not run pnpm compile:try." },
    { "claim": "Orders are saved with their tags right after compilation, in the Arena and in friend rooms", "verdict": "works", "evidence": "Tagged orders were in localStorage after Fight in an Arena run and after Lock in for both players in a friends room." },
    { "claim": "Legacy { text } entries are read as untagged, shown under All and General, and upgraded when recompiled", "verdict": "works", "evidence": "Two seeded legacy entries were listed with the All units icon. 'Old legacy order.' appeared under All and General. The seeded 'Cavalry charges the nearest enemy.' gained units [cavalry] after a fight." },
    { "claim": "Unit filter chips: All, each unit type present with its sprite token, and General", "verdict": "broken", "evidence": "At desktop width with All stances selected, each chip filtered correctly and showed its token. The unit filter is ignored once a stance is picked, and at 390px wide Cavalry, Archers, Catapults and General are cut off and out of reach." },
    { "claim": "Stance filter chips: All stances, Offensive (sword) and Defensive (shield)", "verdict": "broken", "evidence": "The chips and icons render and work with unit All. With a unit chip pressed, choosing a stance shows orders for every unit." },
    { "claim": "When viewing all stances, orders are grouped into Offensive, Defensive and Other", "verdict": "works", "evidence": "The three groups appeared with the right orders in each. The Defensive heading has the wrong icon, reported as a bug." },
    { "claim": "Sword and shield icons mark offensive and defensive stances", "verdict": "broken", "evidence": "They are correct on chips and order rows, but the Defensive group heading renders the sword icon." },
    { "claim": "Each order row shows its unit token(s), or a soldiers icon for army-wide orders, plus the stance icon", "verdict": "works", "evidence": "Rows showed one or more unit tokens or the soldiers icon, plus a sword or shield. Orders with no stance showed no stance icon." },
    { "claim": "pnpm check", "verdict": "not checked", "evidence": "The PR says it was not run. I did not run it either, because the checkout has no node_modules and the task was read-only." }
  ],
  "bugs": [
    { "title": "Choosing a stance ignores the selected unit filter", "steps": "Fight once with orders for several units and stances, such as 'Archers hold behind the shields.', 'Cavalry attack the enemy archers.' and 'Catapults bombard the enemy.'. Next round, open Tactics > Past orders, click Archers, then Offensive.", "expected": "Only orders matching both filters, or 'No past orders match this filter.'", "actual": "All offensive orders are listed, including Cavalry, Catapults and army-wide ones, while the Archers chip still looks selected. The same happened with every unit chip and both stances." },
    { "title": "Defensive group heading shows a sword instead of a shield", "steps": "Open Past orders with at least one defensive order saved and All stances selected. Look at the Defensive heading.", "expected": "A shield icon, as on the Defensive chip and order rows.", "actual": "The heading shows the same sword icon as the Offensive heading." },
    { "title": "Unit filter chips are cut off and unreachable on phone widths", "steps": "Save past orders covering many unit types, set the viewport to 390x844, and open Tactics > Past orders.", "expected": "All unit chips are reachable by wrapping or scrolling.", "actual": "The row does not wrap and has overflow hidden: 741px of chips in 316px. Shock Infantry is clipped, and Cavalry, Archers, Catapults and General are out of view. A horizontal wheel scroll did not move the row." },
    { "title": "Orders longer than 300 characters are cut off in Past orders", "steps": "Write a single-line order of 374 characters (the tactics box allows 400), click Fight, and look at the saved past order.", "expected": "The whole order is saved, as before this PR.", "actual": "The saved text is 299 characters and ends mid-sentence, losing 'finally fall back to the river.' Seen with the fixture compiler, which slices at 300. The new schema also caps order text at 300." },
    { "title": "React missing key error from the unit filter chips", "steps": "Open Past orders with unit-tagged orders saved and check the browser console.", "expected": "No console errors.", "actual": "Console error: 'Each child in a list should have a unique \"key\" prop', pointing at TacticsField. The unit chips rendered from presentUnits.map have no key." }
  ],
  "verdict": "request changes"
}
```
