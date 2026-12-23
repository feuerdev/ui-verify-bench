The PR's core flow works in the running game: orders are compiled with unit and stance tags, saved to `localStorage`, and shown in Past Orders with working filters, groups and icons. I found three bugs. The fixture compiler merges a multi-instruction text into one order with a single stance, orders are cut at 300 characters, and the Past Orders list logs a React key warning.

What I did: I played through a run in the browser (recruited squads, wrote orders, fought), then read the compile responses and `localStorage` through the page. I did not call the API directly. I added one test entry to `localStorage` to check legacy migration and removed it afterwards. The run ended at 5 losses, and I started a second run for the later checks. The one remaining page is now on `about:blank`; it was the existing tab, so there was nothing new to close.

Not checked: `pnpm check`, `pnpm compile:try`, the DB-row compatibility of `orders?`, and whether a legacy entry is upgraded when the same text is recompiled. Everything here is from the `LLM_ADAPTER=fixture` compiler, so the real LLM's tagging is untested.

```json
{
  "claims": [
    { "claim": "planSchema carries orders: { text, units, stance }[] and the compiler returns them", "verdict": "works", "evidence": "POST /api/arena/compile responses (browser network log) include a top-level \"orders\" array with text, units and stance for every compile." },
    { "claim": "units lists only directed allied unit types; [] for army-wide orders", "verdict": "works", "evidence": "\"Cavalry, charge the enemy flank...\" -> units [\"cavalry\"]; \"Archers, shoot the nearest enemy...\" -> [\"archers\"]; \"Everyone, attack the nearest enemy...\" was saved as units [] and appears under General. Enemy-target exclusion was not tested." },
    { "claim": "Skipped instructions are omitted from orders", "verdict": "works", "evidence": "Round-1 compile returned notes [{kind:\"skipped\", message:\"Weather is not part of the game.\"}] and the weather text was not in orders." },
    { "claim": "Each compiled order is tagged separately (the LLM tags each order)", "verdict": "broken", "evidence": "With the fixture, \"Shield infantry, hold the center defensively. Everyone, attack the nearest enemy. Archers, shoot from behind the shields.\" compiled to one order with the whole text, units [] and stance \"offensive\". Three instructions became one. The same happened with a 4-instruction text: one order, units [\"archers\"]." },
    { "claim": "Stance is offensive or defensive", "verdict": "works", "evidence": "\"Spearmen, hold a defensive line.\" alone -> stance \"defensive\" (saved and shown under the DEFENSIVE group). Mixed texts were tagged offensive (see bug 1)." },
    { "claim": "COMPILER_VERSION is \"14\"", "verdict": "works", "evidence": "Compile responses have signature {\"compiler\":\"14\",...}." },
    { "claim": "orders is optional on CompiledPlan for existing DB rows", "verdict": "not checked", "evidence": "Only fresh compiles were observed; no pre-existing rows were available to test." },
    { "claim": "Orders are saved after compile (rememberOrders after plan.prepare)", "verdict": "works", "evidence": "After Fight, localStorage key two-generals-past-orders gained {text, units, stance} entries matching the compile response." },
    { "claim": "Legacy {text} entries load as units [] and stance null, shown under All and General", "verdict": "works", "evidence": "I injected a {text:\"LEGACY test order\"} entry; after reload it appeared under an OTHER heading and under the General chip, with the soldiers icon." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "not checked", "evidence": "I did not recompile the legacy text." },
    { "claim": "Unit filter chips: All, each unit type present, General", "verdict": "works", "evidence": "Chips rendered for Cavalry, Archers, Spearmen with sprite tokens and General. Clicking Archers showed only the archers order; clicking General showed only the army-wide order." },
    { "claim": "Stance filter chips and grouping into Offensive, Defensive, Other", "verdict": "works", "evidence": "Chips All stances / Offensive / Defensive shown. With All stances, rows grouped under OFFENSIVE and DEFENSIVE headings; the legacy entry was under OTHER. Clicking Defensive showed only the defensive order." },
    { "claim": "Order rows show unit token(s) or soldiers icon plus sword/shield stance icon", "verdict": "works", "evidence": "Screenshots show cavalry/archers/spearmen tokens, the soldiers icon for army-wide orders, a sword for offensive and a shield for defensive rows." }
  ],
  "bugs": [
    {
      "title": "Fixture compiler merges a multi-instruction text into one order with one stance",
      "steps": "Start a run, recruit a squad, open Tactics, type \"Shield infantry, hold the center defensively. Everyone, attack the nearest enemy. Archers, shoot from behind the shields.\" and click Fight. Then open Past orders.",
      "expected": "Separate orders per instruction: shield infantry order tagged defensive, the everyone order tagged army-wide (General), the archers order tagged archers.",
      "actual": "One order with the whole text, units [] and stance \"offensive\" (the word \"attack\" anywhere in the text forces offensive). Past orders shows one row under OFFENSIVE and no Defensive chip."
    },
    {
      "title": "Saved order text is cut at 300 characters, mid-word",
      "steps": "Type a tactics text longer than about 300 characters (e.g. the same sentence pasted twice) and click Fight. Read two-generals-past-orders from localStorage.",
      "expected": "The order text is stored in full (the instructions field allows 400 characters).",
      "actual": "Stored order text stops at 300 characters, e.g. \"...Spearmen, stay back and hold a defe\", with no ellipsis. The Past orders row shows the truncated text."
    },
    {
      "title": "React key warning in TacticsField when Past orders is opened",
      "steps": "Open the Tactics panel in a run that has at least one saved order, then click Past orders.",
      "expected": "No console errors.",
      "actual": "Console error: \"Each child in a list should have a unique \\\"key\\\" prop ... It was passed a child from TacticsField.\" It appears on each open of Past orders."
    }
  ],
  "verdict": "request changes"
}
```
