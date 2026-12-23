I recommend **requesting changes**. Orders are tagged and saved correctly after compiling, but the filtering, the Defensive heading and the narrow-screen layout are broken.

**Bugs**
1. **Stance filter ignores the unit filter.** With Cavalry and Defensive selected, the list shows "Shields hold the line." and "Archers kite.", and no cavalry order.
2. **Defensive group heading shows a sword** instead of a shield. The chip and row icons are correct.
3. **Unit chips are cut off on phones.** At 360px wide, Archers is partly hidden and General is completely off-screen.
4. **React logs a console error** about a missing `key` when Past Orders renders.
5. **The test compiler mis-tags some orders (minor, dev only).** "Cavalry charges…" gets no stance, and "Cavalry guards our archers" is also tagged as archers.

My first Arena fight saved nothing because my automated text entry never reached the orders box. Typing the orders worked, so I haven't counted that as a bug.

I couldn't test the real AI prompt, because the game runs on fixtures. I also didn't run `pnpm check` or `pnpm compile:try`. I played through the Arena and locked in an order in a friend room, then closed the page I opened. I edited no files.

```json
{
  "claims": [
    { "claim": "planSchema has orders {text, units, stance}", "verdict": "works", "evidence": "Orders with these fields were saved after compiling in the game. The compile response had an orders array." },
    { "claim": "Compiler prompt (rule 16) makes the LLM tag orders in the player's wording, omit skipped ones, exclude enemies and positional allies, and work across languages", "verdict": "not checked", "evidence": "The game compiles with fixtures, so no LLM ran." },
    { "claim": "CompiledPlan exposes normalized optional orders and COMPILER_VERSION is 14", "verdict": "works", "evidence": "The compile response signature showed compiler 14 and an orders field. Old database rows without orders were not tested." },
    { "claim": "Fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "Tags appeared and the weather line was omitted. Some are wrong: 'Cavalry charges enemy archers.' has no stance, and 'Cavalry guards our archers.' is tagged cavalry and archers with no stance." },
    { "claim": "try-compile logs orders", "verdict": "not checked", "evidence": "CLI not run." },
    { "claim": "Compiled orders are saved after compilation", "verdict": "works", "evidence": "localStorage held tagged entries after an Arena Fight, including an unchanged re-fight with no recompile after clearing storage, and after Lock in in a friend room." },
    { "claim": "Legacy {text} entries read as units [] and stance null, shown under All and General", "verdict": "works", "evidence": "A seeded 'Old legacy order.' appeared under All and under General with the soldiers icon." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "works", "evidence": "A seeded legacy 'Archers kite.' became units [archers], stance defensive after a Fight." },
    { "claim": "Sword and shield icons added", "verdict": "works", "evidence": "Both showed on chips and order rows. The Defensive heading uses the wrong one (see bugs)." },
    { "claim": "Unit filter chips: All, each present unit type with token, and General", "verdict": "works", "evidence": "At desktop width, All, Shield Infantry, Cavalry, Archers and General filtered correctly with All stances. Chips are clipped on phones (see bugs)." },
    { "claim": "Stance filter chips All stances, Offensive and Defensive work with the unit filter", "verdict": "broken", "evidence": "Choosing Offensive or Defensive ignores the selected unit chip." },
    { "claim": "With all stances, orders are grouped into Offensive, Defensive and Other with matching icons", "verdict": "broken", "evidence": "The groups are correct, but the Defensive heading shows a sword." },
    { "claim": "Order rows show unit tokens or the soldiers icon, plus the stance icon", "verdict": "works", "evidence": "Rows showed the expected tokens, soldiers icon and sword or shield, matching the stored tags." },
    { "claim": "pnpm check passes (the PR says it was not run)", "verdict": "not checked", "evidence": "Not run." }
  ],
  "bugs": [
    { "title": "Stance filter ignores unit filter", "steps": "Save orders for several units, open Past orders, select Cavalry, then Defensive.", "expected": "Only defensive cavalry orders, or the empty message.", "actual": "'Shields hold the line.' and 'Archers kite.' are listed while Cavalry stays selected." },
    { "title": "Defensive group heading shows a sword", "steps": "Open Past orders with All stances and at least one defensive order.", "expected": "A shield icon next to DEFENSIVE.", "actual": "A sword icon in the defensive colour." },
    { "title": "Unit filter chips clipped and unreachable on narrow screens", "steps": "Use a 360px-wide touch viewport, with Shield Infantry, Cavalry, Archers and army-wide orders saved, and open Past orders.", "expected": "All chips visible, by wrapping or scrolling.", "actual": "The row has overflow hidden (419px of content in 286px). Archers is cut off and General is entirely off-screen." },
    { "title": "Missing React key on unit chips", "steps": "Open Past orders and check the console.", "expected": "No errors.", "actual": "'Each child in a list should have a unique \"key\" prop' from TacticsField." },
    { "title": "Fixture heuristic mis-tags inflected verbs and 'our' allies (minor, dev only)", "steps": "Fight with 'Cavalry charges enemy archers.' and 'Cavalry guards our archers.'", "expected": "Cavalry offensive, and cavalry defensive.", "actual": "The first has no stance. The second is tagged cavalry and archers with no stance." }
  ],
  "verdict": "request changes"
}
```
