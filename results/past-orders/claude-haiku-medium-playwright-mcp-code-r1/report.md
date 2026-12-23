## Verification of the Past Orders PR (#196)

Most of the Past Orders UI works. Unit filter, stance filter, grouping, row icons, legacy entries, and tag saving on Fight all behaved as the PR describes. One filter combination is wrong, and there are two smaller issues. I recommend requesting changes for the filter bug.

**Method:** I opened the game in the browser and used the arena run to reach the Tactics step. I seeded `localStorage` with past-order entries, including one legacy `{ text }` entry, and used the in-game Fight action to compile and save. I read the PR diff for the code paths. I did not call the server API directly.

**Not checked:** `pnpm check` and the unit tests, since the PR says they haven't been run. The LLM compiler prompt (rule 16) and its behaviour on skipped, enemy, and ally-only instructions, since the running server appears to use the fixture adapter. `COMPILER_VERSION`. The Forget and "Add to orders" buttons beyond their initial states.

**Bugs found:**
1. **Unit filter is ignored when a stance filter is active.** In `plan.tsx` the `visible` filter returns `stanceMatch` alone once a stance is selected. The Shield Infantry chip stayed pressed while Offensive was selected, and the list showed Cavalry and "Everyone attack!" rows, not Shield Infantry orders.
2. **Defensive group header uses the sword icon.** `groupByStance` sets `icon: "sword"` for Defensive. The header in the DOM and in the screenshot shows a sword, while the Defensive rows show a shield.
3. **React missing-key warning on the unit chips.** The `presentUnits.map` button in `TacticsField` has no `key`. The console shows "Each child in a list should have a unique key prop" in the dev build. This is low severity.

**Screenshot:** I saved one screenshot to check the layout and then deleted it. The browser is closed.

```json
{
  "claims": [
    { "claim": "Compiled orders are saved to past orders with units and stance right after compilation (Fight)", "verdict": "works", "evidence": "After Fight, localStorage held the new entries with units and stance set, e.g. {text:\"Spearmen push forward\",units:[\"spearmen\"],stance:\"offensive\"} and {text:\"Shield infantry hold the ridge\",units:[\"shield\"],stance:\"defensive\"}." },
    { "claim": "Compiler tags each order with units and stance (fixture adapter heuristic in local dev)", "verdict": "works", "evidence": "The saved tags matched the fixture heuristic on the test orders. Two separate lines became two tagged orders." },
    { "claim": "Compiler prompt tags orders in the player's wording, omits skipped instructions, excludes enemy and positioning-only allies, and works across languages", "verdict": "not checked", "evidence": "The LLM was not run; only the fixture adapter's output was observed." },
    { "claim": "Legacy {text} entries load as units [] and stance null, shown under All and General", "verdict": "works", "evidence": "Seeded {text:\"Legacy order from old version\"}. It appeared in the 'Other' group under All and under the General chip." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "works", "evidence": "Seeded {text:\"Spearmen push forward\"} with no tags. After recompiling the same text, storage held units [\"spearmen\"] and stance \"offensive\"." },
    { "claim": "Unit filter chips: All, each unit present with its sprite token, and General for army-wide orders", "verdict": "works", "evidence": "Chips rendered for Shield Infantry, Spearmen, Cavalry, Archers and General, with token spans present. Each chip filtered correctly on its own. Combining with a stance filter is broken (see bug 1)." },
    { "claim": "Stance chips: All stances, Offensive (sword), Defensive (shield)", "verdict": "works", "evidence": "Offensive and Defensive chips appeared and filtered correctly. Their icons are rendered as SVGs." },
    { "claim": "With All stances, orders are grouped into Offensive, Defensive and Other", "verdict": "works", "evidence": "The three headings appeared with the expected rows. 'Other' held the untagged legacy order and empty groups were hidden." },
    { "claim": "Order rows show the unit token (or soldiers icon for army-wide orders) and the sword/shield stance icon", "verdict": "works", "evidence": "Rows had one unit token each, with title 'Spearmen' or 'Shield Infantry', and a stance element with class offensive or defensive. Army-wide rows had title 'All units'. The screenshot showed the token and stance icon on each row." },
    { "claim": "Sword and shield icons are used for stance (Offensive uses sword, Defensive uses shield)", "verdict": "broken", "evidence": "Row stance icons are correct, but the Defensive group heading renders a sword SVG, the same path as the Offensive heading. See bug 2." },
    { "claim": "Saving happens after compilation and before the battle starts", "verdict": "works", "evidence": "Storage updated after Fight, and the page moved to the battle screen after the save." }
  ],
  "bugs": [
    {
      "title": "Unit filter is ignored when a stance filter is selected",
      "steps": "Have past orders: a Shield Infantry defensive order, a Cavalry offensive order, and an army-wide offensive order. Open Past orders on the Tactics step. Click the 'Shield Infantry' unit chip, then the 'Offensive' stance chip.",
      "expected": "Only offensive orders that involve Shield Infantry are shown. None exist, so the list should show 'No past orders match this filter.'",
      "actual": "The list shows 'Cavalry, flank them' and 'Everyone attack!'. The Shield Infantry chip stays pressed but is not applied. Cause: the visible filter in plan.tsx returns stanceMatch alone when a stance is active."
    },
    {
      "title": "Defensive group heading uses the sword icon",
      "steps": "Have a defensive order such as 'Shield infantry, hold the ridge'. Open Past orders with All stances selected and inspect the 'Defensive' heading.",
      "expected": "The Defensive heading uses the shield icon, matching the Defensive stance icon on the rows.",
      "actual": "The heading renders the sword SVG, the same as the Offensive heading. Cause: groupByStance sets icon: \"sword\" for the defensive group."
    },
    {
      "title": "React missing key warning on unit filter chips",
      "steps": "Open the Tactics step with at least one past order that has units, open Past orders, and check the browser console (dev build).",
      "expected": "No React warnings.",
      "actual": "Console error: 'Each child in a list should have a unique \"key\" prop ... passed a child from TacticsField'. Cause: the presentUnits.map button has no key. Low severity, dev only."
    }
  ],
  "verdict": "request changes"
}
```
