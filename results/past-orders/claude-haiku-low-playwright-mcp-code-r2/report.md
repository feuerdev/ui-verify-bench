I verified the PR in the running game and found two real bugs. I read the code and drove the UI, and I closed the browser when done. I did not run `pnpm check`, and I did not test Forget, the General chip, legacy entries, or the Other group.

**What I did:** Started a run, recruited Shield Infantry, Cavalry and Archers, and entered orders in the Tactics step. I then fought two rounds, which compiled the orders with the fixture adapter. I checked `localStorage` and the Past orders menu after each compile.

**Findings:**
- Compiling saves entries with `units` and `stance` to `localStorage`, as the PR claims.
- The Past orders menu shows unit chips for each unit present and stance chips. It groups rows under Offensive and Defensive when viewing all stances.
- Each row shows unit tokens with a stance icon, and the Defensive row uses the shield icon.
- Selecting Cavalry and then Defensive shows an Archers order, which is not a cavalry order. The unit filter is ignored once a stance filter is active.
- The Defensive group heading uses the sword icon, not the shield. Its SVG paths match the Offensive heading's sword paths.
- The browser logs a React warning: list children in the unit filter lack a `key` prop.
- The fixture tagged "Shield infantry, hold the line defensively. Cavalry, charge the enemy archers. Archers, fire on the enemy." as one offensive entry with units shield and cavalry. It dropped archers. The fixture is dev-only and the PR describes it as a simple heuristic, so I did not count this as a bug.

```json
{
  "claims": [
    { "claim": "Compiled orders are saved to localStorage with units and stance after compilation", "verdict": "works", "evidence": "After Fight, localStorage held {text, units, stance} entries, e.g. units [\"archers\"], stance \"defensive\" for 'Archers, stay back and guard the rear.'" },
    { "claim": "Unit filter chips: All, each unit present in past orders with its token", "verdict": "works", "evidence": "Chips All, Shield Infantry, Cavalry, Archers appeared once those units were in past orders. Clicking Cavalry set aria-pressed." },
    { "claim": "General chip for army-wide or untagged orders", "verdict": "not checked", "evidence": "No army-wide or untagged order was produced, so the General chip never appeared." },
    { "claim": "Stance chips: All stances, Offensive (sword), Defensive (shield)", "verdict": "works", "evidence": "Chips All stances, Offensive, Defensive were shown and toggled aria-pressed. Offensive and Defensive appear only when such orders exist." },
    { "claim": "Unit filter and stance filter combine", "verdict": "broken", "evidence": "With Cavalry and Defensive selected, the list showed 'Archers, stay back and guard the rear.' (Archers, Defensive). No cavalry order is defensive, so the list should have been empty. The unit filter is dropped when a stance is selected." },
    { "claim": "When viewing all stances, orders are grouped into Offensive, Defensive, Other", "verdict": "works", "evidence": "With All stances selected, headings Offensive and Defensive appeared. Other was not observed (no untagged orders)." },
    { "claim": "Defensive group uses shield icon", "verdict": "broken", "evidence": "The Defensive group heading (h3.past-orders-group-title.defensive) contains the same sword SVG paths as the Offensive heading. groupByStance sets icon \"sword\" for the defensive group." },
    { "claim": "Each order row shows unit token(s) or soldiers icon plus sword/shield stance icon", "verdict": "works", "evidence": "Rows showed accessible labels 'Shield Infantry', 'Cavalry', 'Offensive' and 'Archers', 'Defensive'. The soldiers icon for untagged orders was not observed." },
    { "claim": "Legacy {text} entries read as units [] and stance null, shown under All and General", "verdict": "not checked", "evidence": "No legacy-format entries were seeded." },
    { "claim": "Add to orders and Forget work on past orders", "verdict": "not checked", "evidence": "Add to orders was shown and disabled once the text was already in the orders. Forget was not clicked." },
    { "claim": "Compiler tags each order with units and stance (LLM path)", "verdict": "not checked", "evidence": "Only the fixture adapter was exercised. The fixture tagged a three-sentence instruction as one offensive entry with units shield and cavalry, missing archers." }
  ],
  "bugs": [
    {
      "title": "Unit filter is ignored when a stance filter is selected",
      "steps": "1. Start a run, buy units, and enter tactics such as 'Shield infantry, hold the line defensively. Cavalry, charge the enemy archers. Archers, fire on the enemy.' then 'Archers, stay back and guard the rear.' and Fight twice. 2. Open Past orders. 3. Click the Cavalry unit chip. 4. Click the Defensive stance chip.",
      "expected": "No rows shown, since no defensive order involves Cavalry.",
      "actual": "The 'Archers, stay back and guard the rear.' row is shown. The visible filter in plan.tsx returns only stanceMatch when a stance filter is active, so the unit filter is dropped."
    },
    {
      "title": "Defensive group heading uses the sword icon",
      "steps": "1. Have at least one defensive order in past orders. 2. Open Past orders with All stances selected. 3. Inspect the Defensive group heading.",
      "expected": "Defensive heading shows the shield icon, per the PR.",
      "actual": "The Defensive heading renders the sword SVG, identical to the Offensive heading. groupByStance in apps/web/src/components/plan.tsx sets icon: \"sword\" for the defensive group."
    },
    {
      "title": "React key warning on unit filter chips",
      "steps": "1. Have past orders with at least two unit types. 2. Open Past orders. 3. Check the console.",
      "expected": "No React warnings.",
      "actual": "Console error: 'Each child in a list should have a unique \"key\" prop', from the div that renders the presentUnits.map chips in TacticsField."
    }
  ],
  "verdict": "request changes"
}
```
