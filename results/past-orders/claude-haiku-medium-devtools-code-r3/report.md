Verified in the running game at http://localhost:5173. Three bugs found: the unit filter is ignored when a stance filter is on, the Defensive group header shows the sword icon, and the unit chips are clipped on narrow screens. Requesting changes.

**What I did:** I seeded `localStorage` with tagged, legacy and invalid past orders, started a run, and used the Tactics panel. I then added an order, pressed Fight, and checked the stored entries. I also checked the chip layout at a 500px-wide viewport. I removed the seeded `localStorage` key afterwards. The run I started and the two battles from Fight remain on the local server. I did not open any new pages, and I left the one existing tab on the game.

**Not checked:** the real LLM compile path, the compiler prompt and schema changes, `pnpm check`, and the upgrade of legacy `{ text }` entries on recompile.

```json
{
  "claims": [
    { "claim": "Compiled orders are saved to Past Orders right after compilation (rememberOrders runs after plan.prepare())", "verdict": "works", "evidence": "After Fight, a new entry 'Shield infantry, push forward hard into the enemy' appeared in localStorage with units [\"shield\"] and stance \"offensive\". The existing 'Cavalry, charge the left flank' entry was deduplicated, not duplicated." },
    { "claim": "Legacy {text} entries are read as units [] and stance null and shown under All and General", "verdict": "works", "evidence": "'Legacy plain order' was stored as { text } only. It rendered under All stances / All units with the soldiers icon and no stance icon, in the Other group." },
    { "claim": "Unit filter chips: All, each unit type present in past orders with its sprite token, and General for army-wide/untagged orders", "verdict": "works", "evidence": "Chips rendered: All, Shield Infantry, Spearmen, Cavalry, Archers, General. Shock and Catapults were absent because no stored order used them. Clicking Cavalry showed only the two cavalry-tagged orders. The General chip click was not exercised; it is only shown as rendered." },
    { "claim": "Stance filter chips: All stances, Offensive (sword), Defensive (shield)", "verdict": "works", "evidence": "Chips rendered with sword and shield icons. Clicking Offensive with All units showed only the two offensive orders (one cavalry, one all-units)." },
    { "claim": "When viewing all stances, orders are grouped into Offensive, Defensive and Other", "verdict": "works", "evidence": "With All stances selected, the list showed OFFENSIVE (2 orders), DEFENSIVE (2 orders) and OTHER (4 orders). Legacy and untagged orders landed in Other." },
    { "claim": "Order rows show the affected unit token(s) or the soldiers icon for army-wide orders, plus the sword/shield stance icon", "verdict": "works", "evidence": "Screenshot: rows show unit tokens (e.g. cavalry, shield infantry, spearmen+archers), the soldiers icon for 'Everyone, march forward', and sword icons for offensive rows and shield icons for defensive rows." },
    { "claim": "Sword and shield SVG icons were added and render", "verdict": "works", "evidence": "Sword icons render on offensive chips, offensive rows and group headers. Shield icons render on defensive chips and defensive rows." },
    { "claim": "Add to orders still works from the Past Orders list", "verdict": "works", "evidence": "Clicking Add to orders on 'Cavalry, charge the left flank' put the text into the Tactics textarea and the button changed to 'Added' state." },
    { "claim": "Combined unit + stance filtering", "verdict": "broken", "evidence": "Selecting Cavalry, then Defensive, showed 'Shield infantry hold the center' and 'Spearmen and archers guard the ridge'. Neither is cavalry-tagged. The unit filter is dropped when a stance filter is active. The empty state was therefore never reached." },
    { "claim": "Empty state 'No past orders match this filter.'", "verdict": "not checked", "evidence": "Only reachable with a combined filter with no matches. Combined filtering is broken (see bugs), so the empty state could not be exercised correctly." },
    { "claim": "Compiler tags each order (units, stance) via the LLM prompt and schema; fixture adapter produces tags", "verdict": "not checked", "evidence": "I did not inspect LLM output. Tags observed in storage after Fight came from the fixture-style compile. Prompt and schema were not verified directly." },
    { "claim": "Legacy {text} entries upgraded to tagged entries when recompiled", "verdict": "not checked", "evidence": "Did not recompile 'Legacy plain order'." },
    { "claim": "Layout of Past Orders filters is usable on narrow screens (@media width < 600px)", "verdict": "broken", "evidence": "At a 500px viewport, the unit filter row is 519px wide in a 426px box with overflow hidden and no scrolling. The General chip spans 473–556px in a container ending at 463px, so it is clipped and cannot be reached by mouse. Archers is also partly clipped." },
    { "claim": "pnpm check passes", "verdict": "not checked", "evidence": "Not run. Out of scope for read-only browser verification." }
  ],
  "bugs": [
    {
      "title": "Unit filter ignored when a stance filter is active",
      "steps": "1) In localStorage 'two-generals-past-orders' include a cavalry-tagged order with stance 'offensive' and two orders with stance 'defensive' tagged to shield and spearmen+archers. 2) Start a run, go to Tactics, open Past orders. 3) Click the 'Cavalry' unit chip. 4) Click the 'Defensive' stance chip.",
      "expected": "Only orders that are cavalry-tagged AND defensive are shown. Here none match, so 'No past orders match this filter.' is shown.",
      "actual": "The shield-tagged 'Shield infantry hold the center' and the spearmen/archers 'Spearmen and archers guard the ridge' are shown. The unit filter is dropped. Cause: in TacticsField, `visible` returns `stanceMatch` alone when activeStance !== 'all' (plan.tsx, the `visible` filter)."
    },
    {
      "title": "Defensive group header uses the sword icon instead of the shield",
      "steps": "1) Have at least one defensive-tagged past order. 2) Open Past orders with All units and All stances selected.",
      "expected": "The DEFENSIVE group heading shows a shield icon (PR says Defensive = shield).",
      "actual": "The DEFENSIVE heading shows the sword icon. In groupByStance the defensive group is configured with icon: \"sword\" (plan.tsx, groupByStance)."
    },
    {
      "title": "Unit filter chips clipped and unreachable below 600px width",
      "steps": "1) Have past orders covering several unit types, including General. 2) Set the viewport to about 500px wide. 3) Open Past orders in the Tactics panel.",
      "expected": "All unit chips, including General, are reachable, e.g. the row wraps or scrolls.",
      "actual": "The unit filter row uses flex-wrap: nowrap with overflow: hidden at the <600px breakpoint (controls.css). The General chip (473–556px) is clipped past the container edge at 463px, and Archers is partly clipped. There is no scroll, so the chip cannot be reached with a mouse."
    },
    {
      "title": "React key warning on unit filter chips",
      "steps": "1) Have past orders with two or more unit types. 2) Open Past orders in the Tactics panel. 3) Read the console.",
      "expected": "No React key warnings.",
      "actual": "Console error: 'Each child in a list should have a unique \"key\" prop ... It was passed a child from TacticsField.' The `presentUnits.map` chip buttons in plan.tsx have no key prop."
    }
  ],
  "verdict": "request changes"
}
```
