The game saved and displayed tagged orders, but the filters fail when combined, and fixture tagging misclassifies multiple orders written on one line. The test page was closed.

```json
{
  "claims": [
    {
      "claim": "Compiled orders retain the player's wording and identify directed units and stance.",
      "verdict": "broken",
      "evidence": "Separate lines were saved with their wording and tags. However, three orders written on one line were saved as one Archers/offensive order, including a separate Shield Infantry defensive instruction."
    },
    {
      "claim": "Compiled metadata excludes enemy targets and allies referenced only for positioning.",
      "verdict": "works",
      "evidence": "In the fixture, 'Cavalry charge enemy archers' was tagged Cavalry only, and 'Archers move behind shield infantry' was tagged Archers only."
    },
    {
      "claim": "The compiler omits skipped instructions and recognizes orders across languages and phrasings.",
      "verdict": "not checked",
      "evidence": "The running game used the fixture compiler. I did not verify the LLM compiler, multilingual recognition, or a confirmed skipped instruction."
    },
    {
      "claim": "The schema, normalization, optional backwards-compatible compiled orders, compiler version, prompt and CLI logging were updated.",
      "verdict": "not checked",
      "evidence": "I did not independently verify each of these implementation claims or run the CLI."
    },
    {
      "claim": "Orders are saved after compilation with text, units and stance.",
      "verdict": "works",
      "evidence": "After fighting with separate order lines, localStorage contained their text, unit arrays and stance values; they appeared in Past Orders in the next round."
    },
    {
      "claim": "Legacy text-only orders are readable and upgraded when recompiled.",
      "verdict": "works",
      "evidence": "A text-only legacy entry appeared in Past Orders as All units. Recompiling the same wording replaced it with an Archers/defensive entry."
    },
    {
      "claim": "Unit and stance chips filter past orders, and all stances groups them as Offensive, Defensive and Other.",
      "verdict": "broken",
      "evidence": "Grouping and unit filtering worked individually, but selecting Defensive while Archers remained selected displayed Shield Infantry and General orders. With only a legacy entry, no All or General chips appeared."
    },
    {
      "claim": "Unit tokens and offensive, defensive and army-wide icons appear in the menu.",
      "verdict": "works",
      "evidence": "The menu showed unit tokens in chips and rows, sword and shield stance icons, and the soldiers icon for a general order."
    },
    {
      "claim": "The full check suite and compile:try pass.",
      "verdict": "not checked",
      "evidence": "I did not run pnpm check or compile:try."
    }
  ],
  "bugs": [
    {
      "title": "Stance selection ignores the selected unit filter",
      "steps": "Save orders for multiple units with different stances. Open Past Orders, select Archers, then select Defensive.",
      "expected": "Only defensive orders tagged Archers appear, or an empty-filter message appears if there are none.",
      "actual": "The Archers chip remains selected, but defensive Shield Infantry and General orders appear."
    },
    {
      "title": "Fixture merges multiple same-line orders into a misleading tag",
      "steps": "Compile 'Archers attack the enemy. Shield infantry defend and hold position. Everyone stay together.' and open Past Orders.",
      "expected": "The distinct instructions are saved with their respective units and stances.",
      "actual": "The entire line is saved as one Archers/offensive order, so the shield and army-wide instructions cannot be found under their respective filters."
    },
    {
      "title": "Legacy-only history has no General filter",
      "steps": "With only a legacy text-only entry in past orders, reload Tactics and open Past Orders.",
      "expected": "The legacy entry is available under All and General.",
      "actual": "The entry is displayed as All units, but neither the All nor General chip is shown."
    }
  ],
  "verdict": "request changes"
}
```
