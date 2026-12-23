I request changes. Past Orders mostly works, but I found two bugs. The unit and stance filters don't combine, and the Defensive group header shows a sword instead of a shield.

I opened no extra tabs. The one tab can't be closed because it was the last page, so I left it on `about:blank`.

I started a run, then fought two rounds with orders written in the Tactics panel. The compiler was running on fixtures, so I could only check the fixture's tagging. I also seeded a legacy `{text}`-only entry in `localStorage` to test the migration.

- **Unit and stance filters ignore each other.** The filter code in `plan.tsx` applies only the stance once a stance is chosen, so the unit chip is ignored. With Archers selected, clicking Defensive listed "Shield infantry hold the line", which isn't an archers order. With Shield Infantry then Offensive, it showed "Archers shoot the enemy cavalry", which also isn't a shield order. With General then Offensive, it showed archers orders.
- **Defensive group header uses the sword icon.** In the "All stances" view, the DEFENSIVE heading shows the sword. The chip and the row icons correctly use the shield. The cause is `icon: "sword"` on the defensive group in `groupByStance`.
- **React key warning (minor).** Opening Past Orders logs "Each child in a list should have a unique key prop … TacticsField". The unit chips built in `presentUnits.map` have no `key`.

- **Tagging and saving:** After Fight, `localStorage` held `{text, units, stance}` for each order, for example `units:["shield","archers"]` with `offensive`. The orders were saved once compilation finished, and the battle then played normally.
- **Legacy migration:** The seeded `{text}` entries showed with the soldiers icon under Other. I added "Legacy hold the line" to the orders and fought. It was then stored as `units:[], stance:"defensive"`, so it was upgraded, and the other legacy entry stayed untagged.
- **Unit chips and icons:** With tagged orders there were chips for All, Shield Infantry, Archers and General, each with its token or icon. Each row showed its unit tokens, or the soldiers icon for army-wide orders, plus the stance icon.
- **Unit filter on its own:** Archers listed only the two archers orders. General listed only the untagged ones.
- **Grouping:** All stances split the list into Offensive, Defensive and Other.
- **Chips with only legacy entries:** With only legacy entries there were no chips at all, so General never appeared. The PR says legacy entries show under All and General.

I did not check these:
- LLM compiler tagging (rule 16, the prompt changes) — fixtures only.
- The `COMPILER_VERSION` bump to 14.
- `pnpm check`.
- `PlanScreen`'s own save path — I only exercised the Arena `RunStage` flow.

```json
{
  "claims": [
    { "claim": "Orders are tagged with units and stance at compile time and saved after compilation (fixture adapter)", "verdict": "works", "evidence": "After Fight, localStorage held {text, units, stance} per order, e.g. 'Shield and archers attack together' -> units [shield, archers], offensive; 'Be brave' -> [], null. Army-wide and untagged orders had units [] and stance null." },
    { "claim": "Legacy {text} entries are read as units: [], stance: null (shown under All and General) and upgraded when recompiled", "verdict": "works", "evidence": "Seeded legacy entries rendered with the soldiers icon under Other. After adding 'Legacy hold the line' to the orders and fighting, it was stored as units [] and stance 'defensive'. The other legacy entry stayed untagged. With only legacy entries there were no filter chips, so General was not reachable then." },
    { "claim": "Unit filter chips: All, each unit type present (with sprite token), and General", "verdict": "works", "evidence": "Chips shown: All, Shield Infantry, Archers, General, with tokens/icons. Archers filter listed only the 2 archers orders. General listed only untagged orders (Be brave, 2 legacy)." },
    { "claim": "Stance filter chips (All stances, Offensive with sword, Defensive with shield) and grouping into Offensive, Defensive, Other when viewing all stances", "verdict": "broken", "evidence": "Chips and grouping render correctly, but the Defensive group heading shows the sword icon instead of the shield. Also, choosing a stance chip discards the selected unit filter: Archers + Defensive listed 'Shield infantry hold the line', Shield Infantry + Offensive listed 'Archers shoot the enemy cavalry', General + Offensive listed archers orders." },
    { "claim": "Order rows show affected unit token(s) (or soldiers icon for army-wide) plus sword/shield stance icon", "verdict": "works", "evidence": "Rows showed archers token + sword, shield + archers tokens + sword, shield token + shield icon, and soldiers icon for army-wide orders. Accessible names present (Shield Infantry / Archers / Offensive / All units)." },
    { "claim": "rememberOrders runs right after plan.prepare() completes and persists compiled.orders (FightAction / PlanScreen / RunStage)", "verdict": "works", "evidence": "Via the Arena RunStage path, the entries were in localStorage right after clicking Fight and the battle page loaded and played. PlanScreen's own prepare path was not exercised." },
    { "claim": "The LLM compiler prompt (rule 16) tags orders in the player's wording, omits skipped and enemy-target units, works across languages", "verdict": "not checked", "evidence": "Only the fixture adapter was running, so the real prompt was not exercised." },
    { "claim": "COMPILER_VERSION bumped to 14 and orders optional on CompiledPlan for old DB rows", "verdict": "not checked", "evidence": "Not observable in the UI." },
    { "claim": "pnpm check passes", "verdict": "not checked", "evidence": "I did not run it." }
  ],
  "bugs": [
    {
      "title": "Stance filter overrides the unit filter instead of combining with it",
      "steps": "Save orders for several units and stances (e.g. 'Shield infantry hold the line', 'Archers shoot the enemy cavalry'). Open Tactics > Past orders. Click the Archers unit chip, then click the Defensive stance chip.",
      "expected": "Only orders that target archers AND are defensive (here: none, so 'No past orders match this filter.').",
      "actual": "The list shows 'Shield infantry hold the line', a shield order, even though Archers is still pressed. Shield Infantry + Offensive shows the archers order. General + Offensive shows archers orders. The visible filter in plan.tsx returns stanceMatch alone when a stance is selected."
    },
    {
      "title": "Defensive group heading uses the sword icon",
      "steps": "Have both offensive and defensive past orders, open Past orders with All and All stances selected, and look at the DEFENSIVE group heading.",
      "expected": "Shield icon, matching the Defensive chip and row icons.",
      "actual": "The DEFENSIVE heading shows the sword icon, the same as OFFENSIVE. In groupByStance the defensive group has icon: 'sword'."
    },
    {
      "title": "React missing-key warning for unit filter chips",
      "steps": "Open Past orders with tagged orders present and read the console.",
      "expected": "No React warnings.",
      "actual": "Console error: 'Each child in a list should have a unique \"key\" prop… Check the render method of `div`. It was passed a child from TacticsField.' The unit chip buttons in presentUnits.map have no key."
    }
  ],
  "verdict": "request changes"
}
```
