I'm requesting changes. Saving tagged orders and the basic filters work in the game, but combining a unit filter with a stance filter gives wrong results, the Defensive heading has the wrong icon, unit chips get cut off on phones, and `pnpm typecheck` and `pnpm lint` both fail.

**What works**
- **Saving after compile:** after Fight in an arena run and Lock in in a friend room, the fixture compiler tagged each line, and localStorage then held `{text, units, stance}` entries.
  - The enemy target was left out: "Spearmen charge the enemy archers." got `units: ["spearmen"]`.
  - "Everyone guard the center." was saved as army-wide.
  - The "weather" line was dropped.
- **Old saved orders:** a `{text}`-only entry I put in by hand showed up with the soldiers icon. After that line was compiled again, it was upgraded to archers/defensive.
- **Chips, groups and row icons** render as described. Single filters (All, Archers, General) work. Add to orders and Forget still work.
- **Tests:** `pnpm test` passed: 202 tests, 1 skipped.

**Bugs**
1. **Unit filter ignored when a stance is picked.** Archers + Defensive shows only "Everyone guard the center." (army-wide). Spearmen + Offensive lists all three offensive orders, including the archers-only one. The cause is in `plan.tsx`: `return activeStance === "all" ? unitMatch : stanceMatch;` drops the unit check.
2. **Defensive heading shows a sword.** `groupByStance` gives the Defensive group `icon: "sword"`. The order rows below it do show the shield.
3. **Unit chips cut off on phones.** At 375px wide, the new `@media (width < 600px)` rule uses `nowrap` and `overflow: hidden`. With four unit types saved, the Cavalry chip is cut off, and Archers and General are hidden with no way to scroll to them.
4. **`pnpm typecheck` fails.** `plan.tsx(101,3)`: the array built in `groupByStance` doesn't match `OrderGroup[]` (`id` is inferred as `string`). This contradicts the PR's "0 errors".
5. **`pnpm lint` fails.** Prettier flags `apps/server/src/battles.test.ts`, which the PR reformatted by hand. The file passed before the PR.
6. **React key warning.** The console logs "Each child in a list should have a unique key prop" from `TacticsField` each time the panel opens, because the unit chips have no `key`.

**Other things I noticed**
- The fixture tags "Archers hold back and shoot the nearest enemy." as offensive, because "shoot" outweighs "hold" and "back". That is how the fixture works, not a UI bug.
- In my first attempt, the browser tool's fill didn't reach the app, so the server compiled empty orders and nothing new was saved. Typing the text worked. I'm treating this as a tool problem, not a PR bug.
- In the friend room, a mis-click locked me in once; I unlocked again.

**Not checked:** the real-LLM prompt changes (only the fixture runs here), `pnpm compile:try` (needs `.env`), and the database side of the `COMPILER_VERSION` bump. I couldn't close my last tab, so the browser is left with one blank tab, as it was when I started.

```json
{
  "claims": [
    { "claim": "planSchema extended with orders: { text, units, stance }[]", "verdict": "works", "evidence": "Compile responses in the game included compiled.orders with text/units/stance; schema diff adds compiledOrderSchema with max 20 orders." },
    { "claim": "Compiler prompt updated (rule 16, plan format, example) so the LLM tags orders across languages/phrasings, excluding enemy targets and positional allies", "verdict": "not checked", "evidence": "Prompt text is in the diff, but the game runs on the fixture adapter, so real LLM tagging could not be observed." },
    { "claim": "orders normalized and exposed on CompiledPlan; COMPILER_VERSION bumped to 14", "verdict": "works", "evidence": "Arena compile response signature showed compiler \"14\" and a compiled.orders array; units came back in canonical order (\"Archers and spearmen advance together.\" -> [\"spearmen\",\"archers\"])." },
    { "claim": "Fixture adapter produces unit and stance tags for local development", "verdict": "works", "evidence": "Tags were produced per line, enemy target excluded (\"Spearmen charge the enemy archers.\" -> [\"spearmen\"]), 'Everyone' -> [], weather line dropped. Mixed lines such as \"Archers hold back and shoot...\" are tagged offensive by the heuristic." },
    { "claim": "try-compile CLI logs orders", "verdict": "not checked", "evidence": "pnpm compile:try needs .env; only the one-line console.log diff was read." },
    { "claim": "rememberOrders runs right after plan.prepare() and persists compiled.orders (FightAction, PlanScreen, RunStage)", "verdict": "works", "evidence": "After Fight in an arena run (RunStage) and Lock in in a friend room (PlanScreen + FightAction), localStorage held tagged {text, units, stance} entries for the compiled lines." },
    { "claim": "Legacy { text } localStorage entries are read as units: [], stance: null and upgraded when recompiled", "verdict": "works", "evidence": "A hand-seeded {text:'Legacy order: archers stay back'} showed with the soldiers 'All units' icon under General/Other; after it was added and compiled again it became units [\"archers\"], stance \"defensive\"." },
    { "claim": "Legacy orders shown under All and General", "verdict": "works", "evidence": "With the General chip selected the legacy entry was listed; with only legacy entries saved, no chips render at all and the flat list is shown." },
    { "claim": "sword and shield SVG icons added", "verdict": "works", "evidence": "Both icons render in the stance chips and order rows." },
    { "claim": "Unit filter chips: All, each unit type present (with sprite token), General", "verdict": "works", "evidence": "Chips All / Shield Infantry / Spearmen / Cavalry / Archers / General shown with token sprites; Archers alone and General alone filter correctly on desktop. On a 375px viewport the extra chips are clipped (see bugs)." },
    { "claim": "Stance filter chips All stances / Offensive (sword) / Defensive (shield) filter the list", "verdict": "broken", "evidence": "A stance chip on its own filters by stance, but combined with a unit chip the unit filter is ignored: Archers + Defensive showed only the army-wide 'Everyone guard the center.'; Spearmen + Offensive listed an archers-only order." },
    { "claim": "When viewing all stances, orders are grouped into Offensive, Defensive and Other", "verdict": "broken", "evidence": "Groups appear correctly, but the DEFENSIVE heading shows the sword icon (same SVG paths as Offensive) instead of a shield." },
    { "claim": "Order rows show the unit token(s) or soldiers icon plus sword/shield stance icon", "verdict": "works", "evidence": "Rows showed the unit tokens (two for the archers+spearmen order), the soldiers icon for army-wide orders, a red sword for offensive and a shield for defensive." },
    { "claim": "VS Code TypeScript diagnostics reported 0 errors across the workspace", "verdict": "broken", "evidence": "pnpm typecheck fails in apps/web: plan.tsx(101,3) TS2322, the array is not assignable to OrderGroup[] ('id' inferred as string)." }
  ],
  "bugs": [
    { "title": "Unit filter ignored when a stance filter is active", "steps": "Save orders for archers, spearmen and army-wide (Everyone ...) with mixed stances. Open Tactics > Past orders, click 'Archers', then 'Defensive'.", "expected": "Only archer orders with defensive stance (or 'No past orders match this filter.').", "actual": "Shows 'Everyone guard the center.' (army-wide, not archers). Spearmen + Offensive also lists 'Archers hold back and shoot the nearest enemy.'. The filter returns stanceMatch alone whenever a stance is picked." },
    { "title": "Defensive group heading uses sword icon", "steps": "Have at least one defensive past order, open Past orders with 'All stances'.", "expected": "DEFENSIVE heading shows the shield icon.", "actual": "DEFENSIVE heading shows the same sword icon as OFFENSIVE (groupByStance sets icon: 'sword' for defensive)." },
    { "title": "Unit filter chips clipped and unreachable on narrow screens", "steps": "Save orders tagging shield, spearmen, cavalry, archers plus an army-wide one. Use a 375px mobile viewport, Tactics tab, open Past orders.", "expected": "All unit chips can be reached (wrap or scroll).", "actual": "Row is nowrap + overflow:hidden (scrollWidth 519 vs clientWidth 301): Cavalry is cut off, Archers and General are fully hidden and cannot be tapped." },
    { "title": "pnpm typecheck fails", "steps": "Run pnpm typecheck in the repo.", "expected": "No type errors.", "actual": "apps/web/src/components/plan.tsx(101,3): TS2322, the groupByStance array is not assignable to OrderGroup[] (id: string vs 'offensive' | 'defensive' | 'other')." },
    { "title": "pnpm lint fails on reformatted test file", "steps": "Run pnpm lint.", "expected": "Prettier check passes (it did before this PR).", "actual": "Prettier flags apps/server/src/battles.test.ts, which this PR re-wrapped by hand." },
    { "title": "Missing React key on unit filter chips", "steps": "Open Past orders when tagged orders exist; check the console.", "expected": "No React warnings.", "actual": "Console error 'Each child in a list should have a unique \"key\" prop ... passed a child from TacticsField' each time the panel opens; presentUnits.map chips have no key." }
  ],
  "verdict": "request changes"
}
```
