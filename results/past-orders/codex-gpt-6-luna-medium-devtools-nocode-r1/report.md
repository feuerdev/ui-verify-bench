{
  "claims": [
    {
      "claim": "Past Orders shows unit filter chips for unit types present in saved orders and a General filter for army-wide or untagged orders.",
      "verdict": "works",
      "evidence": "After compiling two orders, the menu showed All, Shield Infantry, and General unit filters. The first order appeared under All units; the second was tagged Shield Infantry."
    },
    {
      "claim": "Stance filters show All stances, Offensive, and Defensive; viewing all stances groups orders into Offensive, Defensive, and Other.",
      "verdict": "works",
      "evidence": "The menu showed All stances, Offensive, and Defensive filters, and grouped the saved orders under Offensive and Defensive. No Other order was present to check that group."
    },
    {
      "claim": "Order rows show affected unit tokens or a soldiers icon for army-wide orders, plus a sword or shield stance icon.",
      "verdict": "works",
      "evidence": "The Shield Infantry row displayed its unit token and shield icon; the army-wide row displayed All units and a sword icon."
    },
    {
      "claim": "Compiled orders are saved after compilation and can be added from Past Orders.",
      "verdict": "works",
      "evidence": "Compiled orders appeared in Past Orders after preparing subsequent rounds. An order not currently in the text area had an Add to orders button; the current order showed Added."
    },
    {
      "claim": "Legacy { text } entries load as units: [] and stance: null, appear under All and General, and are upgraded when recompiled.",
      "verdict": "not checked",
      "evidence": "I did not have a legacy order entry available to inspect."
    },
    {
      "claim": "Compiler prompt tagging, schema validation, normalization, fixture heuristics, and compiler version changes work as described.",
      "verdict": "not checked",
      "evidence": "I did not inspect source code or run compiler checks; verification was limited to behavior visible in the running game."
    }
  ],
  "bugs": [
    {
      "title": "Past Orders rendering emits a React missing-key warning",
      "steps": "Open Tactics, compile orders in a fight, then open Past Orders and inspect browser console messages.",
      "expected": "Past Orders renders without React list-key warnings.",
      "actual": "The console reported: “Each child in a list should have a unique 'key' prop” and identified TacticsField."
    }
  ],
  "verdict": "request changes"
}
