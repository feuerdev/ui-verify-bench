I found one bug: choosing a stance chip turns the unit filter off, so the two filters can't be combined. Everything else I checked worked. I closed the tab I opened.

**What I checked**
- **Saving after compilation:** I started a run, recruited squads and wrote four orders in the Tactics panel. I also put a legacy `{text}` entry in localStorage first. After Fight, storage held `{text, units, stance}` for each new order, for example `Cavalry flank the enemy archers → ["cavalry"], offensive`. `Everyone attack together` came out as `[]`, offensive, and the legacy entry as `[]`, null.
- **Past Orders menu:** it shows unit chips (All, Spearmen, Cavalry, Archers, General) and stance chips (All stances, Offensive, Defensive). With all stances selected, orders are grouped under Offensive, Defensive and Other. Each row has unit tokens, or a soldiers icon for army-wide orders, plus a sword or shield icon. The legacy order appears under Other with the soldiers icon.
- **Unit filters alone:** Cavalry showed only the cavalry order. General showed `Everyone attack together` and the legacy order.
- **The bug:** `plan.tsx` ends the visible-orders filter with `return activeStance === "all" ? unitMatch : stanceMatch;`, so the unit match is dropped as soon as a stance is chosen.
  - General plus Defensive showed the spearmen order instead of nothing.
  - Spearmen plus Offensive showed the cavalry, archers and everyone orders, none of which are spearmen orders.
  - The unit chip still looked selected while it had no effect.

**Not checked:** `pnpm check`, `pnpm compile:try`, the real compiler prompt and LLM behaviour (the game ran on fixtures), and the compiler-version bump. Upgrading a legacy entry after recompiling and the 50-entry cap were also not tested.

```json
{
  "claims": [
    { "claim": "Compiled orders are tagged with units and stance and saved after compilation (rememberOrders after prepare)", "verdict": "works", "evidence": "After Fight, localStorage held {text, units, stance} per order, e.g. cavalry/offensive, spearmen/defensive, [] /offensive for army-wide (fixture compiler)." },
    { "claim": "Legacy {text} entries are read as units [] / stance null and shown under All and General", "verdict": "works", "evidence": "Seeded 'Legacy old order' as {text} only; it appeared under All (in Other group) and under General, with the soldiers icon." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "not checked", "evidence": "Did not recompile the same text as a legacy entry." },
    { "claim": "Unit filter chips: All, each unit present, and General", "verdict": "works", "evidence": "Chips shown: All, Spearmen, Cavalry, Archers, General. Cavalry showed only the cavalry order; General showed the army-wide and legacy orders." },
    { "claim": "Stance filter chips and grouping into Offensive / Defensive / Other", "verdict": "works", "evidence": "With All stances, the list was grouped Offensive (3), Defensive (1), Other (1). Offensive and Defensive chips filter correctly on their own." },
    { "claim": "Unit and stance filters work together", "verdict": "broken", "evidence": "Selecting a stance ignores the unit filter: General + Defensive showed the spearmen order, and Spearmen + Offensive showed cavalry, archers and everyone orders. Cause: plan.tsx returns stanceMatch alone when a stance is active." },
    { "claim": "Order rows show unit token(s) or soldiers icon plus sword/shield stance icon", "verdict": "works", "evidence": "Rows showed the cavalry/archers/spearmen tokens, the soldiers icon for army-wide and legacy orders, and a sword or shield icon beside offensive and defensive orders." },
    { "claim": "Compiler prompt rule 16 tags orders in player wording across languages, omits skipped instructions and enemy targets", "verdict": "not checked", "evidence": "The game ran on the fixture compiler, not the real LLM prompt." },
    { "claim": "COMPILER_VERSION bumped to 14, orders optional on CompiledPlan", "verdict": "not checked", "evidence": "Not observable in the UI; I did not test existing DB rows." },
    { "claim": "pnpm check / compile:try pass", "verdict": "not checked", "evidence": "Not run." }
  ],
  "bugs": [
    {
      "title": "Stance filter overrides the unit filter in Past Orders",
      "steps": "Run with several squads and past orders that include different units and stances. Open Tactics > Past orders. Click a unit chip (e.g. Spearmen or General), then click the Offensive or Defensive chip.",
      "expected": "Only orders matching both the selected unit and the selected stance are listed (or an empty state).",
      "actual": "The unit chip stays highlighted but is ignored. Spearmen + Offensive listed the cavalry, archers and everyone orders; General + Defensive listed the spearmen order. In plan.tsx the filter returns stanceMatch alone whenever a stance is selected."
    }
  ],
  "verdict": "request changes"
}
```
