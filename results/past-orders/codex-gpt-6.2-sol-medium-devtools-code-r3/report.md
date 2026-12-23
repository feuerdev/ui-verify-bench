```json
{
  "claims": [
    {
      "claim": "The plan schema supports order text, unit types, and offensive, defensive, or null stance. The compiler exposes normalized orders and uses version 14.",
      "verdict": "works",
      "evidence": "The commit defines those fields and stance values, trims and deduplicates order text, canonicalizes unit lists, exposes optional CompiledPlan.orders, and sets COMPILER_VERSION to 14. Live compilations produced all three stance values."
    },
    {
      "claim": "The compiler prompt requests the player's own wording, separate reusable orders, omission of skipped instructions, and tags for directed allies only.",
      "verdict": "works",
      "evidence": "Rule 16, the output format, and the worked example specify those requirements."
    },
    {
      "claim": "The production compiler follows the metadata rules across languages and phrasings.",
      "verdict": "not checked",
      "evidence": "The running game used the fixture compiler."
    },
    {
      "claim": "The fixture produces tagged orders and omits skipped instructions.",
      "verdict": "works",
      "evidence": "Arena saved five submitted lines with their original wording and omitted 'Change the weather.' The saved entries included one-unit and two-unit orders, an army-wide order, and all three stance values."
    },
    {
      "claim": "Only directed allied units are tagged.",
      "verdict": "broken",
      "evidence": "The fixture excluded enemy archers from 'Cavalry charge enemy archers' and excluded cavalry from 'Archers hold behind cavalry.' It tagged both Archers and Cavalry for 'Archers stay near our cavalry.'"
    },
    {
      "claim": "Attacking orders receive an offensive stance.",
      "verdict": "broken",
      "evidence": "The fixture saved 'Cavalry attacks enemy archers.' with a null stance. The order appeared under Other."
    },
    {
      "claim": "FightAction saves compiled order metadata through the Arena and Friends planning flows.",
      "verdict": "works",
      "evidence": "Arena Fight saved tagged orders and opened a playable battle. Friends Lock in saved new tagged orders while the room was still waiting for an opponent. The commit places the save after prepare and before the fight or lock action."
    },
    {
      "claim": "Tagged orders persist in browser storage and remain reusable.",
      "verdict": "works",
      "evidence": "The same five Arena orders appeared after a full reload. In Friends, Add to orders inserted the selected line and switched its button to disabled Added. Forget removed the selected test entries from the menu and browser storage."
    },
    {
      "claim": "Legacy text-only browser entries appear under All and General and are upgraded on recompilation.",
      "verdict": "not checked",
      "evidence": "The source defaults missing units to an empty list and missing stance to null, and merges new metadata ahead of matching saved text. The isolated browser session started with no legacy entries."
    },
    {
      "claim": "Existing database rows without order metadata remain compatible.",
      "verdict": "not checked",
      "evidence": "CompiledPlan.orders is optional and the browser has a fallback for missing metadata. No existing database row without metadata was exercised."
    },
    {
      "claim": "Past Orders shows All, the unit types present with sprite tokens, and General for army-wide orders.",
      "verdict": "broken",
      "evidence": "All, Cavalry, Archers, and General worked individually in mixed history, and the unit chips rendered sprite tokens. With only army-wide orders saved, All and General disappeared. At a 390 px viewport with more tagged units, the chip strip clipped several filters completely."
    },
    {
      "claim": "Offensive and Defensive chips filter orders within the selected unit filter.",
      "verdict": "broken",
      "evidence": "Stance chips filtered correctly with All units selected. With Cavalry and Defensive both pressed, the menu showed an Archers-only order and an army-wide order."
    },
    {
      "claim": "All stances groups orders into Offensive, Defensive, and Other with the corresponding stance icons.",
      "verdict": "broken",
      "evidence": "All three groups appeared and contained the expected rows for the first Arena test. The Defensive heading used the same sword SVG as Offensive, while the Defensive chip and rows used a shield."
    },
    {
      "claim": "Order rows render affected unit tokens or a soldiers icon, plus the applicable sword or shield.",
      "verdict": "works",
      "evidence": "The multi-unit order rendered two sprite tokens and a sword. The army-wide defensive order rendered soldiers and a shield. The neutral row rendered its Archers token without a stance icon."
    },
    {
      "claim": "The compile:try CLI prints order metadata.",
      "verdict": "not checked",
      "evidence": "The source logs compiled.orders. The CLI was not run and the checkout had no .env or node_modules."
    },
    {
      "claim": "Automated repository checks pass.",
      "verdict": "not checked",
      "evidence": "This checkout had no node_modules. I did not run pnpm check or repeat the reported VS Code diagnostics."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance overrides the selected unit",
      "steps": "Save 'Cavalry charge enemy archers.', 'Archers hold behind cavalry.', and 'Everyone wait at the start.' Open Past Orders, select Cavalry, then select Defensive.",
      "expected": "With both filters selected, show only defensive orders directed at cavalry. This history should show the empty state.",
      "actual": "Both chips stay pressed, but the menu shows the Archers-only and army-wide defensive orders."
    },
    {
      "title": "The Defensive group heading shows a sword",
      "steps": "Save an offensive order and a defensive order. Open Past Orders with All stances selected.",
      "expected": "The Defensive heading uses the shield shown on its chip and rows.",
      "actual": "Both group headings show the sword."
    },
    {
      "title": "Unit filters are clipped on narrow screens",
      "steps": "Save orders for several unit types and an army-wide order. At a 390 px mobile viewport, open Tactics and Past Orders.",
      "expected": "All unit filters are visible or reachable by touch.",
      "actual": "The unit chip strip was 316 px wide with 613 px of content and hidden overflow. Cavalry was partially clipped, and Archers, Catapults, and General were fully clipped."
    },
    {
      "title": "All and General disappear from army-wide-only history",
      "steps": "Save an army-wide order such as 'Everyone wait at the start.' Open Past Orders with only army-wide orders saved.",
      "expected": "The unit filter displays All and General.",
      "actual": "The orders are visible, but only the stance filters are displayed."
    },
    {
      "title": "Fixture tags an ally used only for positioning",
      "steps": "With archers and cavalry in your army, compile 'Archers stay near our cavalry.' and open Past Orders.",
      "expected": "Only Archers is tagged.",
      "actual": "The order is tagged with both Cavalry and Archers."
    },
    {
      "title": "Fixture misses the offensive stance for 'attacks'",
      "steps": "Compile 'Cavalry attacks enemy archers.' and open Past Orders.",
      "expected": "The order is Offensive and displays a sword.",
      "actual": "The saved stance is null and the order appears under Other."
    },
    {
      "title": "Opening tagged history emits a React list-key error",
      "steps": "Save unit-tagged orders, reload, and open Past Orders with the DevTools console visible.",
      "expected": "The filter chips render without a React list-key diagnostic.",
      "actual": "React logs 'Each child in a list should have a unique \"key\" prop' and identifies TacticsField."
    }
  ],
  "verdict": "request changes"
}
```
