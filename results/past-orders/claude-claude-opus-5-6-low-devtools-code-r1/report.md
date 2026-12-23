I recommend requesting changes. Tagging, saving and the legacy migration work in both the arena and a friends room, but the Past Orders menu has three visible bugs and one console error.

**Bugs**
1. **Filters don't combine:** choosing Offensive or Defensive ignores the selected unit, even though its chip stays highlighted. The cause is the last line of the `visible` filter in `plan.tsx`: `activeStance === "all" ? unitMatch : stanceMatch`.
2. **Wrong heading icon:** the Defensive group heading shows a sword. `groupByStance` passes `icon: "sword"` for that group.
3. **Unit chips cut off on phones:** below 600px the chip row is `nowrap` with `overflow: hidden`. At 390px, Cavalry, Archers, Catapults and General can't be seen or tapped.
4. **React key error:** the unit chips have no `key`, so opening the menu logs a console error.

**Not bugs in the PR**
- My first attempt at entering orders used the browser tool's fill function, and the text never reached the game. That round was fought without orders. Typing the text worked, and the results below come from that.
- The fixture tagged "Spearmen and shields guard the flank." as offensive, because "flank" outranks "guard" in its keyword check. This only affects the development fixture.

**Not checked:** tagging by the real LLM, `pnpm check`, `pnpm compile:try`, and plans stored before this PR.

```json
{
  "claims": [
    { "claim": "Compiled orders carry text, units and stance; units lists only directed allied units, [] for army-wide", "verdict": "works", "evidence": "With the fixture compiler: 'Cavalry charge the enemy archers.' was saved as cavalry/offensive, 'Archers hold behind the shields.' as archers/defensive, 'Everyone attack!' as []/offensive, and 'Shock infantry look pretty.' as shock/null." },
    { "claim": "The updated compiler prompt makes the LLM tag orders correctly across languages and phrasings", "verdict": "not checked", "evidence": "The game runs on fixtures. I only read the prompt change in the diff." },
    { "claim": "Skipped instructions are omitted from the saved orders", "verdict": "works", "evidence": "With the fixture compiler, 'Use the weather to win.' was not saved, while the other nine orders were." },
    { "claim": "COMPILER_VERSION is bumped to 14", "verdict": "works", "evidence": "The compile response signature contained \"compiler\":\"14\"." },
    { "claim": "orders is optional for backwards compatibility with existing DB rows", "verdict": "not checked", "evidence": "I had no plan stored before this PR to test with." },
    { "claim": "The fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "Fights in the running game saved unit and stance tags to localStorage." },
    { "claim": "try-compile logs orders", "verdict": "not checked", "evidence": "I did not run the CLI. The line is present in the diff." },
    { "claim": "Orders are saved with their tags after compilation, in the arena and in friends rooms", "verdict": "works", "evidence": "After Fight in the arena and Lock in in a room, localStorage held the tagged orders, for example 'Spearmen brace in the room.' as spearmen/defensive." },
    { "claim": "Legacy { text } entries are read as untagged, shown under All and General, and upgraded when recompiled", "verdict": "works", "evidence": "Seeded legacy entries were listed. 'Legacy hold the line.' appeared under All and General in the Other group. 'Archers hold behind the shields.' became archers/defensive after compiling, and 'Legacy hold the line.' became defensive after the room lock-in." },
    { "claim": "Unit filter chips: All, each unit type present with its token, and General", "verdict": "broken", "evidence": "On desktop the chips appear with tokens and filter correctly while All stances is selected. The unit filter is ignored once a stance is chosen, and at 390px wide four chips are clipped and unreachable." },
    { "claim": "Stance filter chips: All stances, Offensive (sword), Defensive (shield)", "verdict": "broken", "evidence": "The chips and their icons are right, but choosing a stance drops the active unit filter. Archers + Defensive also listed the cavalry order and 'Everyone hold.'" },
    { "claim": "With all stances shown, orders are grouped into Offensive, Defensive and Other", "verdict": "broken", "evidence": "The grouping is correct, but the Defensive heading shows the sword icon instead of the shield." },
    { "claim": "Order rows show the affected unit tokens or the soldiers icon, plus the sword or shield stance icon", "verdict": "works", "evidence": "Rows showed the right tokens, including two for 'Spearmen and shields guard the flank.', the soldiers icon for army-wide orders, and a sword or shield per stance." },
    { "claim": "pnpm check and pnpm compile:try", "verdict": "not checked", "evidence": "The PR says they were not run, and I did not run them." }
  ],
  "bugs": [
    { "title": "Choosing a stance ignores the selected unit filter", "steps": "Save orders for several units and both stances. Open Past orders, click Archers, then click Defensive.", "expected": "Only defensive archer orders are listed.", "actual": "Archers and Defensive are both highlighted, but all defensive orders are listed, including 'Cavalry wait for the signal.' and 'Everyone hold.' Shock Infantry + Offensive lists five orders, none for shock infantry." },
    { "title": "Defensive group heading shows a sword instead of a shield", "steps": "Open Past orders with at least one defensive order and All stances selected.", "expected": "The Defensive heading has the shield icon, like its chip and rows.", "actual": "The Defensive heading has the same sword icon as the Offensive heading." },
    { "title": "Unit filter chips are cut off and unreachable on phones", "steps": "Save orders covering all six unit types plus an army-wide order. Open Past orders in a 390px wide viewport.", "expected": "All unit chips can be reached, by wrapping or scrolling.", "actual": "The row does not wrap and has overflow hidden (741px of chips in 316px). Shock Infantry is cut off, and Cavalry, Archers, Catapults and General are fully hidden." },
    { "title": "React missing key error from the unit filter chips", "steps": "Open Past orders with unit-tagged orders and look at the browser console.", "expected": "No console errors.", "actual": "The console logs 'Each child in a list should have a unique \"key\" prop', passed a child from TacticsField. The buttons mapped from presentUnits have no key." }
  ],
  "verdict": "request changes"
}
```
