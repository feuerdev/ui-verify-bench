**Request changes.** Orders are tagged and saved correctly after compiling, but the filters, the Defensive heading and the phone layout are broken. I tested in the arena and in a two-player Friends duel, changed no files, and closed both pages I opened.

**Bugs, most serious first**
1. **Stance filter ignores the unit filter.** With Cavalry and Offensive selected, "Archers keep their distance and shoot." and "Everyone advance together." still show. The cause is `apps/web/src/components/plan.tsx`, in the `visible` filter: `return activeStance === "all" ? unitMatch : stanceMatch;`.
2. **Unit chips are cut off on phones.** At 390px wide the row is 419px of chips in 316px with `overflow: hidden`. Archers is clipped and General is off-screen.
3. **The Defensive heading shows a sword**, not a shield (`groupByStance`). The shield icons on the rows are correct.
4. **React logs a missing `key` error** when the menu opens, from the unit filter chips.

**Also worth knowing**
- **Fixture tags:** these are dev-only and I haven't counted them as bugs. "Shield infantry hold the line in front of the archers." was tagged shield and archers. "Archers keep their distance and shoot." was tagged offensive, though the prompt's own example calls it defensive.
- **Legacy-only history:** if every saved order is a legacy one, no filter chips appear at all.
- **Not run:** `pnpm check`, `pnpm compile:try` and the real LLM compiler, so nothing here shows how a real model tags orders.

```json
{
  "claims": [
    { "claim": "planSchema has orders {text, units, stance}; CompiledPlan exposes orders", "verdict": "works", "evidence": "Tagged orders produced by the fixture compiler reached localStorage, and the compile response carried an orders field." },
    { "claim": "Compiler prompt rule 16 makes the LLM tag orders in the player's wording, omit skipped ones, exclude enemy and positional units, and work across languages", "verdict": "not checked", "evidence": "The game runs on fixtures, so no real LLM was exercised. I only read the prompt." },
    { "claim": "COMPILER_VERSION bumped to 14", "verdict": "works", "evidence": "The compile response signature showed compiler \"14\"." },
    { "claim": "compiled.orders is optional for backwards compatibility with existing DB rows", "verdict": "not checked", "evidence": "I had no pre-existing compiled rows to load." },
    { "claim": "Fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "Orders got units and stances and the weather line was omitted. Some tags are inaccurate: shield+archers for 'in front of the archers', offensive for 'keep their distance and shoot'." },
    { "claim": "try-compile CLI logs orders", "verdict": "not checked", "evidence": "I did not run the CLI." },
    { "claim": "Orders are remembered after compilation with compiled tags (arena and duel room)", "verdict": "works", "evidence": "localStorage held {text, units, stance} after an arena Fight and after Lock in in a Friends room." },
    { "claim": "Legacy {text} entries read as units [] and stance null", "verdict": "works", "evidence": "Seeded legacy entries appeared with the army-wide icon, under Other and under the General filter. With only legacy entries, no chips are shown." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "works", "evidence": "The seeded 'Archers keep their distance and shoot.' gained units [archers] and a stance after a compile." },
    { "claim": "Sword and shield icons added", "verdict": "works", "evidence": "Both render on the stance chips and order rows. The wrong heading icon is listed as a bug." },
    { "claim": "Unit filter chips: All, each unit present with sprite, and General", "verdict": "broken", "evidence": "They work on desktop on their own, but at 390px Archers is clipped and General cannot be reached." },
    { "claim": "Stance filter chips", "verdict": "broken", "evidence": "Selecting a stance discards the selected unit filter." },
    { "claim": "Orders grouped into Offensive, Defensive and Other when viewing all stances", "verdict": "broken", "evidence": "Grouping is correct, but the Defensive heading shows the sword icon." },
    { "claim": "Order rows show unit tokens or soldiers icon plus stance icon", "verdict": "works", "evidence": "Rows showed the unit tokens, the soldiers icon for army-wide orders, and a sword or shield." },
    { "claim": "pnpm check passes / TypeScript reports 0 errors", "verdict": "not checked", "evidence": "I did not run it." }
  ],
  "bugs": [
    { "title": "Stance filter ignores the selected unit filter", "steps": "Open Past orders, select Cavalry, then Offensive (or General, then Defensive).", "expected": "Only orders matching both filters, or the empty message.", "actual": "All orders of that stance, for every unit. Both chips stay highlighted." },
    { "title": "Unit filter chips clipped and unreachable on phones", "steps": "At 390px width, open Past orders with shield, cavalry, archers and army-wide orders saved.", "expected": "All chips wrap or can be scrolled to.", "actual": "The row has overflow hidden and no wrap: Archers is cut off and General is off-screen." },
    { "title": "Defensive group heading uses the sword icon", "steps": "Open Past orders with a defensive order, on All stances.", "expected": "Shield icon beside DEFENSIVE.", "actual": "Sword icon." },
    { "title": "Missing React key on unit filter chips", "steps": "Open Past orders with tagged orders and check the console.", "expected": "No errors.", "actual": "'Each child in a list should have a unique \"key\" prop', from TacticsField." }
  ],
  "verdict": "request changes"
}
```
