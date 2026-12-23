I checked the PR in the running game, and the verdict is **request changes**. The core flow works: compiled orders are tagged and saved, the list groups by stance, and icons render. Four problems are real bugs: the stance filter ignores the unit filter, the Defensive heading shows a sword, the General chip disappears when no order has unit tags, and the unit chips are clipped on a 390px-wide screen.

**What I did:** I started a run on the local server (round 5 now), recruited four squads, and fought several rounds with fixture compiles. I then read the Past Orders menu on desktop and at 390px, and tested legacy entries by editing localStorage. Those edits are the only changes I made to browser state, and I removed the test key afterwards. The tab is back at about:blank. I opened no new pages. The server run I created can't be undone from the UI.

**Things I could not check or that do not count against the PR:**
- The Vite dev server serves modules from `~/bench-work/game-past-orders`, which is outside the two folders I was allowed to read. I did not read it. The PR's UI is visibly live in the page, so I treated the running app as the PR build.
- My first attempt filled the tactics box with `fill`. It showed "Saved", but no save request was sent, and the fight compiled with empty instructions and stored `[]`. Typing the same text with key input saved correctly. The tactics save path is not part of this PR, so I did not count it as a bug.
- The fixture is a keyword heuristic. It tagged "Everyone attacks." as neither offensive nor defensive, because `\battack\b` does not match "attacks". That is a limit of the dev-only fixture.

```json
{
  "claims": [
    { "claim": "planSchema gains orders: { text, units, stance }[] with units limited to allied UnitTypes and stance offensive | defensive | null", "verdict": "works", "evidence": "With LLM_ADAPTER=fixture, the compile response was accepted and stored entries had the shape {text, units, stance}. The line 'Shield infantry hold the line. Cavalry charge the nearest enemy. Archers keep their distance and shoot. Spearmen brace against cavalry. Everyone attacks the enemy archers.' was stored with units [\"shield\",\"cavalry\"], which excludes the enemy archers. Checked on the fixture path only." },
    { "claim": "Compiler prompt (rule 16, plan format, example) makes the LLM tag each order, omit skipped instructions, exclude enemy targets, and work across languages", "verdict": "not checked", "evidence": "No LLM was called; the fixture adapter replaces it, so the prompt's behaviour was not exercised." },
    { "claim": "orders is normalized and exposed on CompiledPlan, and COMPILER_VERSION is bumped to \"14\"", "verdict": "works", "evidence": "The compile response for the arena run had compiled.orders present and signature {\"compiler\":\"14\",...}. Trimming and de-duplication of orders were not tested directly." },
    { "claim": "Fixture adapter gives unit and stance tags under LLM_ADAPTER=fixture", "verdict": "works", "evidence": "Stored tags included units [\"cavalry\"] with stance offensive, units [\"spearmen\"] with stance defensive, and units [] with stance null for 'Everyone attacks.'. Caveat: 'attacks' was not recognised as offensive, so the fixture leaves that order untagged." },
    { "claim": "try-compile logs orders", "verdict": "not checked", "evidence": "The CLI was not run; pnpm and node are not available in this environment." },
    { "claim": "rememberOrders runs right after plan.prepare() and persists compiled.orders", "verdict": "works", "evidence": "After Fight, localStorage 'two-generals-past-orders' held tagged entries, e.g. {\"text\":\"Cavalry charge the nearest enemy.\",\"units\":[\"cavalry\"],\"stance\":\"offensive\"}. The earlier empty store came from a compile with empty instructions (see notes in the report, not a bug in this PR)." },
    { "claim": "Legacy { text } entries are read as units [] and stance null, shown under All and General", "verdict": "broken", "evidence": "With storage set to [{\"text\":\"Legacy order from before tags\"}], the row appeared under the Past orders list, but no filter chips rendered at all, so General could not be selected. The unit filter row is only rendered when at least one order has units." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "works", "evidence": "Storage had [{\"text\":\"Cavalry charge the nearest enemy.\"}]. After a Fight it became {\"text\":\"Cavalry charge the nearest enemy.\",\"units\":[\"cavalry\"],\"stance\":\"offensive\"}." },
    { "claim": "Added sword and shield SVG icons", "verdict": "works", "evidence": "The sword and shield icons render on the stance chips, the order rows and the Offensive/Defensive headings (desktop screenshot)." },
    { "claim": "Unit filter chips: All, each unit type present in past orders with its sprite token", "verdict": "works", "evidence": "Chips All, Shield Infantry, Spearmen, Cavalry, Archers rendered with token icons. Selecting Cavalry showed only the two cavalry-tagged rows. Catapult was absent because no past order used it." },
    { "claim": "General chip for army-wide or untagged orders", "verdict": "broken", "evidence": "With only an army-wide order tagged (units []), the unit chip row was not rendered, so there was no General or All chip, only the stance chips. With only legacy untagged entries, the same happened. With mixed data, General appeared and filtered correctly to 'Everyone attacks.'" },
    { "claim": "Stance filter chips: All stances, Offensive (sword), Defensive (shield)", "verdict": "works", "evidence": "The three chips rendered; Offensive showed the sword icon and Defensive showed the shield icon. Selecting Offensive showed only offensive rows." },
    { "claim": "With all stances shown, orders are grouped into Offensive, Defensive and Other", "verdict": "works", "evidence": "Headings OFFENSIVE (cavalry, archers, combined row), DEFENSIVE (shield, spearmen), OTHER ('Everyone attacks.') were shown in that order. The Defensive heading uses the sword icon (see bug)." },
    { "claim": "Order rows show the affected unit token(s) or the soldiers icon for army-wide orders, plus a sword or shield stance icon", "verdict": "works", "evidence": "Desktop screenshot: cavalry and archers rows show a unit token and sword; shield and spearmen rows show a unit token and shield; 'Everyone attacks.' shows the soldiers icon under OTHER." },
    { "claim": "pnpm check passes", "verdict": "not checked", "evidence": "Not run; pnpm and node are not available in this environment." }
  ],
  "bugs": [
    {
      "title": "Stance filter ignores the unit filter",
      "steps": "Open Tactics > Past orders with the orders 'Cavalry charge the nearest enemy.' (cavalry, offensive), 'Shield infantry hold the line.' (shield, defensive) and 'Spearmen brace against cavalry.' (spearmen, defensive). Click the Cavalry unit chip, then click Defensive.",
      "expected": "Only orders that are both cavalry and defensive are shown. With none matching, the 'No past orders match this filter.' message appears.",
      "actual": "The list shows 'Shield infantry hold the line.' and 'Spearmen brace against cavalry.' with the Cavalry chip still pressed. Choosing Spearmen then Offensive shows the cavalry and archers offensive rows. The unit filter is dropped whenever a stance filter is active (visible = activeStance === 'all' ? unitMatch : stanceMatch in plan.tsx)."
    },
    {
      "title": "Defensive group heading uses the sword icon",
      "steps": "Open Past orders with at least one defensive order and leave All stances selected.",
      "expected": "The DEFENSIVE heading shows the shield icon, matching the Defensive chip and row icons (PR says Defensive uses shield).",
      "actual": "The DEFENSIVE heading's SVG is the sword path (groupByStance sets icon: 'sword' for the defensive group)."
    },
    {
      "title": "General chip and unit filter row disappear when no order has unit tags",
      "steps": "Set localStorage 'two-generals-past-orders' to [{\"text\":\"Legacy order from before tags\"}] (or to [{\"text\":\"Everyone attacks.\",\"units\":[],\"stance\":\"offensive\"}]), open /run?step=tactics and click Past orders.",
      "expected": "A unit filter row containing All and General, with the legacy or army-wide order visible under General.",
      "actual": "No unit filter row renders. Only the row itself and the 'Add to orders' and × buttons appear, so General cannot be selected. The row is gated on presentUnits.length > 0 in TacticsField."
    },
    {
      "title": "Unit filter chips are clipped and unreachable on narrow screens",
      "steps": "Set the viewport to 390x844 (mobile). Have past orders for shield, spearmen, cavalry, archers and General. Open Past orders.",
      "expected": "All unit chips are reachable, by wrapping or by scrolling.",
      "actual": "The unit chip row is 519px wide inside a 316px box with overflow: hidden (from the @media (width < 600px) rule that sets flex-wrap: nowrap). Chips after Cavalry, including Archers and General, are clipped, and there is no way to scroll to them."
    },
    {
      "title": "React key warning from the unit filter chips",
      "steps": "Open the Tactics panel with at least two unit types in past orders, then open Past orders.",
      "expected": "No console errors.",
      "actual": "Console error 'Each child in a list should have a unique \"key\" prop' from TacticsField. The presentUnits.map(...) chip buttons have no key."
    }
  ],
  "verdict": "request changes"
}
```
