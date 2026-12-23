{
  "claims": [
    {
      "claim": "Compiled order metadata is recognized at compile time and includes directed units and stance.",
      "verdict": "broken",
      "evidence": "In the running game, I compiled “Shield Infantry hold the line defensively. Everyone attack!” The saved order had `units: []` and `stance: \"offensive\"`. The unit reference was not tagged, and the general order was merged into the same row."
    },
    {
      "claim": "Orders are saved after compilation with unit and stance tags.",
      "verdict": "broken",
      "evidence": "After the fight, Past Orders showed the compiled text and offensive stance icon, but labeled the unit as “All units.” The stored entry had no unit tags."
    },
    {
      "claim": "Legacy `{ text }` orders are read as General and upgraded when recompiled.",
      "verdict": "not checked",
      "evidence": "I did not test a legacy localStorage entry or its recompilation."
    },
    {
      "claim": "Past Orders provides unit filters, stance filters, stance grouping, and unit and stance icons.",
      "verdict": "broken",
      "evidence": "The menu showed All stances and Offensive, grouped the order under OFFENSIVE, and displayed the stance icon’s accessible label. Because the compiled order had no unit tags, no unit filter chips appeared and the row showed “All units.” I did not observe a Defensive filter or a row with a unit token."
    },
    {
      "claim": "The change has no other regressions.",
      "verdict": "not checked",
      "evidence": "I checked one live run through the Past Orders menu. I did not run the test suite or inspect every flow."
    }
  ],
  "bugs": [
    {
      "title": "Compiled order loses its directed unit",
      "steps": "In the running game, start a run, recruit Shield Infantry, enter “Shield Infantry hold the line defensively. Everyone attack!” in Tactics, fight, then open Past Orders on the next round.",
      "expected": "The compiled order should be tagged with the directed unit, shown with its unit token, and available under that unit’s filter. The army-wide instruction should be represented separately if it compiles as a separate order.",
      "actual": "Past Orders showed one row labeled “All units” with an offensive stance; there was no Shield Infantry filter chip."
    },
    {
      "title": "Defensive stance is classified as offensive when the same instructions include an attack",
      "steps": "Use “Shield Infantry hold the line defensively. Everyone attack!” as the tactics instructions, compile by fighting, then open Past Orders.",
      "expected": "The order directed to hold defensively should carry the defensive stance, independently of a separate army-wide attack order.",
      "actual": "The combined text was stored as one order with `stance: \"offensive\"` and shown under OFFENSIVE."
    }
  ],
  "verdict": "request changes"
}
