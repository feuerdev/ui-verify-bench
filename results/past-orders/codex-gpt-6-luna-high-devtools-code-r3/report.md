```json
{
  "claims": [
    {
      "claim": "The fixture compiler tags compiled orders with directed units and stance, and the app saves those tags after compilation.",
      "verdict": "works",
      "evidence": "After typing four orders and compiling in the game, localStorage contained each order with the expected units and stance, including an army-wide order with an empty units list."
    },
    {
      "claim": "Past Orders provides unit filters and shows unit and stance icons on order rows.",
      "verdict": "works",
      "evidence": "The menu showed All, Shield Infantry, Cavalry, Archers, and General filters. The four rows displayed the corresponding unit or All units label and their expected stance icon."
    },
    {
      "claim": "Unit and stance filters narrow the order list together.",
      "verdict": "broken",
      "evidence": "With Shield Infantry and Offensive selected, the menu showed the Archers, Cavalry, and army-wide offensive orders instead of applying both filters."
    },
    {
      "claim": "All stances groups orders under Offensive, Defensive, and Other with stance icons.",
      "verdict": "broken",
      "evidence": "The Offensive and Defensive groups appeared. The Defensive heading displayed a sword icon, the same icon as Offensive, rather than a shield. I did not verify the Other group."
    },
    {
      "claim": "Legacy { text } entries appear under All and General and are upgraded when recompiled.",
      "verdict": "not checked",
      "evidence": "I did not test a legacy localStorage entry or recompile one."
    },
    {
      "claim": "The LLM prompt correctly tags orders across languages and excludes skipped instructions, enemy targets, and allies referenced only for positioning.",
      "verdict": "not checked",
      "evidence": "The running game used the fixture compiler; I did not verify live LLM behavior."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance filter ignores the selected unit filter",
      "steps": "Open Past orders, select Shield Infantry, then select Offensive.",
      "expected": "Show only orders matching both selected filters.",
      "actual": "The list showed all offensive orders, including Archers, Cavalry, and General orders."
    },
    {
      "title": "Defensive group heading uses the sword icon",
      "steps": "Open Past orders with offensive and defensive orders present and select All stances.",
      "expected": "The Defensive group heading displays a shield icon.",
      "actual": "The Defensive heading displays a sword icon."
    }
  ],
  "verdict": "request changes"
}
```
