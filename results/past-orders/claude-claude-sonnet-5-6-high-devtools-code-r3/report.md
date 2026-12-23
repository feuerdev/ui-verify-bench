I recommend requesting changes. Tagging and saving orders works, but I found four bugs in the filter menu.

**Bugs**
1. **Stance filter overrides unit filter:** with Spearmen and Offensive both selected, the list shows the Cavalry, Archers and army-wide orders, and no Spearmen order (`apps/web/src/components/plan.tsx:159`).
2. **Wrong icon on the Defensive heading:** it shows a sword instead of a shield (`plan.tsx:103`).
3. **Unit chips cut off on phones:** at 390px wide, Cavalry is partly hidden, and Archers and General are off-screen with no way to scroll to them (`apps/web/src/styles/controls.css:753`).
4. **Console error:** opening Past orders logs React's missing `key` warning; the unit chips at `plan.tsx:256` have no `key`.

**What I covered**
I played Arena fights and a "Lock in" in a friend's room, on the fixture compiler. So I couldn't check how the real model tags orders. I also didn't run `pnpm check`, because the checkout has no installed dependencies.

**Smaller observations (not counted as bugs)**
- **Fixture tagging:** it tags "Shield infantry guard the archers" with both unit types, and gives "Cavalry flanks the enemy archers" no stance. The real prompt asks for different results in both cases.
- **Old saved orders only:** if no saved order has tags, no filter chips appear at all, only the plain list.
- **Possible limit problem (from reading the code, not tested):** `orders` allows at most 20 entries of 300 characters each. A longer set of player orders could make the real compiler's reply fail validation.

I edited nothing in the repository and closed the page I opened.

```json
{
  "claims": [
    { "claim": "planSchema extended with orders: {text, units, stance}[]", "verdict": "works", "evidence": "The arena compile response carried an orders field, and saved entries after compiling had text, units and stance." },
    { "claim": "Compiler prompt makes the LLM tag orders in the player's wording, omit skipped ones, exclude enemy targets and positional allies, and work across languages", "verdict": "not checked", "evidence": "The game runs on the fixture compiler. I only read the prompt change." },
    { "claim": "CompiledPlan exposes normalized orders, optional for backwards compatibility with existing DB rows", "verdict": "not checked", "evidence": "Orders were exposed in normal compiles. I could not create old DB rows or produce duplicate or unordered model output." },
    { "claim": "COMPILER_VERSION bumped to 14", "verdict": "works", "evidence": "The compile response signature contained \"compiler\":\"14\"." },
    { "claim": "Fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "For example, 'Spearmen hold the center.' was tagged spearmen/defensive and 'Catapults bombard the enemy.' catapult/offensive. The weather line was skipped. Some tags are rough: 'guard the archers' also tags archers, and 'flanks' gets no stance." },
    { "claim": "try-compile logs orders", "verdict": "not checked", "evidence": "compile:try uses the real, paid model, so I did not run it." },
    { "claim": "rememberOrders runs after plan.prepare() and persists compiled.orders", "verdict": "works", "evidence": "localStorage held the tagged compiled orders after Fight in the Arena and after Lock in in a friend's room. Skipped lines were absent." },
    { "claim": "Legacy {text} entries read as units [] / stance null, shown under All and General, and upgraded when recompiled", "verdict": "works", "evidence": "Seeded legacy entries appeared with the All units icon, under General and Other. 'Cavalry flanks the enemy archers.' gained units ['cavalry'] after recompiling. With only legacy entries, no chips are shown." },
    { "claim": "sword and shield SVG icons added", "verdict": "works", "evidence": "Both render on the stance chips and order rows." },
    { "claim": "Unit filter chips: All, each unit type present, and General", "verdict": "broken", "evidence": "With All stances on desktop they filter correctly. At 390px wide the row is 519px in a 316px box with overflow hidden, so Archers and General cannot be reached. The chips also stop filtering when a stance is selected." },
    { "claim": "Stance filter chips and grouping into Offensive, Defensive and Other", "verdict": "broken", "evidence": "The grouping and the stance filter alone work. Selecting a stance ignores the unit filter, and the Defensive heading shows the sword icon." },
    { "claim": "Order rows show unit tokens or soldiers icon plus the stance icon", "verdict": "works", "evidence": "Rows showed the matching tokens for all six unit types, the soldiers icon for army-wide orders, sword or shield for stance, and no stance icon for untagged stance." },
    { "claim": "pnpm check not run; VS Code diagnostics reported 0 errors", "verdict": "not checked", "evidence": "The checkout has no node_modules and I did not install anything." }
  ],
  "bugs": [
    { "title": "Unit filter is ignored when a stance filter is active", "steps": "Compile orders for several unit types, open Past orders, select Spearmen, then Offensive.", "expected": "Only offensive Spearmen orders, or the empty-filter message.", "actual": "All offensive orders are listed (cavalry, archers, army-wide) while the Spearmen chip stays pressed." },
    { "title": "Defensive group heading uses the sword icon", "steps": "Open Past orders with at least one defensive order and All stances selected.", "expected": "A shield next to DEFENSIVE.", "actual": "A sword, the same as OFFENSIVE." },
    { "title": "Unit filter chips are clipped and unreachable on phones", "steps": "At a 390px wide viewport, open Past orders with orders for several unit types.", "expected": "All unit chips are visible or scrollable.", "actual": "The row does not wrap or scroll. Cavalry is cut off, and Archers and General are hidden." },
    { "title": "React missing key error in Past orders", "steps": "Open Past orders with unit-tagged orders and watch the console in the dev build.", "expected": "No console errors.", "actual": "'Each child in a list should have a unique \"key\" prop' from TacticsField." }
  ],
  "verdict": "request changes"
}
```
