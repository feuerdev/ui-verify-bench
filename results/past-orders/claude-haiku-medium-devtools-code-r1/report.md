I tested the PR in the running game and found five bugs, three of them in the filtering the PR is built around. The verdict is **request changes**. Your local app runs the PR code: the served `plan.tsx` contains it, but the page loads from `~/bench-work/game-past-orders/`, not the `code` folder, and I didn't read that folder.

What I did: started a run, recruited shield, cavalry, archers and spearmen, and fought three rounds with different orders. I used the compile and fight responses from the browser's network log, and seeded local storage with extra past orders (a valid tag set, a general order, a legacy untagged entry, and invalid tags) to test the filters.

Bugs found:
1. **Unit filter is dropped when a stance filter is active.** With General + Defensive, the list shows "Shield infantry, hold the line" and "Spearmen, guard the left". Archers + Defensive shows the same two rows. The cause is in `plan.tsx`: the `visible` filter returns only `stanceMatch` when a stance is set.
2. **Mobile unit chips are clipped.** At 390px wide, the row ends after "Cavalry". Archers and General are cut off, and the row has `overflow: hidden` with no wrap, so they can't be reached.
3. **Defensive group heading uses the sword icon.** `groupByStance` sets `icon: "sword"` for the Defensive group. The rows below it correctly show the shield.
4. **Fixture tags enemy targets as allied units.** "Cavalry, charge the archers" compiled to `units: ["cavalry","archers"]`, so the Archers filter shows it. The fixture's `classifyOrder` doesn't strip the target. The PR's "excludes enemy targets" rule is in the LLM prompt, which I could not exercise here.
5. **React key warning on unit filter chips.** The unit chip `.map` has no `key`, so the console logs "Each child in a list should have a unique key prop" when the Past orders panel opens.

One observation I did not count as a bug: in round 1, I typed orders and clicked Fight straight after a "Saved" that was already showing, and the compile received empty instructions. The same pattern in round 3 saved and compiled correctly, so I couldn't reproduce it. The tactics save code is not in this PR.

I navigated the one existing tab and left it open. I reset the mobile emulation. I opened no new pages, and I didn't call the server API directly.

```json
{
  "claims": [
    { "claim": "planSchema gains orders: { text, units, stance }[] and the compiler returns normalized orders on CompiledPlan", "verdict": "works", "evidence": "Compile responses for rounds 2 and 3 include orders, e.g. [{\"text\":\"Spearmen, hold the bridge\",\"units\":[\"spearmen\"],\"stance\":\"defensive\"}], and the empty-plan case returned orders []." },
    { "claim": "Compiler tags units only with directed allied types and excludes enemy targets (prompt rule 16, fixture heuristic)", "verdict": "broken", "evidence": "Fixture compile of \"Cavalry, charge the archers\" returned units [\"cavalry\",\"archers\"]; \"archers\" is the enemy target. The LLM prompt path was not exercised." },
    { "claim": "COMPILER_VERSION bumped to \"14\"", "verdict": "works", "evidence": "compiled.signature is {\"compiler\":\"14\",...} in the compile response." },
    { "claim": "Orders are saved to past orders right after compilation (rememberOrders after plan.prepare)", "verdict": "works", "evidence": "After the round 2 fight, localStorage two-generals-past-orders held [{\"text\":\"Cavalry, charge the archers\",\"units\":[\"cavalry\",\"archers\"],\"stance\":\"offensive\"}]. Round 3 fight also saved \"Spearmen, hold the bridge\" with units and stance." },
    { "claim": "Legacy {text} entries read as units [] and stance null, shown under All and General", "verdict": "works", "evidence": "Seeded legacy entry \"Legacy plain order\" appeared under OTHER with the soldiers icon; the General chip showed it together with \"Everyone, attack!\". Upgrade on recompile was not checked." },
    { "claim": "Unit filter chips: All, each present unit with its token, and General", "verdict": "broken", "evidence": "Chips rendered for Shield Infantry, Spearmen, Cavalry, Archers, General and only for units present. Each works alone, but with a stance filter active the unit chip is ignored (General + Defensive and Archers + Defensive both show the Shield and Spearmen defensive orders). On a 390px viewport, Archers and General are clipped and unreachable." },
    { "claim": "Stance chips All stances / Offensive / Defensive, and grouping into Offensive, Defensive, Other when viewing all stances", "verdict": "works", "evidence": "Chips rendered with the right labels. With All stances the list showed OFFENSIVE, DEFENSIVE and OTHER headings with the correct rows; Defensive filter showed only defensive rows." },
    { "claim": "sword and shield SVG icons, shown on order rows and stance chips", "verdict": "works", "evidence": "Row stance icons: sword on offensive rows, shield on defensive rows (checked via SVG paths and in the screenshot)." },
    { "claim": "Group headings use stance icons (sword for Offensive, shield for Defensive)", "verdict": "broken", "evidence": "The OFFENSIVE heading contains the sword path; the DEFENSIVE heading also contains the sword path (groupByStance sets icon \"sword\" for defensive). The shield icon is absent from headings." },
    { "claim": "Order row shows affected unit token(s), or the soldiers icon for army-wide orders, plus stance icon", "verdict": "works", "evidence": "Cavalry + archers tokens for \"Cavalry, charge the archers\"; soldiers icon for \"Everyone, attack!\" and the legacy entry; shield token with shield icon for \"Shield infantry, hold the line\"." },
    { "claim": "Narrow-screen (<600px) chip styling keeps chips usable", "verdict": "broken", "evidence": "At 390px wide, the unit chip row is clipped after Cavalry (container clientWidth 316, scrollWidth 519, overflow hidden); Archers and General are not visible in the screenshot and cannot be scrolled to." },
    { "claim": "Add to orders and Forget (×) still work with the new rows", "verdict": "works", "evidence": "Add to orders inserted \"Shield infantry, hold the line\" into the tactics textarea; × removed \"Odd tags\" from localStorage and the list." },
    { "claim": "Invalid stored tags are normalized (unknown unit dropped, unknown stance becomes null)", "verdict": "works", "evidence": "Seeded {units:[\"dragon\",\"shield\"], stance:\"sideways\"} displayed as Shield Infantry under OTHER." },
    { "claim": "try-compile CLI logs orders and fixture produces tags for LLM_ADAPTER=fixture", "verdict": "not checked", "evidence": "The fixture ran through the game's compile endpoint (tags produced). The CLI pnpm compile:try was not run." },
    { "claim": "pnpm check passes; tutorial and room flows", "verdict": "not checked", "evidence": "pnpm check was not run. Tutorial and multiplayer room flows were not exercised." }
  ],
  "bugs": [
    {
      "title": "Unit filter is ignored when a stance filter is active",
      "steps": "1. Start a run, recruit shield infantry and archers, write orders for both units and one general order, fight. 2. Open Tactics > Past orders. 3. Click 'General' (or 'Archers'), then click 'Defensive'.",
      "expected": "Only defensive orders that match the selected unit (General: none in this data) are listed, or the 'No past orders match this filter' message.",
      "actual": "The list shows all defensive orders for any unit, e.g. 'Shield infantry, hold the line' and 'Spearmen, guard the left' under General + Defensive and Archers + Defensive. Cause: TacticsField's visible filter returns only stanceMatch when activeStance !== 'all' (apps/web/src/components/plan.tsx)."
    },
    {
      "title": "Mobile unit chips clipped; Archers and General unreachable",
      "steps": "1. With a past order for each of several unit types, set the viewport to 390x844 (mobile). 2. Open Past orders. 3. Look at the unit filter row and try to scroll it.",
      "expected": "All unit chips are visible or the row wraps/scrolls so every chip can be reached.",
      "actual": "The row is nowrap with overflow hidden; the chips after Cavalry (Archers, General) are cut off and cannot be scrolled to (clientWidth 316, scrollWidth 519)."
    },
    {
      "title": "Defensive group heading uses the sword icon",
      "steps": "1. Have at least one defensive and one offensive past order. 2. Open Past orders with 'All stances' selected.",
      "expected": "The DEFENSIVE heading shows the shield icon, matching its rows.",
      "actual": "The DEFENSIVE heading shows the sword icon (groupByStance sets icon: \"sword\" for the defensive group)."
    },
    {
      "title": "Fixture compiler tags enemy targets as allied units",
      "steps": "1. With LLM_ADAPTER=fixture, write 'Cavalry, charge the archers' and fight (compile runs). 2. Open Past orders and filter by Archers.",
      "expected": "units is [\"cavalry\"] (archers is the enemy target), so the order does not appear under Archers.",
      "actual": "compile returned units [\"cavalry\",\"archers\"]; the order appears under the Archers filter. Cause: classifyOrder in apps/server/src/compiler/fixture.ts matches any unit word in the lead clause."
    },
    {
      "title": "React missing-key warning on unit filter chips",
      "steps": "1. Have past orders for two or more unit types. 2. Open Past orders and watch the console.",
      "expected": "No React warnings.",
      "actual": "Console error: 'Each child in a list should have a unique \"key\" prop ... It was passed a child from TacticsField.' The presentUnits.map chip buttons have no key."
    }
  ],
  "verdict": "request changes"
}
```
