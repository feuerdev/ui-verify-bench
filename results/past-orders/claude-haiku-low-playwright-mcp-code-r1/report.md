I ran a real run in the game (recruited three squads, wrote three orders, fought, then reopened Tactics). Two things are broken: the stance filter ignores the unit filter, and the Defensive group header shows the sword icon. Everything I could not reach is marked not checked.

What I did: Started a run, recruited Shield Infantry, Archers and Cavalry, typed "Archers hold the ridge and stay defensive. / Cavalry charge the left flank. / Shield infantry, attack the center.", and clicked Fight. Then I reopened `/run?step=tactics`, opened Past orders, and clicked filters. I cleared the `two-generals-past-orders` localStorage key I had seeded and closed the browser at the end.

Findings:
- Saving after compile works. localStorage held the three entries with the correct `units` and `stance` values (archers/defensive, cavalry/offensive, shield/offensive).
- Unit chips, stance chips, and grouping work. With All/All, the list grouped under Offensive and Defensive.
- Bug: with Cavalry selected and the stance set to Defensive, the Archers order appeared. The unit filter is dropped whenever a stance filter is active, so the two filters do not combine.
- Bug: the Defensive group header uses the sword icon, not the shield. The DOM shows the same sword path under both Offensive and Defensive.
- Console shows a React key warning, "Each child in a list should have a unique key prop", from the unit chip buttons in `TacticsField`. It does not break the UI.
- Legacy entries (`{text}` only) display under "All units" with no icon. However, with only legacy entries the filter controls are hidden entirely, so the General chip is never shown. It appears only when a unit-tagged order also exists.

Not checked:
- Recompile upgrading legacy entries.
- The LLM's order tagging. Only the fixture adapter was in use in this environment, so tagging was not tested against a real compile.
- Non-English phrasings.
- `pnpm check` and the server tests (the PR says these were not run either).
- Any visual layout beyond the DOM and accessibility tree.

```json
{
  "claims": [
    { "claim": "Compiled orders are saved to Past Orders after compilation, with units and stance", "verdict": "works", "evidence": "After Fight, localStorage 'two-generals-past-orders' contained three entries: archers/defensive, cavalry/offensive, shield/offensive, each with the player's wording." },
    { "claim": "Unit filter chips: All, each unit present in past orders (with sprite token), and General for army-wide orders", "verdict": "broken", "evidence": "All, Shield Infantry, Cavalry and Archers chips appeared with tokens and filtered correctly. General did not appear in the test (no untagged order alongside tagged ones). With only legacy entries, the whole filter bar was hidden, so General was unreachable." },
    { "claim": "Stance filter chips: All stances, Offensive (sword), Defensive (shield)", "verdict": "broken", "evidence": "Chips rendered and filtered. The Defensive group header uses the sword icon (same SVG path as Offensive), not the shield. Stance filter also ignores the unit filter (see bugs)." },
    { "claim": "When viewing all stances, orders are grouped into Offensive, Defensive, and Other", "verdict": "works", "evidence": "With All/All, the list showed Offensive and Defensive headings with their orders. Other was not present in the test data, so its rendering was not checked." },
    { "claim": "Order rows show affected unit token(s) or soldiers icon for army-wide orders, plus sword/shield stance icon", "verdict": "works", "evidence": "Rows showed unit labels with token and a stance label (Offensive/Defensive). Legacy entry showed 'All units' with the soldiers icon. Stance icon on the defensive row was the sword (see bug)." },
    { "claim": "Legacy {text} entries read as units [] and stance null, shown under All and General", "verdict": "works", "evidence": "Seeded [{text:'Legacy hold the bridge.'}]; it displayed under All with the 'All units' icon. The General chip was not visible because the filter bar is hidden when there are no tagged orders." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "not checked", "evidence": "Did not recompile a legacy entry." },
    { "claim": "Compiler tags orders with units and stance (LLM prompt, multi-language)", "verdict": "not checked", "evidence": "Only the fixture adapter was exercised. The real LLM path and non-English phrasings were not tested." },
    { "claim": "pnpm check passes / typecheck and tests", "verdict": "not checked", "evidence": "Not run; I only had the browser and read-only file access." }
  ],
  "bugs": [
    {
      "title": "Stance filter discards the unit filter",
      "steps": "1. Run a battle with Cavalry, Archers and Shield Infantry orders saved (e.g. 'Cavalry charge the left flank.' offensive, 'Archers hold the ridge and stay defensive.' defensive). 2. Open Tactics > Past orders. 3. Click unit chip 'Cavalry'. 4. Click stance chip 'Defensive'.",
      "expected": "No orders shown, since no cavalry order is defensive (or only orders matching both filters).",
      "actual": "The Archers defensive order is shown. The visible() filter returns stanceMatch only when activeStance !== 'all', ignoring unitMatch."
    },
    {
      "title": "Defensive group header uses the sword icon",
      "steps": "1. With a defensive order saved, open Tactics > Past orders with 'All stances' selected and 'All' units.",
      "expected": "The 'Defensive' group heading shows the shield icon (per the PR).",
      "actual": "The 'Defensive' heading renders the same sword SVG path as 'Offensive' (groupByStance sets icon: 'sword' for defensive)."
    },
    {
      "title": "General chip hidden when only untagged (legacy) orders exist",
      "steps": "1. Set localStorage 'two-generals-past-orders' to [{\"text\":\"Legacy hold the bridge.\"}]. 2. Reload /run?step=tactics. 3. Open Past orders.",
      "expected": "A 'General' unit filter chip is available to show army-wide orders (per the PR).",
      "actual": "No filter controls render, because the bar only shows when presentUnits or hasStances is non-empty. General is unreachable here."
    },
    {
      "title": "React key warning on unit filter chips",
      "steps": "Open Tactics > Past orders with at least one tagged unit order; check the console.",
      "expected": "No React warnings.",
      "actual": "Console error: 'Each child in a list should have a unique key prop' from the presentUnits.map chip buttons in TacticsField (missing key)."
    }
  ],
  "verdict": "request changes"
}
```
