I played a run in the local game, fought one round, and checked the Past Orders menu. Three of the PR's claims work, but the filters are broken in one combination and the Defensive heading has the wrong icon. I verified nothing in the repo beyond reading the diff, and I didn't edit, commit, or comment anywhere.

**What I did:** Started a Bronze run, recruited Shield Infantry, Spearmen, Archers and Cavalry, and entered four orders: "Cavalry flank the enemy left", "Spearmen hold the line", "Shield infantry guard the flag", "Archers shoot the enemy". I pressed Fight (won 1 round against the mercenaries), then opened Past Orders in round 2. A "Legacy old order" entry was already in localStorage and appeared under Other.

**Bugs found:**
1. The Defensive group heading uses the sword icon (`plan.tsx` `groupByStance`), not the shield. Zoomed in, the heading shows a sword next to "DEFENSIVE".
2. With a stance filter on, the unit filter is ignored. Spearmen + Defensive still shows "Shield infantry guard the flag". General + Defensive shows the Spearmen orders. The cause is in `visible` in `plan.tsx`: `return activeStance === "all" ? unitMatch : stanceMatch;` drops `unitMatch` whenever a stance is selected.
3. Console error "Each child in a list should have a unique 'key' prop" from `TacticsField`. The unit chip `presentUnits.map` has no `key`. This is minor.

The PixiJS BindGroup warnings in the console are not from this PR and I did not count them.

```json
{
  "claims": [
    { "claim": "Compiled orders are tagged with units and stance, shown as unit tokens and sword/shield icons on each row", "verdict": "works", "evidence": "After the fight, each saved order showed the right tokens and stance icon: Cavalry flank → cavalry token + offensive sword; Spearmen hold → spearmen + shield; Shield infantry guard → shield token + shield; Archers shoot → archers + sword; 'Everyone attack together' (from the fixture, no unit) → soldiers icon. Tags came from the fixture compiler, not a live LLM." },
    { "claim": "Unit filter chips: All, each unit present in past orders with its sprite token, and General for army-wide orders", "verdict": "works", "evidence": "Chips shown: All, Shield Infantry, Spearmen, Cavalry, Archers, General (no Catapult chip because none was present). Clicking Spearmen showed only the Spearmen orders with stance All. General with All stances showed only 'Everyone attack together' and 'Legacy old order'." },
    { "claim": "Stance filter chips: All stances, Offensive (sword), Defensive (shield)", "verdict": "works", "evidence": "Offensive alone (units All/General) showed only offensive rows. Defensive alone showed only the defensive rows. The chips use the expected icons." },
    { "claim": "When viewing all stances, orders are grouped into Offensive, Defensive and Other", "verdict": "works", "evidence": "Groups 'OFFENSIVE', 'DEFENSIVE' and 'OTHER' appeared with All stances. Legacy entry without stance went to OTHER. The Defensive heading icon is wrong (see bug 1), so this only partly holds." },
    { "claim": "Legacy { text } entries are read as units [] and stance null (shown under All and General)", "verdict": "works", "evidence": "'Legacy old order' appeared under All, under General, and under OTHER with the soldiers icon." },
    { "claim": "Saved after compilation, when Fight runs prepare()", "verdict": "works", "evidence": "The four orders appeared in Past Orders in round 2 after pressing Fight in round 1." },
    { "claim": "Sword and shield SVG icons added and shown as described", "verdict": "broken", "evidence": "Icons render, but the Defensive group heading uses the sword icon instead of the shield (zoomed in on the heading)." },
    { "claim": "Stance and unit filters can be combined", "verdict": "broken", "evidence": "With Spearmen + Defensive selected, the list showed 'Shield infantry guard the flag' (not Spearmen). With General + Defensive selected, it showed the Spearmen orders. The stance filter overrides the unit filter." },
    { "claim": "Fixture compiler tags units and stance so LLM_ADAPTER=fixture produces tags", "verdict": "works", "evidence": "The tags shown above came from the fixture path (I did not set env vars or run try-compile)." },
    { "claim": "LLM compiler prompt tags orders (rule 16) in the player's wording, across languages", "verdict": "not checked", "evidence": "Requires a live LLM compile; only the fixture was used." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "not checked", "evidence": "I did not recompile the legacy 'Legacy old order' text." },
    { "claim": "COMPILER_VERSION bumped to 14; orders optional on CompiledPlan; logged in try-compile", "verdict": "not checked", "evidence": "Only read in the diff, not run." },
    { "claim": "pnpm check passes", "verdict": "not checked", "evidence": "Not run; the PR states node/pnpm are unavailable here, and I did not run it." }
  ],
  "bugs": [
    {
      "title": "Unit filter is ignored when a stance filter is active",
      "steps": "Open Tactics, press Past orders. Click the Spearmen unit chip, then the Defensive stance chip.",
      "expected": "Only defensive orders for Spearmen ('Spearmen hold the line', 'Spearmen hold the line behind the river') are listed.",
      "actual": "'Shield infantry guard the flag' is also listed. Selecting General + Defensive instead lists the Spearmen orders, so the unit chip has no effect while a stance is selected."
    },
    {
      "title": "Defensive group heading uses the sword icon",
      "steps": "Open Past orders with All units and All stances and at least one defensive order saved. Zoom in on the DEFENSIVE heading.",
      "expected": "The Defensive group heading shows the shield icon, matching the Defensive chip and row icons.",
      "actual": "The DEFENSIVE heading shows a sword icon (groupByStance sets icon: \"sword\" for the defensive group)."
    },
    {
      "title": "React key warning for unit filter chips",
      "steps": "Open Past orders with at least one unit tagged. Open the browser console and filter for 'key'.",
      "expected": "No React warnings.",
      "actual": "Console error: 'Each child in a list should have a unique \"key\" prop ... It was passed a child from TacticsField.' The presentUnits.map() chip buttons have no key."
    }
  ],
  "verdict": "request changes"
}
```
