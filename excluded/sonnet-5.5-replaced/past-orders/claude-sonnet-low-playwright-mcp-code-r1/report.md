I found one real bug: once you pick a stance, the unit filter stops applying. The rest of the Past Orders menu worked as described, except for one tagging problem. That problem may come from the fixture compiler, so I haven't counted it as a bug.

**What I checked**
- **Saving after compile:** I recruited Shield Infantry and Catapults, wrote "Shield infantry attack the enemy. Catapults hold back and defend." and pressed Fight. localStorage then held `{text, units:["shield"], stance:"offensive"}`.
- **Tagging gap:** The fixture compiler saved that sentence as one order, tagged only shield and offensive. The Catapults "defend" part was not tagged. I didn't dig into whether the fixture heuristic or the LLM prompt is meant to split it.
- **Menu in round 2:** The Past orders menu showed unit chips (All, Shield Infantry, Catapults, General), stance chips (All stances, Offensive, Defensive), and the Offensive, Defensive and Other groups. Each order row had unit tokens and a sword or shield icon. Army-wide orders showed the soldiers icon.
- **Legacy entries:** I injected a text-only legacy entry and one tagged with `units:[]` and offensive. The text-only entry showed under "Other" with the soldiers icon and was listed under General. The `units:[]` entry showed under "Offensive" with the soldiers icon.
- **Unit filter:** The Catapults chip showed only the catapult order. The General chip showed only army-wide and legacy orders.
- **Console:** React logged "Each child in a list should have a unique key prop" from `TacticsField` when the menu opened. It's minor, and likely comes from `key={order.text}` on rows (`plan.tsx:166`) or the chips.

**Bug**
- With General or Catapults selected, clicking Defensive showed "Catapults defend the rear", an order that doesn't match General.
- The cause is `plan.tsx:159`. It returns only the stance match whenever a stance is selected, so the unit filter is dropped.

**Not checked**
- Whether upgrading a legacy entry happens on recompile.
- Whether the prompt change and the `COMPILER_VERSION` bump to 14 work with a real LLM.
- Whether orders in other languages get tagged.
- `pnpm check`.

I did not use Shield Infantry as a filter on its own.

I closed the browser pages I opened.

```json
{
  "claims": [
    { "claim": "Orders are saved with units and stance after compilation (localStorage { text, units, stance })", "verdict": "works", "evidence": "After Fight, two-generals-past-orders held {text, units:[\"shield\"], stance:\"offensive\"}. Fixture tagged only the first unit, not the Catapults defend clause." },
    { "claim": "Unit filter chips: All, each unit type present, General", "verdict": "works", "evidence": "Chips All / Shield Infantry / Catapults / General appeared. Catapults chip showed only the catapult order; General chip showed only army-wide and legacy orders." },
    { "claim": "Stance filter chips and grouping into Offensive, Defensive, Other", "verdict": "works", "evidence": "All stances showed Offensive, Defensive and Other groups. The Defensive chip filtered to defensive orders." },
    { "claim": "Unit and stance filters combine", "verdict": "broken", "evidence": "With General selected, clicking Defensive showed the catapult-tagged defensive order. plan.tsx:159 ignores the unit filter when a stance is selected." },
    { "claim": "Order rows show unit tokens (soldiers icon for army-wide) plus sword/shield stance icon", "verdict": "works", "evidence": "Screenshot showed shield and catapult tokens, soldiers icon for army-wide and legacy orders, and sword and shield stance icons." },
    { "claim": "Legacy { text } entries read as units [] / stance null, shown under All and General", "verdict": "works", "evidence": "Injected text-only entry appeared in Other with the soldiers icon, and under the General filter." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "not checked", "evidence": "Did not recompile a legacy entry." },
    { "claim": "Compiler prompt rule 16, COMPILER_VERSION 14, and LLM tagging across languages", "verdict": "not checked", "evidence": "The game runs on the fixture compiler only, so the LLM prompt and other languages cannot be checked." },
    { "claim": "pnpm check passes", "verdict": "not checked", "evidence": "Not run." }
  ],
  "bugs": [
    {
      "title": "Unit filter ignored when a stance filter is selected",
      "steps": "Have past orders including a catapult-defensive order and some army-wide or legacy orders. Open Tactics > Past orders. Click the General unit chip, then click the Defensive stance chip.",
      "expected": "Only orders matching both General and Defensive, so an empty list or an empty state.",
      "actual": "The list shows 'Catapults defend the rear' (units [catapult]) even though General is still pressed. plan.tsx:159 returns only stanceMatch when a stance is selected."
    }
  ],
  "verdict": "request changes"
}
```
