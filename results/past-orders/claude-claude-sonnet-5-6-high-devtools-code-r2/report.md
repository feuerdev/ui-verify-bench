**Request changes.** Tagging and saving work in the game, but I found four bugs, three of them in the new menu.

1. **The stance filter ignores the unit filter.** With Cavalry and Defensive both selected, I got the shield, archer and spearman orders and no cavalry. The cause is `apps/web/src/components/plan.tsx:159`.
2. **Filter chips are cut off on phones.** At 390 px, Cavalry is partly clipped, and Archers and General can't be seen or scrolled to. At 320 px, Defensive is clipped too. The cause is `apps/web/src/styles/controls.css:755-756`.
3. **The Defensive group heading shows a sword.** The row icons and the filter chip correctly show a shield. The cause is `plan.tsx:103`.
4. **React logs a missing `key` error** for the unit chips (`plan.tsx:257`).

**Not checked**
- **Real model:** the game runs on fixtures, so I couldn't check how the model tags orders under the new prompt rule, or in other languages.
- **`pnpm check` and `compile:try`:** I ran neither. The checkout has no `node_modules`, and I didn't install anything because this was read only.
- **Old database rows:** I didn't test loading plans compiled before this change.

**A risk from reading the code, not reproduced:** an order's `text` is capped at 300 characters (`packages/engine/src/program/schema.ts:180`), but the orders box allows 400. A real model returning one long order verbatim could fail validation.

I edited no files. Testing did create an arena run and a friend room in the local game, in an isolated browser context that also held two made-up legacy orders. I closed the page I opened.

```json
{
  "claims": [
    { "claim": "planSchema and the compiled plan carry orders: {text, units, stance}", "verdict": "works", "evidence": "The compile response included an orders field. Orders saved after fighting had text, units and stance, with [] units for 'Everyone attack the nearest enemy.' and null stance for 'Spearmen form a line.' (fixture compiler)." },
    { "claim": "Prompt rule 16 makes the LLM tag orders in the player's wording, omit skipped instructions, exclude enemy targets and position-only allies, and work across languages", "verdict": "not checked", "evidence": "The game uses the fixture compiler, so no model ran." },
    { "claim": "orders is optional on CompiledPlan for backwards compatibility with existing DB rows", "verdict": "not checked", "evidence": "I had no way in the game to load a plan compiled before this change." },
    { "claim": "COMPILER_VERSION bumped to 14", "verdict": "works", "evidence": "The compile response signature read {\"compiler\":\"14\",...}." },
    { "claim": "The fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "'Cavalry charge their archers.' was tagged cavalry/offensive and 'Archers kite.' archers/defensive. 'Spearmen stay behind the shields.' was tagged spearmen only. 'Pray for good weather.' was omitted." },
    { "claim": "try-compile.ts logs orders", "verdict": "not checked", "evidence": "I did not run the CLI." },
    { "claim": "Orders are saved right after plan.prepare() with compiled.orders", "verdict": "works", "evidence": "Tagged entries appeared in localStorage after Fight in an arena run and after Lock in in a friend room." },
    { "claim": "Legacy {text} entries read as untagged, show under All and General, and upgrade when recompiled", "verdict": "works", "evidence": "Seeded legacy entries showed with the soldiers icon, and the remaining one appeared under All and General. The legacy 'Archers kite.' became archers/defensive after compiling." },
    { "claim": "Sword and shield SVG icons added", "verdict": "works", "evidence": "Both rendered in the stance chips and order rows. The wrong icon on the Defensive heading is listed under grouping." },
    { "claim": "Unit filter chips: All, each unit type present, and General", "verdict": "broken", "evidence": "The chips appear and filter correctly with All stances. The unit filter is ignored when a stance is selected, and some chips are unreachable on phone widths." },
    { "claim": "Stance filter chips and grouping into Offensive, Defensive and Other", "verdict": "broken", "evidence": "Grouping and stance filtering work on their own. The Defensive heading shows a sword, and choosing a stance discards the unit selection's effect although its chip stays pressed." },
    { "claim": "Order rows show unit tokens or the soldiers icon, plus the stance icon", "verdict": "works", "evidence": "Rows showed the correct tokens, two for 'Archers shoot and cavalry flank.', the soldiers icon for army-wide orders, and a sword or shield. Untagged orders had no stance icon." },
    { "claim": "pnpm check passes (the PR says it was not run; editor diagnostics reported 0 errors)", "verdict": "not checked", "evidence": "The checkout has no node_modules and I did not install dependencies." }
  ],
  "bugs": [
    { "title": "Stance filter ignores the selected unit filter", "steps": "Save orders for several units, open Past orders, select Cavalry, then Defensive.", "expected": "Only defensive cavalry orders, or 'No past orders match this filter.'", "actual": "All defensive orders (shield, archers, spearmen) are listed while the Cavalry chip stays pressed." },
    { "title": "Unit and stance chips are clipped and unreachable on phones", "steps": "Open Past orders with several unit types at 390x844 or 320x640.", "expected": "All chips are reachable by wrapping or scrolling.", "actual": "At 390 px Cavalry is cut off and Archers and General are hidden (overflow: hidden, nowrap). At 320 px Spearmen is cut, Cavalry, Archers and General are hidden, and Defensive is cut." },
    { "title": "Defensive group heading uses the sword icon", "steps": "Open Past orders with All stances selected and at least one defensive order.", "expected": "A shield icon next to 'Defensive'.", "actual": "A blue sword icon." },
    { "title": "Missing React key on unit filter chips", "steps": "Open Past orders with tagged orders in the dev build and check the console.", "expected": "No errors.", "actual": "'Each child in a list should have a unique \"key\" prop' from TacticsField." }
  ],
  "verdict": "request changes"
}
```
