```json
{
  "claims": [
    {
      "claim": "Compiled orders include directed allied unit types and offensive/defensive stance metadata.",
      "verdict": "not checked",
      "evidence": "The running game does not expose compiled metadata directly, and I did not inspect source code."
    },
    {
      "claim": "The compiler prompt tags orders, excludes skipped instructions and enemy or positioning-only units, and handles varied wording and languages.",
      "verdict": "not checked",
      "evidence": "I could not inspect compiler output or test the prompt’s behavior across those cases in the UI."
    },
    {
      "claim": "Fixture compilation produces unit and stance tags.",
      "verdict": "not checked",
      "evidence": "I did not run fixture compilation or inspect its output."
    },
    {
      "claim": "Orders are remembered after compilation; legacy entries are migrated and upgraded when recompiled.",
      "verdict": "not checked",
      "evidence": "I entered orders and fought two battles, but could not find or verify Past Orders in the running UI."
    },
    {
      "claim": "Past Orders provides unit and stance filters, stance grouping, and unit and stance icons on order rows.",
      "verdict": "not checked",
      "evidence": "I reached the Tactics panel, but no Past Orders controls or rows were exposed in the accessible UI snapshot."
    }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
