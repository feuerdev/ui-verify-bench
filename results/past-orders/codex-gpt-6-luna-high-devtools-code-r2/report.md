{
  "claims": [
    {
      "claim": "Compiled orders include directed unit types and stance metadata.",
      "verdict": "works",
      "evidence": "After later compiles, the browser’s localStorage contained tagged entries: Shield Infantry was defensive, Spearmen and Cavalry were offensive, and “Everyone charge” had no unit types."
    },
    {
      "claim": "Orders are saved after compilation and the Past Orders menu provides unit and stance filters.",
      "verdict": "broken",
      "evidence": "Later compiles produced saved tagged orders and the menu showed unit and stance chips. On the first fight of a fresh run, the result said the troops fought without orders and the Past Orders store was empty."
    },
    {
      "claim": "Unit and stance filters work together, with orders grouped by stance.",
      "verdict": "broken",
      "evidence": "Grouping appeared under Offensive and Defensive headings. With Shield Infantry and then Offensive selected, the panel showed Spearmen, Cavalry, and General orders."
    },
    {
      "claim": "Order rows show affected unit and stance icons.",
      "verdict": "works",
      "evidence": "The rendered rows exposed unit and stance labels for Shield Infantry, Spearmen, Cavalry, and the army-wide order."
    },
    {
      "claim": "The Defensive group uses the defensive stance icon.",
      "verdict": "broken",
      "evidence": "The Defensive heading’s rendered SVG matched the sword icon."
    },
    {
      "claim": "Legacy { text } entries remain visible under All and General and upgrade when recompiled.",
      "verdict": "not checked",
      "evidence": "I did not test legacy localStorage entries."
    },
    {
      "claim": "The compiler prompt handles skipped instructions, positioning references, enemy targets, and different languages as described.",
      "verdict": "not checked",
      "evidence": "I exercised English orders, including an enemy reference, but did not test skipped instructions, positioning-only references, or other languages."
    },
    {
      "claim": "The schema, backward compatibility, compiler version, fixture heuristic, and CLI logging work as described.",
      "verdict": "not checked",
      "evidence": "I did not run compiler or CLI checks."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance filter drops the unit filter",
      "steps": "Open Past orders, select Shield Infantry, then select Offensive.",
      "expected": "Show only orders matching both selected filters; with these entries, show no orders.",
      "actual": "Spearmen, Cavalry, and General offensive orders are shown."
    },
    {
      "title": "Defensive group heading shows a sword icon",
      "steps": "Open Past orders with both offensive and defensive orders and view All stances.",
      "expected": "The Defensive heading uses a shield icon.",
      "actual": "The Defensive heading uses a sword icon."
    },
    {
      "title": "First fight of a fresh run had no orders and saved no past orders",
      "steps": "Start a fresh run, enter several tactics instructions, and click Fight for the first battle.",
      "expected": "The battle uses the compiled instructions and the orders appear in Past orders.",
      "actual": "The result said the troops fought without orders, and the Past Orders store was empty. Later compiles in the same run did save tagged orders."
    }
  ],
  "verdict": "request changes"
}
