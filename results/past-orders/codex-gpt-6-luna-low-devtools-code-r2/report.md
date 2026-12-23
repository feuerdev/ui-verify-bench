```json
{
  "claims": [
    {
      "claim": "Compiled orders carry directed allied unit types and offensive/defensive stance metadata.",
      "verdict": "works",
      "evidence": "After compiling “Everyone attack!” the game saved it with units [] and stance offensive. After compiling “Shield Infantry hold position.” it saved units [\"shield\"] and stance defensive."
    },
    {
      "claim": "Orders are saved after compilation and past orders support legacy {text} entries.",
      "verdict": "works",
      "evidence": "Compiled orders appeared in localStorage after each fight. A seeded legacy {text: \"Legacy army order\"} entry rendered as an All units order with no unit or stance filters."
    },
    {
      "claim": "Past Orders provides unit filters, stance filters, stance grouping, unit icons, and stance icons.",
      "verdict": "works",
      "evidence": "The menu showed All, Shield Infantry, General, All stances, Offensive, and Defensive. Shield Infantry filtering showed only its defensive order; General showed the army-wide offensive order. All stances grouped the two orders under OFFENSIVE and DEFENSIVE. Rendered rows showed the unit/general and stance icons."
    },
    {
      "claim": "Compiler prompt tagging works across languages and phrasings, excludes enemy targets and positioning-only allies, and omits skipped instructions.",
      "verdict": "not checked",
      "evidence": "I exercised two simple English orders in the running fixture-backed game. I did not verify multilingual phrasing, enemy-target exclusion, positioning-only references, or skipped instructions."
    },
    {
      "claim": "Fixture heuristic produces unit and stance tags.",
      "verdict": "works",
      "evidence": "The running game saved unit-specific defensive and army-wide offensive metadata for the two orders I compiled."
    },
    {
      "claim": "Existing saved orders migrate and are upgraded when recompiled.",
      "verdict": "not checked",
      "evidence": "Legacy {text} rendering was verified. I did not recompile that legacy entry to verify its metadata is upgraded."
    },
    {
      "claim": "The PR does not break other game flows.",
      "verdict": "not checked",
      "evidence": "I reached and completed two run fights and returned to tactics. I did not check the full game or all flows."
    }
  ],
  "bugs": [
    {
      "title": "Past Orders unit filter chips lack React keys",
      "steps": "Open a run’s Tactics panel after saving at least one unit-specific order, then open Past orders.",
      "expected": "The unit filter chip list renders without React warnings.",
      "actual": "During the second fight’s tactics render, the browser console reported: “Each child in a list should have a unique \\\"key\\\" prop.” The warning points to a child passed from TacticsField; the unit filter maps presentUnits to buttons without keys."
    }
  ],
  "verdict": "request changes"
}
```
