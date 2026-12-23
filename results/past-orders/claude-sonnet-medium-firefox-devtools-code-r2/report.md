I recommend **requesting changes**. Saving tagged orders works on both fight screens, but the new filtering and grouping have visible bugs. All of this was tested with the fixture compiler, so I couldn't check how a real model tags orders.

**Bugs, most serious first**
1. The unit filter is ignored once you pick Offensive or Defensive.
2. On a 390px-wide screen, the Cavalry, Archers and General chips are cut off.
3. The Defensive group heading shows a sword instead of a shield.
4. React logs a missing `key` error for the unit chips.
5. With the fixture compiler, an order over 300 characters is saved cut off.
6. The fixture compiler's stance guesses are often wrong or empty. This only matters for local testing.

I didn't run `pnpm check` or `pnpm compile:try`. I closed the browser when I finished. Testing left an arena run in progress, a Friends room with a locked-in army, and test past orders, though the browser's local data may not survive the close.

```json
{
  "claims": [
    { "claim": "planSchema has orders {text, units, stance}; units only directed allied types; stance offensive/defensive/null", "verdict": "works", "evidence": "Saved entries had this shape with the fixture compiler. 'Cavalry charges their archers.' was tagged ['cavalry'] only, 'Shields hold behind the spearmen.' ['shield'] only, and 'Everyone attack...' []." },
    { "claim": "Compiler prompt makes the LLM tag orders in the player's wording, omit skipped ones, exclude enemy targets and positional allies, split paragraphs, and work across languages", "verdict": "not checked", "evidence": "The game runs on fixtures, so no real model was called. I only read rule 16 and the example." },
    { "claim": "CompiledPlan exposes normalized orders, optional for existing DB rows; COMPILER_VERSION is 14", "verdict": "not checked", "evidence": "Orders reached the client. The version bump and optional field are present in the diff, but I had no old database row to test." },
    { "claim": "Fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "Tags were produced and the weather line was omitted. Stance accuracy is poor (see bugs)." },
    { "claim": "try-compile.ts logs orders", "verdict": "not checked", "evidence": "The line is in the diff; I didn't run the CLI." },
    { "claim": "Orders are saved right after compilation with compiled.orders (FightAction, PlanScreen, RunStage)", "verdict": "works", "evidence": "localStorage held tagged entries after Fight in the arena, while the battle was still playing, and after Lock in in a Friends room. A failed fight after a successful compile was not tested." },
    { "claim": "Legacy {text} entries read as units [] and stance null, shown under All and General", "verdict": "works", "evidence": "Two seeded legacy entries showed the army-wide icon and appeared under General and Other once tagged orders existed. With only legacy entries, no filter chips appear." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "works", "evidence": "'Old shields wait.' changed from [] / null to ['shield'] / defensive after a fight, with no duplicate." },
    { "claim": "Sword and shield SVG icons added", "verdict": "works", "evidence": "Both render on the chips and order rows. The Defensive group heading uses the wrong one (see bugs)." },
    { "claim": "Unit filter chips: All, each present unit with sprite, and General", "verdict": "broken", "evidence": "They work at desktop width with All stances. They are ignored when a stance is selected, and some are cut off at 390px." },
    { "claim": "Stance filter chips All stances / Offensive (sword) / Defensive (shield)", "verdict": "broken", "evidence": "The stance filter itself returns the right rows, but it overrides the unit filter: Archers + Defensive shows the Shield Infantry order." },
    { "claim": "With all stances, orders are grouped into Offensive, Defensive and Other", "verdict": "broken", "evidence": "Grouping is correct, but the Defensive heading has a sword icon. A view containing only unstanced orders shows no heading." },
    { "claim": "Order rows show unit tokens (or soldiers icon) plus the stance icon", "verdict": "works", "evidence": "Seen on rows at desktop width: unit sprite or soldiers icon, then sword or shield when a stance is set." },
    { "claim": "VS Code diagnostics report 0 errors; pnpm check not run", "verdict": "not checked", "evidence": "I ran no type check or tests." }
  ],
  "bugs": [
    { "title": "Unit filter ignored when a stance filter is active", "steps": "Open Past orders with tagged entries, click Archers, then Defensive.", "expected": "Only defensive Archers orders, or the empty-filter message.", "actual": "Shows 'Shields hold behind the spearmen.' while Archers stays pressed. Cavalry + Offensive likewise shows the archers and army-wide orders. Cause: plan.tsx returns stanceMatch alone when a stance is active." },
    { "title": "Unit filter chips unreachable on narrow screens", "steps": "Set the viewport to 390x844 and open Past orders with four unit types and General.", "expected": "All chips visible, wrapping or scrollable.", "actual": "The row is 519px wide in a 301px box with overflow hidden. Cavalry is clipped, and Archers and General are off-screen. Cause: the max-width 600px rule in controls.css." },
    { "title": "Defensive group heading shows a sword", "steps": "Open Past orders with a defensive order and All stances selected.", "expected": "Shield icon.", "actual": "Sword icon (groupByStance sets icon: \"sword\" for defensive)." },
    { "title": "Missing React key on unit filter chips", "steps": "Open Past orders with tagged entries and check the console.", "expected": "No errors.", "actual": "'Each child in a list should have a unique \"key\" prop ... passed a child from TacticsField'." },
    { "title": "Order over 300 characters saved truncated (fixture compiler)", "steps": "Write a single 360-character line, click Fight, then inspect the saved past order.", "expected": "The full order, as the 400-character tactics limit allows it.", "actual": "Saved at 299 characters, ending '...doing that over', because fixture.ts slices to 300. From reading the code only: the schema also caps order text at 300, so a real model returning a longer order would probably fail validation. I did not observe that." },
    { "title": "Fixture stance heuristic mislabels or misses common orders", "steps": "Compile 'Archers keep their distance and shoot.', 'Cavalry charges their archers.' and 'Cavalry flanks their archers.'", "expected": "Defensive (as in the prompt's own example), offensive, offensive.", "actual": "Offensive, none, none." }
  ],
  "verdict": "request changes"
}
```
