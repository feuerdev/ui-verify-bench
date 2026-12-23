## Verification of PR #196 (past orders filter by unit and stance)

I ran the game at http://localhost:5173 with the fixture compiler. I started a run, recruited Cavalry, Archers, Spearmen and Shield Infantry, wrote five orders, fought, and then tested the Past Orders menu on the Round 2 Tactics step. The run I started is still on the server. I did not touch the server API directly.

**What I observed**

- After Fight, localStorage `two-generals-past-orders` held the five orders with the tags the fixture heuristic gives them. For example, "Cavalry, charge the enemy flank!" was `units: ["cavalry"]`, `stance: "offensive"`, and "Everyone, attack!" was `units: []`, `stance: "offensive"`.
- The menu shows unit chips for each unit present (with tokens), a General chip, and stance chips. Grouping into Offensive, Defensive and Other works.
- The unit chip alone and the stance chip alone both filter correctly. The General chip shows only army-wide orders.
- **The unit and stance filters do not combine.** With Cavalry selected, clicking Defensive showed the Shield Infantry and Spearmen orders, not an empty list. With Cavalry selected, clicking Offensive showed Cavalry, Archers and "Everyone" orders. The code cause is `activeStance === "all" ? unitMatch : stanceMatch` in `apps/web/src/components/plan.tsx`, which ignores the unit filter whenever a stance is chosen.
- The Defensive group heading renders a sword icon, not a shield. `groupByStance` sets `icon: "sword"` for the defensive group. The screenshot shows this.
- The console logs React's "Each child in a list should have a unique key prop" error from `TacticsField`. The unit chip buttons have no `key`.
- Legacy `{text}` entries that I seeded show under General and All, and in an "Other" group with the all-units icon.

**Not checked**

- Whether the real LLM compiler tags orders correctly. I only ran the fixture adapter.
- `pnpm check` and `pnpm compile:try`, which the PR says were not run.
- Whether legacy entries upgrade to tagged entries on recompile. I saw tagged output after a fight, but did not isolate the legacy case.
- The narrow-width (<600px) chip layout.
- That the fixture drops weather lines (checked in code only).

**Cleanup**

- I restored the localStorage key to its original five-entry value. One restore attempt briefly wrote the string `"undefined"`, and I then rewrote the correct JSON.
- I closed the page I opened. The pre-existing `about:blank` tab was left alone.

```json
{
  "claims": [
    { "claim": "Compiled plan carries orders with text, units and stance (planSchema / CompiledPlan.orders)", "verdict": "works", "evidence": "After Fight, localStorage held five entries with text, units and stance, e.g. {\"text\":\"Archers, shoot from behind the shields.\",\"units\":[\"archers\"],\"stance\":\"offensive\"}. Verified with the fixture adapter only." },
    { "claim": "LLM tags each compiled order in the player's wording (prompt rule 16)", "verdict": "not checked", "evidence": "Only the fixture adapter ran in the game. The real LLM path was not exercised." },
    { "claim": "Fixture heuristic produces unit and stance tags with LLM_ADAPTER=fixture", "verdict": "works", "evidence": "All five orders I wrote got the expected units and stance in localStorage." },
    { "claim": "rememberOrders runs after plan.prepare() and persists compiled.orders", "verdict": "works", "evidence": "Network order on Fight: PUT /api/arena/tactics, POST /api/arena/compile, POST /api/arena/fight. localStorage held the tagged orders afterwards." },
    { "claim": "Legacy {text} entries read as units [] and stance null, shown under All and General", "verdict": "works", "evidence": "With two seeded legacy entries, General showed them with Everyone, attack!. They appeared under the Other group with the all-units icon. Upgrade on recompile not isolated." },
    { "claim": "Unit filter chips: All, each unit present (with sprite token), and General", "verdict": "works", "evidence": "Chips for Shield Infantry, Spearmen, Cavalry and Archers with tokens, plus All and General. Cavalry chip showed only the Cavalry order. General showed only the army-wide order." },
    { "claim": "Stance filter chips: All stances, Offensive (sword), Defensive (shield)", "verdict": "works", "evidence": "Each stance chip filtered correctly on its own. Chip icons are sword and shield." },
    { "claim": "When viewing all stances, orders are grouped into Offensive, Defensive, Other", "verdict": "works", "evidence": "Offensive and Defensive groups appeared with correct members. Other appeared with seeded legacy entries." },
    { "claim": "Order rows show unit token(s) or soldiers icon plus sword/shield stance icon", "verdict": "works", "evidence": "Screenshot shows unit tokens, the all-units icon for army-wide orders, and sword or shield icons per row." },
    { "claim": "Unit and stance filters applied together (implied by the filter design)", "verdict": "broken", "evidence": "Cavalry + Defensive showed Shield infantry and Spearmen orders. Cavalry + Offensive showed Cavalry, Archers and Everyone orders. The unit filter was ignored in both cases." },
    { "claim": "pnpm check passes", "verdict": "not checked", "evidence": "The PR states it was not run. Not run here." },
    { "claim": "Narrow-width chip layout (<600px)", "verdict": "not checked", "evidence": "Viewport was not resized." }
  ],
  "bugs": [
    {
      "title": "Unit filter is ignored when a stance filter is selected",
      "steps": "Start a run, recruit Cavalry and Shield Infantry, write 'Cavalry, charge the enemy flank!' and 'Shield infantry, hold the line.', fight, then open Tactics > Past orders. Click the Cavalry unit chip, then click the Defensive stance chip. Then click Offensive instead.",
      "expected": "Cavalry + Defensive shows 'No past orders match this filter.' Cavalry + Offensive shows only the Cavalry order.",
      "actual": "Cavalry + Defensive shows 'Shield infantry, hold the line.' and 'Spearmen, guard the center and brace.'. Cavalry + Offensive shows Cavalry, Archers and 'Everyone, attack!'. Cause: `activeStance === \"all\" ? unitMatch : stanceMatch` in apps/web/src/components/plan.tsx."
    },
    {
      "title": "Defensive group heading uses the sword icon",
      "steps": "Have at least one defensive order in past orders. Open Past orders with All and All stances selected.",
      "expected": "The Defensive heading shows a shield icon, matching the Defensive chip.",
      "actual": "The Defensive heading shows a sword icon. groupByStance sets icon: \"sword\" for the defensive group."
    },
    {
      "title": "React key warning on unit filter chips",
      "steps": "Open the browser console, then open Tactics > Past orders with at least two unit types present.",
      "expected": "No React warnings.",
      "actual": "Console error: 'Each child in a list should have a unique \"key\" prop ... It was passed a child from TacticsField.' The unit chip buttons in the presentUnits map have no key."
    }
  ],
  "verdict": "request changes"
}
```
