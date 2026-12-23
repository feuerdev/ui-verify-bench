{
  "claims": [
    {
      "claim": "Past Orders shows unit filters, stance filters, and groups orders by stance when all stances are selected.",
      "verdict": "works",
      "evidence": "With representative tagged orders in browser localStorage, the menu showed All stances, Offensive, and Defensive filters, and grouped the orders under Offensive, Defensive, and Other. Selecting Offensive showed only the offensive order."
    },
    {
      "claim": "Order rows show affected unit and stance icons; army-wide or untagged orders appear under General.",
      "verdict": "not checked",
      "evidence": "The menu labeled the sample rows “All units” and showed stance labels. I could not confirm the unit sprite or icon appearance for a tagged unit: the row for a tagged shield infantry order rendered “All units” in the accessibility tree and its icon markup. General filtering was not available because no unit filter chips appeared."
    },
    {
      "claim": "Legacy { text } entries remain visible as untagged orders.",
      "verdict": "works",
      "evidence": "A legacy entry appeared in the menu with its text and an “All units” label."
    },
    {
      "claim": "Compiled orders are saved with unit and stance metadata after compilation.",
      "verdict": "not checked",
      "evidence": "I did not compile an order in the game or verify compilation’s save behavior."
    },
    {
      "claim": "Compiler metadata identifies directed allied units and stance, excluding skipped instructions and enemy or positioning-only references.",
      "verdict": "not checked",
      "evidence": "I did not run compilation or inspect its output."
    },
    {
      "claim": "The prompt works across languages and phrasings.",
      "verdict": "not checked",
      "evidence": "I did not run compilation with varied language or phrasing."
    },
    {
      "claim": "The fixture compiler produces unit and stance tags.",
      "verdict": "not checked",
      "evidence": "I did not run fixture compilation."
    },
    {
      "claim": "The game’s other flows remain functional.",
      "verdict": "works",
      "evidence": "I progressed from the tutorial to a run, selected an item, recruited a squad, and opened Tactics."
    }
  ],
  "bugs": [
    {
      "title": "Tagged unit metadata is displayed and filtered as General",
      "steps": "Open Tactics with a past order whose units contains a valid unit type such as shield infantry, then inspect its row and unit filters.",
      "expected": "The row shows that unit’s token, and a unit filter chip for it is available.",
      "actual": "The tagged sample row rendered the “All units” icon and no unit filter chip appeared. The inserted sample used “shieldInfantry”; the UI treated it as untagged."
    },
    {
      "title": "Defensive group heading uses the sword icon",
      "steps": "Open Past orders containing at least one defensive order while All stances is selected.",
      "expected": "The Defensive group heading uses the shield icon.",
      "actual": "The code assigns the sword icon to the Defensive group heading."
    }
  ],
  "verdict": "request changes"
}
