I found two issues: selecting a stance ignores the selected unit filter, and the fixture combines multiple sentences on one line into a single incorrectly tagged past order. I closed the game page opened for verification.

```json
{
  "claims": [
    {
      "claim": "Compiled orders contain the player's text, directed allied units, and offensive, defensive, or null stance.",
      "verdict": "broken",
      "evidence": "Separate lines were saved with cavalry/offensive, archers/defensive, and empty units/offensive tags. The same three sentences on one line were saved as one cavalry/offensive order, including the defensive archers instruction."
    },
    {
      "claim": "The compiler excludes enemy targets and allies referenced only for positioning, omits skipped instructions, and works across languages and phrasings.",
      "verdict": "not checked",
      "evidence": "In one fixture example, 'Cavalry attack the enemy archers' was tagged cavalry only. Positioning references, skipped instructions, other languages, and the LLM compiler were not checked."
    },
    {
      "claim": "CompiledPlan exposes normalized orders optionally for compatibility, the schema and prompt are updated, and the compiler version is 14.",
      "verdict": "not checked",
      "evidence": "The game ran with fixtures; these implementation and compatibility claims were not observable through the tested flow."
    },
    {
      "claim": "The fixture produces unit and stance tags, and try-compile logs orders.",
      "verdict": "not checked",
      "evidence": "The running fixture produced tags for separate lines, but combined multiple sentences on one line into one incorrectly tagged order. The CLI logging was not checked."
    },
    {
      "claim": "Orders are saved after compilation and persist as text, units, and stance.",
      "verdict": "works",
      "evidence": "After Fight started each battle, localStorage contained the compiled text and tags, and the orders appeared in Past Orders in the next round."
    },
    {
      "claim": "Legacy text-only orders appear under All and General and are upgraded when recompiled.",
      "verdict": "not checked",
      "evidence": "No legacy entries were available in the isolated browser session."
    },
    {
      "claim": "Past Orders provides unit and stance filters and groups all stances into Offensive, Defensive, and Other.",
      "verdict": "broken",
      "evidence": "All stances grouped the tested entries into Offensive and Defensive, and Archers alone filtered correctly. With Archers and Offensive both selected, cavalry and general orders appeared. With General and Defensive selected, an archers order appeared. Other grouping was not checked."
    },
    {
      "claim": "Unit chips and order rows show unit tokens, with soldiers for general orders and sword or shield icons for stance.",
      "verdict": "works",
      "evidence": "The menu displayed unit and General icons, sword and shield stance chips, and an archers token and shield beside the defensive order. Multiple-unit row icons were not checked."
    },
    {
      "claim": "The remaining game flow continues to work.",
      "verdict": "not checked",
      "evidence": "Recruiting, entering tactics, starting two fixture battles, skipping to results, and progressing to the next round worked. Other flows were not exhaustively tested."
    }
  ],
  "bugs": [
    {
      "title": "Stance filter ignores the selected unit",
      "steps": "Save a cavalry offensive order, an archers defensive order, and a general offensive order. Open Past Orders, select Archers, then Offensive.",
      "expected": "Only offensive orders tagged for archers appear, or an empty result if there are none.",
      "actual": "Cavalry and general offensive orders appear while Archers remains selected. Selecting General and Defensive likewise shows the archers order."
    },
    {
      "title": "Fixture combines multiple sentences on one line into a misclassified order",
      "steps": "Enter 'Cavalry attack the enemy archers. Archers defend and hold position. Everyone advance together.' on one line and fight, then inspect Past Orders.",
      "expected": "The distinct instructions are saved with their respective directed units and stances.",
      "actual": "The entire line is saved as one cavalry offensive order, so the archers defensive and general instructions cannot be found under their respective filters."
    }
  ],
  "verdict": "request changes"
}
```
