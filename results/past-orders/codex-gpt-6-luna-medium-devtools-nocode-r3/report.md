{
  "claims": [
    {
      "claim": "Compiled orders are saved with unit and stance metadata, and Past Orders shows tagged orders.",
      "verdict": "works",
      "evidence": "After the first fight, Past Orders showed the three entered orders with Shield Infantry/Defensive, Spearmen/Offensive, and All units/Defensive labels. The page’s localStorage contained matching text, units, and stance fields."
    },
    {
      "claim": "Past Orders includes All, unit-type chips, and General for army-wide orders.",
      "verdict": "works",
      "evidence": "The menu showed All, Shield Infantry, Spearmen, and General. Selecting Shield Infantry showed only its order; selecting General showed only “Everyone hold the line.”"
    },
    {
      "claim": "Past Orders includes All stances, Offensive, and Defensive filters, and groups orders by stance when all stances are shown.",
      "verdict": "works",
      "evidence": "The menu showed all three stance chips. With All stances selected, orders appeared under OFFENSIVE and DEFENSIVE headings; selecting Offensive showed the Spearmen order."
    },
    {
      "claim": "Order rows show unit and stance icons.",
      "verdict": "works",
      "evidence": "The rendered order rows included SVG icons alongside the unit and stance labels."
    },
    {
      "claim": "Legacy { text } entries are read as units: [] and stance: null, shown under All and General, and upgraded when recompiled.",
      "verdict": "not checked",
      "evidence": "I did not have a legacy entry available to verify its migration behavior."
    },
    {
      "claim": "Compiler metadata recognition follows the described rules across languages and phrasings, including omitted instructions, enemy targets, and allies referenced only for positioning.",
      "verdict": "not checked",
      "evidence": "I checked one fixture-backed English battle flow; I did not verify the compiler’s broader tagging rules."
    },
    {
      "claim": "The page remains free of runtime errors.",
      "verdict": "broken",
      "evidence": "Opening Past Orders produced a React console warning: “Each child in a list should have a unique key prop,” with TacticsField named in the component trace."
    }
  ],
  "bugs": [
    {
      "title": "General and stance filters show an order outside the selected unit filter",
      "steps": "Open Past orders, select General, then select Offensive.",
      "expected": "No orders should appear because the General order is Defensive.",
      "actual": "The Spearmen offensive order appeared while General and Offensive were both marked pressed."
    },
    {
      "title": "Past Orders renders list children without unique React keys",
      "steps": "Open the Tactics panel’s Past orders menu.",
      "expected": "The menu renders without a React missing-key warning.",
      "actual": "The browser console reports that a child in a list rendered by TacticsField has no unique key."
    }
  ],
  "verdict": "request changes"
}
