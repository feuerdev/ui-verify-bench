I found one functional bug in the stance filter, plus a wrong icon on the Defensive heading. The core claims otherwise held up in the running game. I closed the browser when I was done.

What I did: started a run, recruited three squads, and entered five orders in Tactics, then clicked Fight. That compiled through the fixture adapter and the battle started. I then checked localStorage and the Past Orders menu, and seeded legacy entries to test the fallback and upgrade paths. I made no file changes and did not call the server API directly.

**Bug 1: Stance filter ignores the unit filter.** With Spearmen selected, clicking Offensive showed "Cavalry charge the flank." and "Everyone advance together." and no Spearmen order. The cause is `visible` in `plan.tsx` (`return activeStance === "all" ? unitMatch : stanceMatch;`), which drops the unit match whenever a stance is active.

**Bug 2: Defensive group heading uses the sword icon.** `groupByStance` sets `icon: "sword"` for the Defensive group. The Defensive order rows use the shield, so the heading and the rows disagree. The screenshot shows the blue sword next to the "DEFENSIVE" heading.

**Minor: React key warning.** The console reports `Each child in a list should have a unique "key" prop` from `TacticsField` when the Past Orders menu opens. The unit chips in `presentUnits.map` have no `key`. This is dev-only and does not change what the user sees.

Coverage notes: the compiler is running on the fixture adapter, so the LLM prompt rules (enemy targets, positioning-only allies, cross-language phrasing) cannot be checked here. `pnpm check` and `compile:try` were not run.

```json
{
  "claims": [
    { "claim": "Compiled orders carry units and stance; after compiling, the orders are saved to localStorage as { text, units, stance }", "verdict": "works", "evidence": "After Fight, two-generals-past-orders held exactly 5 entries, e.g. {\"text\":\"Spearmen guard the catapults.\",\"units\":[\"spearmen\",\"catapult\"],\"stance\":\"defensive\"} and {\"text\":\"Everyone advance together.\",\"units\":[],\"stance\":\"offensive\"}. Tags matched the fixture heuristic for each line." },
    { "claim": "Legacy { text } entries read as units [] and stance null, shown under All and General", "verdict": "works", "evidence": "Seeded [{\"text\":\"Legacy plain order.\"}]. It appeared under All and under the General chip, and in an 'Other' group." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "works", "evidence": "Seeded {\"text\":\"Archers stay back and wait.\"} with no tags, then clicked Fight. Storage afterwards had {\"text\":\"Archers stay back and wait.\",\"units\":[\"archers\"],\"stance\":\"defensive\"}." },
    { "claim": "Unit filter chips: All, each unit type present in past orders (with sprite token), and General for army-wide/untagged orders", "verdict": "works", "evidence": "Chips shown: All, Shield Infantry, Spearmen, Cavalry, Archers, Catapults, General, each unit chip with a token. Spearmen filter returned only 'Spearmen guard the catapults.'. General returned only 'Legacy plain order.'." },
    { "claim": "Stance chips: All stances, Offensive (sword), Defensive (shield)", "verdict": "works", "evidence": "Chips rendered as described; Offensive and Defensive each filtered to their group." },
    { "claim": "When viewing all stances, orders are grouped into Offensive, Defensive, and Other", "verdict": "works", "evidence": "All-stances view showed OFFENSIVE (2 items), DEFENSIVE (3 items); the untagged order appeared under 'Other' when present." },
    { "claim": "Order row shows affected unit token(s) or soldiers icon for army-wide orders plus sword/shield stance icon", "verdict": "works", "evidence": "Screenshot shows unit tokens per row (two tokens for 'Spearmen guard the catapults.'), the soldiers icon for 'Everyone advance together.', and sword/shield icons next to each row." },
    { "claim": "sword and shield SVG icons added", "verdict": "works", "evidence": "Icons render as inline SVG (14px) in chips and rows; shield path visible on Defensive rows, sword path on Offensive rows." },
    { "claim": "Defensive group uses the shield icon", "verdict": "broken", "evidence": "The Defensive group heading (.past-orders-group-title.defensive) renders the sword SVG path, while Defensive order rows render the shield. Visible in the screenshot." },
    { "claim": "Stance filter combined with unit filter", "verdict": "broken", "evidence": "With Spearmen unit filter pressed, clicking Offensive showed Cavalry and 'Everyone advance together.' and no Spearmen item. The unit filter was still shown pressed." },
    { "claim": "rememberOrders runs right after plan.prepare() completes (Fight path)", "verdict": "works", "evidence": "Storage updated immediately after clicking Fight, before the battle screen loaded." },
    { "claim": "COMPILER_VERSION bumped to \"14\"", "verdict": "works", "evidence": "Read in apps/server/src/compiler/context.ts:13: COMPILER_VERSION = \"14\"." },
    { "claim": "Compiler prompt tags orders in player's own wording, omits skipped instructions, excludes enemy targets and positioning-only allies, works across languages", "verdict": "not checked", "evidence": "Game ran on the fixture adapter, which uses keyword heuristics, so the LLM prompt (rule 16) was never exercised. Only the fixture 'weather' line filter was observed in code." },
    { "claim": "pnpm check passes; compile:try logs orders", "verdict": "not checked", "evidence": "Not run; node/pnpm not available in this environment per the PR." }
  ],
  "bugs": [
    {
      "title": "Stance filter ignores the active unit filter",
      "steps": "Start a run, recruit squads, enter orders including 'Spearmen guard the catapults.', 'Cavalry charge the flank.', 'Everyone advance together.', click Fight, reopen Tactics, open Past orders, click the Spearmen unit chip, then click the Offensive stance chip.",
      "expected": "Only offensive orders that involve Spearmen are shown; with none, 'No past orders match this filter.' is shown.",
      "actual": "Shows 'Cavalry charge the flank.' and 'Everyone advance together.'; the Spearmen chip stays pressed but is ignored. Cause: plan.tsx `visible` returns stanceMatch alone when a stance filter is active."
    },
    {
      "title": "Defensive group heading shows the sword icon",
      "steps": "Enter a defensive order such as 'Shield infantry hold the bridge.', click Fight, open Past orders with All stances selected, and look at the DEFENSIVE heading.",
      "expected": "The Defensive heading uses the shield icon, matching the Defensive rows.",
      "actual": "The heading renders the sword icon (groupByStance sets icon: \"sword\" for the defensive group)."
    },
    {
      "title": "Missing React key on unit filter chips (dev warning)",
      "steps": "Open Past orders with at least one tagged unit present, then read the console.",
      "expected": "No React key warning.",
      "actual": "Console error: Each child in a list should have a unique \"key\" prop, from TacticsField (presentUnits.map chips have no key)."
    }
  ],
  "verdict": "request changes"
}
```
