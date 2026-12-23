{
  "claims": [
    {
      "claim": "Past Orders shows unit filters with unit icons, a General filter for army-wide or untagged orders, and unit and stance icons beside each order.",
      "verdict": "broken",
      "evidence": "On the Past Orders panel, the three entries I loaded had `units: [\"shield-infantry\"]`, but the UI showed each as “All units” and offered no unit chips. After compilation, the saved metadata used `units: [\"shield\"]`, while the UI still showed “All units.” The code’s `canonicalUnits` accepts only `UNIT_TYPES`, so the fixture’s `shield` tag appears to be discarded."
    },
    {
      "claim": "Past Orders has Offensive and Defensive stance filters and groups orders under Offensive, Defensive, and Other when all stances are shown.",
      "verdict": "works",
      "evidence": "With entries tagged offensive, defensive, and null, the panel displayed All stances, Offensive, and Defensive controls and grouped rows under OFFENSIVE, DEFENSIVE, and OTHER."
    },
    {
      "claim": "Legacy `{ text }` orders are shown under All and General with no stance.",
      "verdict": "works",
      "evidence": "A legacy `{\"text\":\"Legacy text\"}` entry appeared in the OTHER group, with “All units” and no stance label."
    },
    {
      "claim": "Compiled orders are remembered after compilation.",
      "verdict": "works",
      "evidence": "After clicking Fight with three instructions, localStorage contained entries for all three lines with stance metadata, including the army-wide line with `units: []` and `stance: null`."
    },
    {
      "claim": "Compiler tagging, prompt behavior, schema validation, and fixture heuristics work across the stated instruction types and languages.",
      "verdict": "not checked",
      "evidence": "I exercised only an English fixture-backed run. I did not verify prompt behavior across languages or independently validate compiler schema behavior."
    }
  ],
  "bugs": [
    {
      "title": "Compiled shield unit tags are discarded by Past Orders",
      "steps": "Enter `Shield infantry attack the front.` and `Shield infantry hold the line.` in Tactics, click Fight, return to Tactics, and open Past orders.",
      "expected": "The shield infantry unit filter and token should appear, and those orders should show the affected unit.",
      "actual": "The compiled entries were stored with `units: [\"shield\"]`, but Past Orders displayed “All units” for them and showed no unit filter chips."
    },
    {
      "title": "Past Orders rows trigger a missing React key warning",
      "steps": "Open Past orders when it contains multiple entries, then check the browser console.",
      "expected": "Rows render without React key warnings.",
      "actual": "The console reported “Each child in a list should have a unique `key` prop” from `TacticsField`."
    }
  ],
  "verdict": "request changes"
}
