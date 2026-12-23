{
  "claims": [
    {
      "claim": "Compiled plans include order text, directed units, and stance metadata; fixture compilation supplies tags.",
      "verdict": "works",
      "evidence": "Compiled three separate fixture orders in the game. The Past Orders panel showed Shield Infantry as defensive, Cavalry as offensive, and Everyone as an army-wide defensive order."
    },
    {
      "claim": "Orders are saved after compilation with their tags, and legacy `{ text }` entries are upgraded when recompiled.",
      "verdict": "not checked",
      "evidence": "Observed the newly compiled tagged orders in browser localStorage. Did not check legacy-entry migration."
    },
    {
      "claim": "Past Orders provides unit filters, including General for army-wide orders, and stance filters.",
      "verdict": "broken",
      "evidence": "All, Shield Infantry, Cavalry, General, All stances, Offensive, and Defensive chips appeared. General showed the army-wide order. Selecting Shield Infantry and then Offensive still displayed a Cavalry order, so the two filters do not combine."
    },
    {
      "claim": "Orders are grouped by Offensive, Defensive, and Other when all stances are shown, with unit and stance icons on rows.",
      "verdict": "broken",
      "evidence": "Offensive and Defensive groups appeared, and row metadata appeared. The Defensive group heading rendered the sword SVG. Did not observe an Other group because all tested orders had a stance."
    },
    {
      "claim": "The compiler prompt recognizes metadata across languages and phrasings, excludes enemy targets and positioning-only allies, and omits skipped instructions.",
      "verdict": "not checked",
      "evidence": "Did not test the live LLM compiler prompt; the running game used fixture-style results."
    },
    {
      "claim": "The PR's checks and full live development verification are complete.",
      "verdict": "not checked",
      "evidence": "Did not run `pnpm check` or inspect TypeScript diagnostics."
    }
  ],
  "bugs": [
    {
      "title": "Unit and stance filters do not combine",
      "steps": "Open Past orders, select Shield Infantry, then select Offensive.",
      "expected": "Only offensive orders affecting Shield Infantry remain visible.",
      "actual": "A Cavalry order remained visible alongside the Shield Infantry order."
    },
    {
      "title": "Defensive group heading uses the sword icon",
      "steps": "Open Past orders with defensive orders present and All stances selected.",
      "expected": "The Defensive group heading shows a shield icon.",
      "actual": "The Defensive heading rendered the sword SVG."
    }
  ],
  "verdict": "request changes"
}
