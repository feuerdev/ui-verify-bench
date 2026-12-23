The game run reached Past Orders and persisted the compiled order metadata. I could not verify every compiler prompt rule or the legacy-order migration through the game UI.

```json
{
  "claims": [
    {
      "claim": "Compiled orders include directed unit and stance metadata, and the fixture compiler produces tags.",
      "verdict": "works",
      "evidence": "After fighting with “Shield Infantry attack! Hold position.”, browser localStorage contained that order with units [\"shield\"] and stance \"offensive\"."
    },
    {
      "claim": "Past Orders saves orders after compilation and supports legacy entries.",
      "verdict": "not checked",
      "evidence": "The compiled order was saved after the fight. I did not test legacy entries or recompile an old entry."
    },
    {
      "claim": "Past Orders has unit and stance filters, stance grouping, and unit and stance icons.",
      "verdict": "works",
      "evidence": "The panel showed All and Shield Infantry unit chips, All stances and Offensive stance chips, an OFFENSIVE group, and Shield Infantry and Offensive icons for the saved order. I did not see General, Defensive, or Other in this run."
    },
    {
      "claim": "The compiler prompt tags orders in the player's wording across languages and excludes skipped instructions, enemy targets, and allies used only for positioning.",
      "verdict": "not checked",
      "evidence": "I did not exercise these compiler cases in the running game."
    },
    {
      "claim": "The UI changes work without other regressions.",
      "verdict": "broken",
      "evidence": "Opening Past Orders produced a React console warning: “Each child in a list should have a unique key prop.”"
    }
  ],
  "bugs": [
    {
      "title": "Past Orders renders a missing-key React warning",
      "steps": "Open a run, reach Tactics with a saved past order, then open Past orders.",
      "expected": "The panel renders without React list-key warnings.",
      "actual": "Chrome DevTools reported “Each child in a list should have a unique key prop” from TacticsField."
    },
    {
      "title": "Defensive group is configured with the sword icon",
      "steps": "Open Past orders when it contains at least one defensive order and view all stances.",
      "expected": "The Defensive group uses the shield icon.",
      "actual": "The group configuration in the PR assigns icon \"sword\" to the Defensive group."
    }
  ],
  "verdict": "request changes"
}
```
