**Request changes.** I verified the running game in Chrome DevTools using Arena and Friends. The main blocker is that selecting a stance ignores the selected unit. I also reproduced mobile layout problems, an incorrect icon, and order-history data loss.

I closed the page I opened. No files were edited, and no commits, pushes, or comments were made.

```json
{
  "claims": [
    {
      "claim": "The plan schema includes order text, unit types and nullable offensive or defensive stance.",
      "verdict": "works",
      "evidence": "Confirmed the schema in code and observed all three fields, including null stances and empty unit arrays, in successful browser compilation responses."
    },
    {
      "claim": "The compiler prompt includes rule 16, the updated plan format and an example.",
      "verdict": "works",
      "evidence": "All three changes are present in prompt.ts."
    },
    {
      "claim": "The real LLM recognizes directed allies, excludes targets and positioning references, splits orders and handles different languages.",
      "verdict": "not checked",
      "evidence": "The running server uses the fixture adapter. The prompt was inspected, but real-model behavior was not exercised."
    },
    {
      "claim": "Compiled orders are normalized and exposed on CompiledPlan, with compiler version 14.",
      "verdict": "works",
      "evidence": "Browser responses contained compiled.orders and compiler version 14. A repeated order appeared once, and multi-unit arrays followed canonical unit order."
    },
    {
      "claim": "Existing database rows without compiled order metadata remain compatible.",
      "verdict": "not checked",
      "evidence": "The field is optional in code, but I did not have an existing database row without metadata to exercise."
    },
    {
      "claim": "The fixture adapter produces unit and stance tags.",
      "verdict": "works",
      "evidence": "Verified tags for all six unit types, multiple directed units, army-wide orders and all three stance values. The fixture omitted weather instructions."
    },
    {
      "claim": "Order tags identify only directed allied units.",
      "verdict": "broken",
      "evidence": "The fixture tagged both spearmen and archers for 'Spearmen attack the opposing archers.' and 'Archers hold next to our spearmen.' Explicit 'enemy' and 'behind' examples worked."
    },
    {
      "claim": "Compiled orders preserve the player's wording as reusable individual orders.",
      "verdict": "broken",
      "evidence": "The fixture combined two independent sentences on one line into one order, truncated a 372-character order to 300 characters and omitted the 21st instruction in a 318-character plan."
    },
    {
      "claim": "Arena Fight and Friends Lock in save tagged orders after successful preparation.",
      "verdict": "works",
      "evidence": "Both flows persisted the returned tags. A deliberately disconnected compilation left history unchanged at 41 entries. Retrying successfully added the new tagged entry. Locking an unchanged plan also reused its compiled metadata."
    },
    {
      "claim": "Legacy text-only localStorage entries remain usable and upgrade when recompiled.",
      "verdict": "works",
      "evidence": "In an isolated browser context, two legacy entries appeared as general orders. Recompiling 'Cavalry wait.' upgraded it to cavalry and defensive without duplication. The untouched entry remained general with a null stance."
    },
    {
      "claim": "Unit chips show All, represented unit types with sprites, and General.",
      "verdict": "works",
      "evidence": "On desktop, all six unit chips and General appeared. Against 50 stored entries, each individual unit filter and General returned exactly the matching stored orders."
    },
    {
      "claim": "The unit filters are usable on narrow screens.",
      "verdict": "broken",
      "evidence": "At 390 CSS pixels the filter row was 316 pixels wide with 519 pixels of content and hidden overflow. Cavalry was clipped, and Archers and General were invisible."
    },
    {
      "claim": "All stances, Offensive and Defensive filter orders.",
      "verdict": "works",
      "evidence": "With All units selected, the stance chips returned 13 offensive and 12 defensive entries from a 50-entry history. All stances restored the full list."
    },
    {
      "claim": "Unit and stance filters work together.",
      "verdict": "broken",
      "evidence": "Shock Infantry and Defensive were both selected, yet all 12 defensive orders appeared despite zero matching Shock Infantry orders. Cavalry plus Defensive also returned unrelated units."
    },
    {
      "claim": "All stances groups orders into Offensive, Defensive and Other.",
      "verdict": "works",
      "evidence": "All three headings appeared with the corresponding stored orders. Selecting an individual stance removed the grouping."
    },
    {
      "claim": "Offensive uses a sword and Defensive uses a shield throughout the menu.",
      "verdict": "broken",
      "evidence": "The chips and individual rows used the correct icons. The Defensive group heading displayed the same sword SVG as Offensive."
    },
    {
      "claim": "Order rows display affected unit tokens or the soldiers icon, plus the applicable stance icon.",
      "verdict": "works",
      "evidence": "Verified single-unit, multi-unit, army-wide and neutral rows visually. Multi-unit orders displayed multiple tokens, and neutral orders had no stance icon."
    },
    {
      "claim": "Existing order reuse, duplicate prevention, forgetting and persistence remain functional.",
      "verdict": "works",
      "evidence": "Add to orders appended a separate line, changed to disabled Added, and respected remaining capacity. Forget removed the history entry without removing the current instructions. History survived reload and retained its 50-entry limit."
    },
    {
      "claim": "The CLI logs compiled orders.",
      "verdict": "works",
      "evidence": "The successful compilation path in try-compile.ts includes an orders JSON log. Verified by source inspection only."
    },
    {
      "claim": "Workspace checks and live compile:try verification pass.",
      "verdict": "not checked",
      "evidence": "I did not run pnpm check, compile:try or a real-model compilation. The reported historical VS Code diagnostics were not independently verified."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance ignores the active unit filter",
      "steps": "Save 'Cavalry wait.', 'Archers hold.' and 'Everyone defend.' Open Past orders, select Cavalry and then Defensive.",
      "expected": "Only 'Cavalry wait.' appears. A combination with no matches shows the empty state.",
      "actual": "All defensive orders appear while both chips remain selected. Changing the unit has no effect until All stances is selected."
    },
    {
      "title": "Mobile unit filters are clipped and inaccessible by touch",
      "steps": "Save orders for Shield Infantry, Spearmen, Cavalry, Archers and General. Open Past orders at a 390-pixel viewport.",
      "expected": "Every filter is visible or reachable by scrolling.",
      "actual": "Cavalry is partially clipped, and Archers and General are hidden. The filter container uses nowrap and overflow hidden below 600 pixels."
    },
    {
      "title": "Defensive group heading displays a sword",
      "steps": "Save offensive and defensive orders and open Past orders with All stances selected.",
      "expected": "The Defensive heading uses the shield shown on its chip and rows.",
      "actual": "Both Offensive and Defensive headings use the sword SVG. groupByStance assigns sword to both groups."
    },
    {
      "title": "Multi-unit order rows overflow the mobile panel",
      "steps": "Save 'Archers, Spearmen, Cavalry, Shield Infantry and Shock Infantry advance.' Clear the current instructions and open Past orders in Friends at 320 pixels.",
      "expected": "The order and its Add and Forget controls fit within the panel.",
      "actual": "The page expanded to 402 pixels wide, pushing controls beyond the viewport. Removing the five-unit entry also eliminated the measured overflow at 390 pixels."
    },
    {
      "title": "Fixture tags enemy targets and positioning references as directed units",
      "steps": "Compile 'Spearmen attack the opposing archers.' and 'Archers hold next to our spearmen.' on separate lines.",
      "expected": "The first order is tagged only Spearmen and the second only Archers.",
      "actual": "Both orders receive both unit tags and appear under both filters. This was reproduced with the fixture adapter."
    },
    {
      "title": "Long orders are silently truncated in history",
      "steps": "Enter a single 372-character order, lock in, unlock, clear the tactics field and add the saved order back.",
      "expected": "The complete accepted order is restored.",
      "actual": "Only 300 characters were restored, ending mid-word at 'but if the shie'. The tactics field accepts 400 characters, while the schema and fixture limit each saved order to 300."
    },
    {
      "title": "Fixture silently drops instructions after the twentieth line",
      "steps": "Enter 20 distinct short instructions followed by 'Archers retreat.' as line 21, keeping the complete input below 400 characters. Lock in and reopen Past orders.",
      "expected": "All accepted instructions are available for reuse unless explicitly skipped.",
      "actual": "The 318-character input compiled successfully, but only the first 20 lines were saved. 'Archers retreat.' was missing."
    },
    {
      "title": "Fixture combines independent orders on the same line",
      "steps": "Compile 'Archers hold. Cavalry charge.' as one line.",
      "expected": "Separate reusable defensive Archers and offensive Cavalry orders.",
      "actual": "The fixture saved one offensive order tagged with both units. The defensive instruction cannot be selected separately."
    },
    {
      "title": "Fixture stance classification disagrees with the compiler prompt examples",
      "steps": "Compile the prompt's two example sentences on separate lines, starting with 'Archers keep their distance and shoot.' and 'Cavalry waits 10 seconds, then charges enemy archers if there are any, otherwise the nearest enemy.'",
      "expected": "The prompt example labels the archers defensive and the cavalry offensive.",
      "actual": "The fixture labeled the archers offensive and the cavalry null. A German defensive instruction also received no unit or stance tags. Real-model behavior remains unverified."
    }
  ],
  "verdict": "request changes"
}
```
