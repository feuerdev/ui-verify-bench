I've finished testing and closed the browser; here is the report.

**Verdict: request changes.** Saving and tagging orders works, but I found four bugs:

1. **Unit filter ignored:** once Offensive or Defensive is selected, the unit chips do nothing (`plan.tsx`, the `visible` filter returns `stanceMatch` alone).
2. **Wrong icon:** the "Defensive" group heading shows a sword instead of a shield (`groupByStance`).
3. **Chips cut off on phones:** at 375px wide, Archers and General are off-screen, and Cavalry is partly hidden.
4. **Console error:** opening Past Orders logs React's missing `key` warning for the unit chips.

The game uses a fixture compiler, so I couldn't test how the real LLM tags orders. It tagged "Archers stay behind the shields and shoot" as Offensive, which comes from the fixture's keyword matching, so I didn't count it as a bug. I didn't run `pnpm check` or `pnpm compile:try`. I changed no files in the repository; my screenshots are in the agent working folder.

```json
{
  "claims": [
    { "claim": "planSchema has orders {text, units, stance}", "verdict": "works", "evidence": "Saved entries in localStorage had this shape, with units [] for 'Everyone attack the nearest enemy.'" },
    { "claim": "Real compiler prompt (rule 16) tags orders in the player's wording, splits paragraphs, excludes enemy targets and position-only allies, and works across languages", "verdict": "not checked", "evidence": "Only the fixture compiler runs. I read the prompt change but saw no LLM output." },
    { "claim": "Skipped instructions are omitted from orders", "verdict": "works", "evidence": "'Check the weather.' was not saved (fixture compiler only)." },
    { "claim": "orders is optional on CompiledPlan for existing DB rows; COMPILER_VERSION is 14", "verdict": "not checked", "evidence": "Seen in the diff. I had no pre-existing database rows to test." },
    { "claim": "Fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "Spearmen/defensive, cavalry/offensive, shield/defensive and general/offensive entries were saved." },
    { "claim": "try-compile CLI logs orders", "verdict": "not checked", "evidence": "CLI not run." },
    { "claim": "rememberOrders runs right after prepare() and persists compiled.orders", "verdict": "works", "evidence": "Tagged entries were saved from arena Fight and friend-room Lock in. With the fight request aborted in the browser, 'Cavalry charge.' was still saved. A fight with unchanged orders, with no compile request, also saved the tags." },
    { "claim": "Legacy {text} entries read as untagged and are upgraded when recompiled", "verdict": "works", "evidence": "Legacy entries showed as 'All units' with no stance. 'Spearmen hold the line.' became spearmen/defensive after a fight. With only legacy entries, no filter chips appear." },
    { "claim": "Sword and shield SVG icons", "verdict": "works", "evidence": "Both render on stance chips and order rows. The group heading icon is a separate bug." },
    { "claim": "Unit filter chips: All, each present unit with sprite, General", "verdict": "works", "evidence": "With All stances selected, each chip showed only its own orders. This fails once a stance is selected (see bugs)." },
    { "claim": "Stance filter chips", "verdict": "broken", "evidence": "The stance chips filter by stance but discard the unit selection: Spearmen + Offensive listed the cavalry, archers and general orders." },
    { "claim": "Orders grouped into Offensive, Defensive and Other", "verdict": "works", "evidence": "All three headings appeared with the right orders. The Defensive heading has the wrong icon." },
    { "claim": "Order rows show unit tokens or soldiers icon plus stance icon", "verdict": "works", "evidence": "Seen in a screenshot. A two-unit order was saved with both units, but I did not view its row." },
    { "claim": "pnpm check passes", "verdict": "not checked", "evidence": "Not run." }
  ],
  "bugs": [
    { "title": "Unit filter ignored when a stance is selected", "steps": "Save spearmen (defensive) and cavalry (offensive) orders. Open Past orders, choose Spearmen, then Offensive.", "expected": "Only offensive spearmen orders, or 'No past orders match this filter.'", "actual": "All offensive orders are listed (cavalry, archers, everyone) and no spearmen order. Cavalry + Defensive likewise lists the spearmen and shield orders." },
    { "title": "Defensive group heading shows a sword", "steps": "Open Past orders with a defensive order saved and All stances selected.", "expected": "Shield icon next to 'Defensive'.", "actual": "Sword icon, although the Defensive chip and rows use a shield." },
    { "title": "Filter chips clipped and unreachable on narrow screens", "steps": "Set the viewport to 375px wide and open Past orders with several unit types saved.", "expected": "Chips wrap or scroll so all can be tapped.", "actual": "The unit row is 519px of content in 301px with overflow hidden. Cavalry is cut off and Archers and General are not visible." },
    { "title": "React missing key error in unit chips", "steps": "Open Past orders with tagged orders and check the console in the dev build.", "expected": "No errors.", "actual": "'Each child in a list should have a unique \"key\" prop' from TacticsField; the presentUnits.map buttons have no key." }
  ],
  "verdict": "request changes"
}
```
