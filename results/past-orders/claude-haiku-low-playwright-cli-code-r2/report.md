I checked the Past orders menu in the running game. Most of the PR's UI claims hold. I found one real bug (a React key warning on every render of the chips) and one fixture-heuristic quirk. The compiler-side claims could not be checked against a live LLM, so they are marked not checked.

**What I did:** Started a run, entered three one-line-per-order tactics, pressed Fight, and read `two-generals-past-orders` from localStorage. Then I opened Past orders, cycled every unit and stance filter, seeded a legacy `{text}` entry and an untagged entry to check grouping, took a screenshot, and recompiled to check the legacy upgrade. Browser is closed. My artifacts in the agent folder: `past-orders-menu.png` and the `.playwright-cli` snapshot and console logs.

**Findings:**
- Stored entries after Fight carry the expected `units` and `stance` (e.g. `Shield infantry, hold the center defensively.` → `["shield"]`, `defensive`).
- The filter chips, groups, and icons match the PR. The screenshot shows sword icons, unit tokens, and the soldiers icon for army-wide orders.
- The Defensive chip disappears when the Cavalry unit filter leaves no defensive orders. I read that as intended, not a bug.
- The shield icon is present in the DOM, but I did not see it rendered in a screenshot.

**Bugs:**
1. The unit chip buttons at `apps/web/src/components/plan.tsx:256` have no `key`, so the console logs "Each child in a list should have a unique key" each time the menu renders.
2. The fixture splits on newlines, but any line containing "Everyone" becomes army-wide (`units: []`). A single line like `Cavalry, charge… Shield infantry, hold… Everyone, attack.` loses its unit tags. This is dev-only fixture behaviour, so it is minor.

```json
{
  "claims": [
    { "claim": "Extended planSchema with orders: { text, units, stance }[] and the compiler returns it", "verdict": "not checked", "evidence": "Only the fixture adapter was exercised in the browser. The schema and the compiler output were not inspected directly. Indirect evidence: after Fight, localStorage held entries with units and stance from the compile response." },
    { "claim": "Compiler prompt (rule 16, plan format, example) makes the LLM tag orders in the player's wording, omit skipped instructions, exclude enemy targets", "verdict": "not checked", "evidence": "Requires a live LLM; the game runs on fixtures, so the prompt behaviour was not observed." },
    { "claim": "CompiledPlan exposes optional orders, COMPILER_VERSION bumped to 14", "verdict": "not checked", "evidence": "Not inspected in code or in the running game. Only the stored result of compile was seen." },
    { "claim": "Fixture heuristic produces unit and stance tags for LLM_ADAPTER=fixture", "verdict": "works", "evidence": "Tags appeared for separate lines: 'Cavalry, charge the left flank.' → cavalry/offensive; 'Shield infantry, hold the center defensively.' → shield/defensive; 'Spearmen, attack the enemy archers.' → spearmen/offensive (enemy split worked). Caveat: a line containing 'Everyone' is forced to units [] (see bug 2)." },
    { "claim": "rememberOrders runs after plan.prepare() and persists compiled.orders", "verdict": "works", "evidence": "After pressing Fight, two-generals-past-orders contained the three tagged orders with their units and stance." },
    { "claim": "Legacy { text } entries read as units [], stance null and show under All and General", "verdict": "works", "evidence": "Seeded '{\"text\":\"Legacy order from before tagging.\"}'. It appeared under the Other group under All, and was the only entry shown under the General filter." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "works", "evidence": "Added 'Hold the bridge quietly.' (seeded with units [archers], stance null) via Add to orders, pressed Fight, and storage became units [], stance 'defensive'. The untouched legacy entry stayed legacy, as expected." },
    { "claim": "Unit filter chips: All, each unit present in past orders with its token, and General", "verdict": "works", "evidence": "Chips were All, Shield Infantry, Spearmen, Cavalry, General; with the seeded data, Archers appeared and Shield disappeared. Each chip with entries filtered correctly (Cavalry → 1 entry, Archers → 'Hold the bridge quietly.', General → legacy/army-wide entries)." },
    { "claim": "Stance chips: All stances, Offensive, Defensive, filtering the list", "verdict": "works", "evidence": "Defensive showed 'Shield infantry, hold the center defensively.' only. Offensive showed the two offensive entries. The Defensive chip is hidden when the unit filter leaves no defensive orders." },
    { "claim": "With All stances, orders are grouped into Offensive, Defensive, and Other", "verdict": "works", "evidence": "Headings seen: 'Offensive' with the cavalry and spearmen entries, 'Defensive' with the shield entry (before the seeded data), and 'Other' with legacy and untagged entries." },
    { "claim": "Order rows show the affected unit token(s) or the soldiers icon for army-wide orders, plus sword/shield stance icon", "verdict": "works", "evidence": "Screenshot shows unit tokens beside Cavalry and Spearmen rows, a sword beside offensive rows, and the soldiers icon for the legacy/army-wide entry. Shield icon rendered in DOM but not seen in a screenshot." },
    { "claim": "sword and shield SVG icons added", "verdict": "works", "evidence": "The sword icon rendered in the screenshot. The shield icon was present as an SVG in the DOM (the Defensive row and chip), but was not visually confirmed." },
    { "claim": "pnpm check passes", "verdict": "not checked", "evidence": "Not run; the PR states node/pnpm are unavailable here." }
  ],
  "bugs": [
    {
      "title": "React key warning from unit filter chips in Past orders",
      "steps": "Start a run, go to Tactics, enter tagged orders, press Fight, return to Tactics, open Past orders. Read the browser console.",
      "expected": "No React warnings in the console.",
      "actual": "Console error: 'Each child in a list should have a unique \"key\" prop', reported as coming from TacticsField. The unit chip buttons at apps/web/src/components/plan.tsx:256 are mapped without a key."
    },
    {
      "title": "Fixture marks a multi-clause line as army-wide when it contains 'Everyone'",
      "steps": "With LLM_ADAPTER=fixture, enter one line: 'Cavalry, charge the left flank aggressively. Shield infantry, hold the center defensively. Everyone, attack.' and press Fight. Read the stored entry.",
      "expected": "Units cavalry and shield tagged, as the separate-line case does.",
      "actual": "Stored as units [], stance 'offensive' and shown under General/All units. classifyOrder in apps/server/src/compiler/fixture.ts checks for 'everyone' anywhere in the line. Dev-only fixture behaviour."
    }
  ],
  "verdict": "request changes"
}
```
