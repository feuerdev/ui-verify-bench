```json
{
  "claims": [
    {
      "claim": "The compiler schema supports orders with text, unit types and offensive, defensive or null stance.",
      "verdict": "works",
      "evidence": "Verified the schema in code and observed all three stance values, multiple allied units and empty unit arrays in live compilation responses."
    },
    {
      "claim": "The compiler prompt includes rule 16, the updated plan format and an example.",
      "verdict": "works",
      "evidence": "All three are present in prompt.ts, including instructions to preserve wording, exclude targets and positioning references, and omit skipped instructions."
    },
    {
      "claim": "The LLM correctly recognizes orders across languages and phrasings.",
      "verdict": "not checked",
      "evidence": "The running game uses the fixture adapter. I could inspect the prompt but could not verify real LLM behavior."
    },
    {
      "claim": "Compiled orders are normalized and the compiler version is 14.",
      "verdict": "works",
      "evidence": "The live response contained compiler version 14, removed a duplicate order, preserved capitalization and punctuation, and returned unit types in canonical order."
    },
    {
      "claim": "Existing database rows without compiled orders remain compatible.",
      "verdict": "not checked",
      "evidence": "The optional orders property and fallback are present in code. I did not encounter an existing database row without that property."
    },
    {
      "claim": "The fixture adapter produces unit and stance tags.",
      "verdict": "works",
      "evidence": "It recognized all six unit types, offensive and defensive keywords, neutral orders and army-wide orders. It omitted the weather instruction. Its recognition limitations are documented below."
    },
    {
      "claim": "The compile:try CLI logs compiled orders.",
      "verdict": "not checked",
      "evidence": "The logging statement is present in try-compile.ts. I did not execute the CLI."
    },
    {
      "claim": "Arena and Friends save compiled orders after preparation.",
      "verdict": "works",
      "evidence": "Draft autosave left history unchanged. Arena Fight and Friends Lock in both persisted the compiled metadata. Locking in an unchanged plan reused its cached metadata without another compile request."
    },
    {
      "claim": "Legacy text-only orders appear under All and General and upgrade when recompiled.",
      "verdict": "works",
      "evidence": "I simulated two legacy entries through a temporary storage-read override in the isolated browser tab. Both appeared under All, General and Other. Recompiling one upgraded it to Catapults and Offensive without duplication. The other retained empty units and null stance."
    },
    {
      "claim": "Unit chips show the relevant unit sprites and filter matching orders.",
      "verdict": "works",
      "evidence": "On desktop, All, General and the represented unit types appeared with their expected icons. With All stances selected, both Shield Infantry and Spearmen returned their shared order. General returned only orders with empty unit arrays."
    },
    {
      "claim": "Unit and stance filters work together.",
      "verdict": "broken",
      "evidence": "Archers plus Offensive returned cavalry and army-wide orders. Cavalry plus Defensive returned three orders despite none directing cavalry."
    },
    {
      "claim": "Stance chips and grouping distinguish Offensive, Defensive and Other.",
      "verdict": "broken",
      "evidence": "The individual stance filters and group membership were correct. The Defensive group heading displayed the same sword SVG as Offensive."
    },
    {
      "claim": "Order rows show affected unit tokens or soldiers and the appropriate stance icon.",
      "verdict": "works",
      "evidence": "Verified single-unit, multi-unit, army-wide and neutral rows. Offensive rows used swords, defensive rows used shields, and neutral rows had no stance icon."
    },
    {
      "claim": "Past Orders remains usable on narrow screens.",
      "verdict": "broken",
      "evidence": "At 390 px the unit controls occupied 519 px inside a 316 px container with hidden overflow. At 360 px a six-unit order pushed the action buttons outside the viewport."
    },
    {
      "claim": "Existing Add to orders, duplicate prevention, character limit and Forget behavior remain functional.",
      "verdict": "works",
      "evidence": "Adding an order populated Tactics and disabled its Added button. At 400 characters all Add buttons were disabled. Forget removed the history entry without modifying the current instructions."
    },
    {
      "claim": "Repository-wide automated verification passes.",
      "verdict": "not checked",
      "evidence": "I did not run pnpm check, typechecking, linting or the automated test suite. Verification used the running game and read-only code inspection."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance ignores the selected unit",
      "steps": "Compile separate cavalry, archers and army-wide offensive orders. Open Past orders, select Archers, then Offensive.",
      "expected": "Only offensive orders directing archers remain. A combination with no matches shows the empty state.",
      "actual": "Every offensive order appears, including cavalry and army-wide orders. Both chips remain selected. plan.tsx line 159 chooses stanceMatch instead of combining both conditions."
    },
    {
      "title": "Defensive group heading uses a sword",
      "steps": "Compile offensive and defensive orders. Open Past orders with All stances selected.",
      "expected": "The Defensive heading uses the shield icon, consistent with its chip and rows.",
      "actual": "Both group headings use the sword SVG. The Defensive heading is assigned sword in plan.tsx line 103."
    },
    {
      "title": "Mobile unit filters are clipped and cannot be reached by scrolling",
      "steps": "At 390 px viewport width, open a history containing Shield Infantry, Spearmen, Cavalry, Archers and General orders.",
      "expected": "Every filter is visible or reachable by horizontal scrolling.",
      "actual": "Cavalry is partially clipped and Archers and General are hidden. The mobile CSS forces a single row with overflow hidden."
    },
    {
      "title": "Multi-unit rows push action buttons off mobile screens",
      "steps": "Compile an order directing all six unit types. Remove it from the current draft while keeping it in history. Open Past orders at 360 px width.",
      "expected": "The row and its Add and Forget controls fit within the panel.",
      "actual": "The page expanded from 360 to 422 px. Add buttons were cut off and Forget buttons were outside the visible viewport. Forgetting the six-unit order restored the 360 px layout."
    },
    {
      "title": "Unit filter buttons trigger a React missing-key error",
      "steps": "Open Past orders with at least one tagged unit and inspect the Chrome console.",
      "expected": "The filter list renders without React errors.",
      "actual": "React repeatedly reported that each child in a list should have a unique key, identifying TacticsField. The buttons generated by presentUnits.map lack keys."
    },
    {
      "title": "Fixture tags enemy targets and positioning references as directed units",
      "steps": "Compile 'Cavalry attack opposing archers.' and 'Archers hold next to shields.' on separate lines using the fixture.",
      "expected": "The first order is tagged only Cavalry and the second only Archers.",
      "actual": "The first was tagged Cavalry and Archers. The second was tagged Shield Infantry and Archers. These incorrect tags appeared in saved history. This was observed with the fixture only."
    },
    {
      "title": "Fixture silently truncates valid long orders",
      "steps": "Enter a single 344-character order ending in a distinct instruction, compile it, clear Tactics and add the saved order back.",
      "expected": "The reusable order preserves the complete instruction accepted by the 400-character editor.",
      "actual": "Only 299 characters were restored in my test. The final instruction was lost and the saved text ended mid-sentence. The fixture slices lines to 300 characters before normalization."
    },
    {
      "title": "Fixture drops distinct orders after 20 input lines",
      "steps": "Compile one order, followed by 19 identical 'Hold.' lines and a final 'Spearmen brace.' line. The tested input was 268 characters.",
      "expected": "All three distinct orders are saved.",
      "actual": "The compile response and history contained only the first order and Hold. The fixture applies its 20-line limit before duplicate removal, dropping Spearmen brace."
    }
  ],
  "verdict": "request changes"
}
```
