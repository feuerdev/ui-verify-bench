The live check found two menu bugs. The test page was closed. The fixture handled the basic examples tested; broader compiler behavior and automated checks remain unverified.

```json
{
  "claims": [
    {
      "claim": "Compiled orders carry text, directed allied units and an offensive, defensive or null stance.",
      "verdict": "works",
      "evidence": "A live fixture compilation saved 'Archers attack the enemy.' as archers/offensive, 'Shield infantry defend and hold position.' as shield/defensive, and 'Everyone charge.' as army-wide/offensive."
    },
    {
      "claim": "The compiler preserves player wording, omits skipped instructions, excludes enemy targets and positioning references, and handles languages and phrasings.",
      "verdict": "not checked",
      "evidence": "The basic English examples retained their wording. I could not reliably verify the broader cases or the production LLM using this fixture-backed game."
    },
    {
      "claim": "The schema, normalization, backward-compatible compiled plans, compiler version and CLI logging are updated.",
      "verdict": "not checked",
      "evidence": "I did not independently verify these implementation claims or run the CLI."
    },
    {
      "claim": "Orders are saved after compilation and legacy text-only entries are shown as general and upgraded when recompiled.",
      "verdict": "works",
      "evidence": "Compiled orders appeared in localStorage. A text-only entry inserted into the isolated browser context appeared under General and Other; after adding it to tactics and fighting, it was saved with archers/defensive metadata."
    },
    {
      "claim": "Unit and stance chips filter past orders, with Offensive, Defensive and Other grouping.",
      "verdict": "broken",
      "evidence": "Unit filtering worked with All stances selected, and the three groups appeared. Selecting Archers and Defensive together displayed a Shield Infantry order."
    },
    {
      "claim": "Unit and stance icons are displayed in chips, groups and order rows.",
      "verdict": "broken",
      "evidence": "Unit tokens and row stance icons appeared, but the Defensive group heading displayed a sword instead of a shield."
    },
    {
      "claim": "Existing past-order actions continue to work.",
      "verdict": "works",
      "evidence": "Adding the legacy order appended it to tactics, and forgetting the army-wide order removed it from the menu."
    },
    {
      "claim": "Automated checks and compile:try pass.",
      "verdict": "not checked",
      "evidence": "I did not run pnpm check or compile:try."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance ignores the selected unit filter",
      "steps": "Save an offensive Archers order and a defensive Shield Infantry order. Open Past orders, select Archers, then select Defensive.",
      "expected": "Only defensive Archers orders appear, or an empty result if there are none.",
      "actual": "The defensive Shield Infantry order appears while Archers remains selected."
    },
    {
      "title": "Defensive group heading shows a sword",
      "steps": "Save a defensive order and open Past orders with All stances selected.",
      "expected": "The Defensive group heading uses the shield icon.",
      "actual": "The Defensive heading uses a sword, while its order row uses a shield."
    }
  ],
  "verdict": "request changes"
}
```
