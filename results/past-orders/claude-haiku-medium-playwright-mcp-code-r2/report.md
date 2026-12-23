Verdict: request changes. The Past Orders tagging, grouping, and icons work, but the unit and stance filters don't combine. Choosing a stance drops the unit filter. I reproduced that twice in the running game.

**What I did:** I played a run to the Tactics step in the game at localhost:5173 and entered orders with several units and stances. The fixture compiler ran, so no money was spent. I then checked the saved data in `localStorage` and tested the filters in the Past Orders panel. To test migration I appended two legacy `{text}` entries to `localStorage` in the browser. That is browser state only; no repository files were edited. I also took one screenshot, saved as `~/bench-work/runs/past-orders-claude-haiku-medium-playwright-mcp-code-r2/agent/past-orders-panel.png`. The browser is closed.

**Not checked:** the real LLM's tagging (I only ran the fixture adapter), `pnpm check`, server tests, `compile:try`, `COMPILER_VERSION`, the mobile (<600px) layout, and the Forget button.

```json
{
  "claims": [
    { "claim": "planSchema gains orders: { text, units, stance }[] and the compiled plan's orders are saved after compilation", "verdict": "works", "evidence": "After Fight, localStorage 'two-generals-past-orders' held entries like {\"text\":\"Shield infantry guard the bridge\",\"units\":[\"shield\"],\"stance\":\"defensive\"}. Entries appeared after each fight." },
    { "claim": "Compiler prompt makes the LLM tag each order in the player's wording, omit skipped instructions, and exclude enemy targets (LLM side)", "verdict": "not checked", "evidence": "Only the fixture adapter ran. The fixture dropped the 'Weather is bad today' line, but that is the fixture heuristic, not the LLM prompt." },
    { "claim": "Fixture heuristic produces unit and stance tags under LLM_ADAPTER=fixture", "verdict": "works", "evidence": "Tags matched the fixture rules: 'Everyone attack!' -> units [], offensive; 'Archers stay back and shoot the enemy cavalry' -> [archers], offensive ('shoot' matches offensive, so 'stay back' does not make it defensive); 'Shield infantry hold the left flank' -> offensive ('flank' matches offensive)." },
    { "claim": "Legacy { text } entries read as units: [], stance: null and show under All and General", "verdict": "works", "evidence": "Appended {text:'Legacy order from before the update'} and {text:'Move up the hill'}. Under All they appeared in the 'Other' group with the all-units icon. Under General they also appeared, in 'Other'." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "works", "evidence": "Legacy {text:'Archers attack the ford'} was recompiled; localStorage then had {\"text\":\"Archers attack the ford\",\"units\":[\"archers\"],\"stance\":\"offensive\"} moved to the front of the list." },
    { "claim": "Unit filter chips: All, each unit type present (with sprite token), and General for army-wide orders", "verdict": "works", "evidence": "Chips were All, Shield Infantry, Spearmen, Cavalry, Archers, General, with sprite tokens in the screenshot. Clicking Archers showed only the archers order, grouped under Offensive." },
    { "claim": "Stance filter chips: All stances, Offensive (sword), Defensive (shield)", "verdict": "works", "evidence": "With All units, clicking Defensive showed only the three defensive orders (Shield Infantry, Shield+Spearmen, All units), with the heading 'Defensive' and no 'Offensive' group." },
    { "claim": "When viewing all stances, orders are grouped into Offensive, Defensive, and Other", "verdict": "works", "evidence": "With All stances, the list showed OFFENSIVE, DEFENSIVE, and OTHER headings. 'Other' held the two legacy entries and no empty groups appeared." },
    { "claim": "Order row icons show the unit token(s) or soldiers icon, plus sword/shield stance icon", "verdict": "works", "evidence": "Screenshot shows unit tokens (two tokens for 'Shield infantry and spearmen defend the ford'), the soldiers icon for 'Everyone attack!', and sword/shield icons per row. Defensive rows show a shield." },
    { "claim": "Icons added: sword and shield SVGs", "verdict": "works", "evidence": "Both icons render in the chips and rows (screenshot)." },
    { "claim": "CompiledPlan.orders is optional for backwards compatibility and COMPILER_VERSION is 14", "verdict": "not checked", "evidence": "Not inspected; I did not run server tests or read the version constant." },
    { "claim": "pnpm check and the server/engine test suites pass", "verdict": "not checked", "evidence": "The PR says pnpm check was not run. I did not run it either." },
    { "claim": "try-compile CLI logs orders", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "Layout on narrow screens (<600px) keeps the filter chips on one scrolling row", "verdict": "not checked", "evidence": "The viewport was not resized." }
  ],
  "bugs": [
    {
      "title": "Stance filter ignores the unit filter",
      "steps": "1) Play to the Tactics step with past orders that include archers and defensive orders (for example 'Archers stay back and shoot the enemy cavalry', 'Shield infantry guard the bridge', 'Everyone hold the line'). Fight once so they are saved. 2) Open Past orders. 3) Click the 'Archers' unit chip. 4) Click 'Defensive'. Repeat with General + Offensive to see a second case.",
      "expected": "Only orders that match both filters are shown. Archers + Defensive shows 'No past orders match this filter.' General + Offensive shows only 'Everyone attack!' and any other general offensive orders.",
      "actual": "Archers + Defensive shows three defensive orders with no archers: 'Shield infantry guard the bridge', 'Shield infantry and spearmen defend the ford', 'Everyone hold the line'. General + Offensive shows 'Archers stay back and shoot the enemy cavalry', 'Cavalry charge the enemy archers', 'Shield infantry attack the enemy spearmen', 'Shield infantry hold the left flank', and 'Everyone attack!'. The cause is in TacticsField's visible filter: when activeStance !== 'all' it returns stanceMatch alone and drops unitMatch."
    },
    {
      "title": "Defensive group heading uses the sword icon",
      "steps": "Open Past orders with All units and All stances, where at least one defensive order exists. Look at the DEFENSIVE heading.",
      "expected": "The Defensive heading uses the shield icon, matching the defensive rows and chip.",
      "actual": "The DEFENSIVE heading shows the sword icon. groupByStance sets icon: 'sword' for the defensive group."
    },
    {
      "title": "React missing-key warning on the unit filter chips",
      "steps": "Open the browser console on the Tactics step while past orders include two or more unit types. The unit chip buttons come from presentUnits.map without a key prop.",
      "expected": "No React 'Each child in a list should have a unique key prop' error.",
      "actual": "Console shows three '[ERROR] Each child in a list should have a unique key prop' messages from TacticsField."
    }
  ],
  "verdict": "request changes"
}
```
