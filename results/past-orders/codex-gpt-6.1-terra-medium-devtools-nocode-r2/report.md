**Request changes.** The running game saved and displayed compiled orders, but the fixture produced misleading unit tags, and the unit and stance filters did not combine correctly.

The browser page I opened was closed. I did not read the game’s source or call its API directly.

```json
{
  "claims": [
    {
      "claim": "Compiled orders retain the player's wording and identify directed allied units and stance, excluding enemy targets and allies referenced only for positioning.",
      "verdict": "broken",
      "evidence": "The fixture saved 'Shield infantry defend the archers.' with units ['shield', 'archers'], although the instruction directs shield infantry and references archers as the unit to protect. It saved three separate sentences on one line as a single cavalry/offensive order, including instructions directed at shield infantry and archers."
    },
    {
      "claim": "The compiler prompt handles skipped instructions, languages and phrasings, and the schema, normalization and compiler version are updated.",
      "verdict": "not checked",
      "evidence": "The running game used fixtures. I did not inspect source code or test the LLM compiler, skipped instructions, other languages, schema compatibility or compiler version."
    },
    {
      "claim": "Fixture compilation produces unit and stance tags.",
      "verdict": "works",
      "evidence": "Browser storage contained cavalry/offensive, shield and archers/defensive, and empty-unit/defensive entries after compilation. Some unit tags were incorrect, as described in the bugs."
    },
    {
      "claim": "Compiled orders are saved immediately after preparation and persist for use in Past Orders.",
      "verdict": "works",
      "evidence": "After the first Fight, the compiled order appeared in localStorage while the battle was ongoing and appeared in Past Orders in the next round. I checked the run flow only."
    },
    {
      "claim": "Legacy text-only orders are read under All and General and upgraded when recompiled.",
      "verdict": "not checked",
      "evidence": "The isolated browser started without legacy orders, and I did not alter browser storage directly."
    },
    {
      "claim": "Past Orders provides unit and stance filters, with All, present unit types, General, All stances, Offensive and Defensive.",
      "verdict": "broken",
      "evidence": "The relevant chips appeared, and General alone showed the general order. With General and Offensive both selected, however, cavalry orders appeared; with Cavalry and Defensive selected, a general order appeared."
    },
    {
      "claim": "All stances groups orders into Offensive, Defensive and Other.",
      "verdict": "works",
      "evidence": "The menu grouped the available offensive and defensive entries under their respective headings. I did not produce an Other entry."
    },
    {
      "claim": "Unit tokens and sword/shield icons appear in chips and order rows, with a soldiers icon for army-wide orders.",
      "verdict": "not checked",
      "evidence": "The accessible menu exposed unit and stance labels, but I did not establish the appearance of every requested icon."
    },
    {
      "claim": "The CLI logs compiled orders, and existing database rows remain compatible.",
      "verdict": "not checked",
      "evidence": "I did not run the CLI or inspect existing database rows."
    }
  ],
  "bugs": [
    {
      "title": "Unit and stance filters do not combine",
      "steps": "Create a cavalry offensive order and a general defensive order. Open Past Orders, select General, then select Offensive. Also try Cavalry and Defensive.",
      "expected": "Only orders matching both selected filters appear, or an empty result if none match.",
      "actual": "General plus Offensive showed cavalry orders; Cavalry plus Defensive showed the general defensive order, despite both selected chips remaining pressed."
    },
    {
      "title": "Fixture tags referenced allies as directed units",
      "steps": "Compile 'Shield infantry defend the archers.' and inspect the saved order.",
      "expected": "The order is tagged for shield infantry, the directed unit.",
      "actual": "The saved units were ['shield', 'archers'], so the order is also classified as an archer order."
    },
    {
      "title": "Fixture combines separate sentences into one misleading order",
      "steps": "Compile 'Cavalry attack the enemy archers. Shield infantry defend our archers. Archers hold position.' as one line and open Past Orders.",
      "expected": "The separately directed instructions are available with their corresponding units and stances.",
      "actual": "The entire line was saved as one cavalry/offensive entry, leaving no shield infantry or archer filter for those instructions."
    }
  ],
  "verdict": "request changes"
}
```
