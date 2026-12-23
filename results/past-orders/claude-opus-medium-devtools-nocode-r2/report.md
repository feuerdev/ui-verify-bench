I'm requesting changes: most of the feature works in the run's Tactics screen, but combining the unit and stance filters is broken and the Defensive heading shows the wrong icon.

I played a run through rounds 1–4 with the fixture compiler and checked `localStorage`, the compile responses and the Past Orders menu.

**Bugs**
1. **Unit filter stops working once a stance is picked.** Archers + Offensive listed "Cavalry charge the enemy archers." (tagged Cavalry only) and the army-wide flank order. Cavalry + Defensive listed the Shield Infantry/Archers order and "Stay together in formation." With "All stances" the unit filter works.
2. **Defensive group heading shows a sword.** The "DEFENSIVE" heading uses the same sword icon as "OFFENSIVE". The Defensive chip and the shield icon on each defensive row are correct.
3. **React key warning.** Opening Past Orders or clicking Fight logs "Each child in a list should have a unique key prop … passed a child from TacticsField" (stack trace points at `plan.tsx:257`, a `<button>`). It's minor but new.

**What works**
- Compile responses carry `orders` with `text`, `units` and `stance`, and the signature shows compiler `"14"`.
- Orders are saved right after compiling, and legacy `{text}` entries are read and later upgraded.
- Unit chips appear only for units used in past orders. The Offensive, Defensive and Other groups, row icons and "Add to orders" all behave as described.

**Notes on the fixture tagging**
- Orders are split by line. A one-line paragraph about cavalry and archers became one order with `units: []`.
- "Shield infantry hold the line and defend the archers." was tagged with archers too, though they're only the ally being protected. The prompt is meant to exclude those, but this is the fixture's heuristic, so I didn't count it as a bug.

**Also worth knowing**
- My first attempt filled the tactics box through the tool's fill action, and the compile went out with empty instructions. Typing worked. This is likely a tool quirk, not a PR bug.
- I added two legacy entries to `localStorage` for testing and removed them before closing the page.

```json
{
  "claims": [
    { "claim": "planSchema/CompiledPlan expose orders: { text, units, stance }[]", "verdict": "works", "evidence": "Compile response: \"orders\":[{\"text\":\"Cavalry flank left and charge the archers. ...\",\"units\":[],\"stance\":\"offensive\"}]; empty instructions gave \"orders\":[]" },
    { "claim": "COMPILER_VERSION bumped to \"14\"", "verdict": "works", "evidence": "Compile signature showed {\"compiler\":\"14\",...}" },
    { "claim": "Compiler prompt (rule 16) tags orders in player's wording, omits skipped instructions, excludes enemy targets / positioning-only allies, works across languages", "verdict": "not checked", "evidence": "Only the fixture adapter runs here; the real LLM prompt was not exercised" },
    { "claim": "Fixture heuristic produces unit and stance tags with LLM_ADAPTER=fixture", "verdict": "works", "evidence": "Multi-line orders tagged per line: 'Cavalry charge the enemy archers.' → [cavalry]/offensive; 'Shield infantry hold the line and defend the archers.' → [shield, archers]/defensive; 'Stay together in formation.' → []/defensive. A single-line paragraph naming cavalry and archers came back as one order with units []. The fixture also tagged archers that were only being protected" },
    { "claim": "try-compile CLI logs orders", "verdict": "not checked", "evidence": "CLI not run (browser-only verification)" },
    { "claim": "rememberOrders runs right after plan.prepare() and persists compiled.orders (RunStage)", "verdict": "works", "evidence": "After clicking Fight in the run, localStorage 'two-generals-past-orders' held exactly the compiled orders with units/stance" },
    { "claim": "rememberOrders after compile in FightAction and PlanScreen", "verdict": "not checked", "evidence": "Only the arena run Tactics flow was exercised; tutorial and friend-room plan screens not tested" },
    { "claim": "Legacy { text } entries read as units: [], stance: null and shown under All and General", "verdict": "works", "evidence": "Injected two {text} entries; both showed under OTHER with 'All units' icon, visible with All and General filters" },
    { "claim": "Legacy entries upgraded when recompiled", "verdict": "works", "evidence": "Added 'Legacy order: archers shoot from the hill.' via Add to orders and fought; stored entry became units [archers], stance offensive. The untouched legacy entry was normalized to units [], stance null" },
    { "claim": "Sword and shield SVG icons added", "verdict": "works", "evidence": "Offensive chip and offensive rows show sword path; Defensive chip and defensive rows show shield path" },
    { "claim": "Unit filter chips: All, each unit type present in past orders (with sprite token), General", "verdict": "works", "evidence": "Chips All / Shield Infantry / Cavalry / Archers / General with tokens; Spearmen (not in any order) absent. Cavalry filter showed only the cavalry order; General showed only army-wide/untagged orders" },
    { "claim": "Stance filter chips All stances / Offensive (sword) / Defensive (shield)", "verdict": "broken", "evidence": "Chips render, but picking a stance ignores the chosen unit: Archers+Offensive listed Cavalry-only and army-wide orders; Cavalry+Defensive listed Shield/Archers and army-wide defensive orders" },
    { "claim": "When viewing all stances, orders grouped into Offensive, Defensive, Other", "verdict": "broken", "evidence": "Grouping works (OFFENSIVE, DEFENSIVE, OTHER headings with correct members), but the DEFENSIVE heading renders the sword icon instead of the shield" },
    { "claim": "Order row icons: unit token(s) or soldiers icon for army-wide, plus sword/shield stance icon", "verdict": "works", "evidence": "Rows show cavalry token + sword, shield+archer tokens + shield, soldiers icon for army-wide; legacy rows show soldiers icon and no stance icon" },
    { "claim": "pnpm check / TypeScript passes", "verdict": "not checked", "evidence": "Not run; browser-only verification" }
  ],
  "bugs": [
    { "title": "Unit filter ignored when a stance filter is selected", "steps": "Have past orders tagged cavalry/offensive, shield+archers/defensive and army-wide ones. Open Tactics > Past orders, click 'Archers', then 'Offensive' (or 'Cavalry' then 'Defensive')", "expected": "Only orders that match both the selected unit and the selected stance (none for Archers+Offensive; none for Cavalry+Defensive)", "actual": "All orders of that stance are listed regardless of unit, e.g. Archers+Offensive shows 'Cavalry charge the enemy archers.' and the army-wide flank order" },
    { "title": "Defensive group heading uses the sword icon", "steps": "Open Past orders with All stances selected and at least one defensive order", "expected": "DEFENSIVE heading shows the shield icon", "actual": "DEFENSIVE heading (h3.past-orders-group-title.defensive) shows the same sword SVG as OFFENSIVE" },
    { "title": "React missing key warning from TacticsField", "steps": "Open Tactics > Past orders with tagged orders (or click Fight from Tactics)", "expected": "No console errors", "actual": "Console error: 'Each child in a list should have a unique \"key\" prop ... It was passed a child from TacticsField' (stack at plan.tsx:257 <button>)" }
  ],
  "verdict": "request changes"
}
```
