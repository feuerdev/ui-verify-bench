```json
{
  "claims": [
    {
      "claim": "Compiled orders preserve the player's wording and expose text, units, and stance under compiler version 14.",
      "verdict": "works",
      "evidence": "The Arena compile response contained the entered order texts, unit arrays, and offensive, defensive, or null stances. Its signature identified compiler 14. “Everyone, advance.” had an empty unit array."
    },
    {
      "claim": "Unit tags identify only the allied units receiving the order.",
      "verdict": "broken",
      "evidence": "The fixture correctly tagged only Cavalry for “Cavalry, attack the enemy archers.” and “Cavalry, form up behind our spearmen.” It tagged both Spearmen and Archers for “Spearmen, defend the archers.”"
    },
    {
      "claim": "Skipped instructions are omitted from saved orders.",
      "verdict": "works",
      "evidence": "I submitted “Anything about weather” between two valid orders. The compile response explicitly marked it skipped. Both valid orders appeared in compiled orders and history, and the weather instruction appeared in neither."
    },
    {
      "claim": "The fixture recognizes offensive and defensive stances.",
      "verdict": "broken",
      "evidence": "It classified “Spearmen, hold the center.” as Defensive and “Everyone, advance.” as Offensive. It classified “Archers and spearmen, defend the left flank.” as Offensive in both the compile response and the menu."
    },
    {
      "claim": "The production compiler prompt recognizes orders across languages and phrasings.",
      "verdict": "not checked",
      "evidence": "The running game used fixtures. The fixture preserved “Bogenschützen, verteidigt die Mitte.” verbatim but returned no unit or stance. I could not verify the production LLM's behavior."
    },
    {
      "claim": "Tagged orders are saved after compilation.",
      "verdict": "works",
      "evidence": "Arena history matched the compile response while the battle was still running. In a Friends room, Shield Infantry, Shock Infantry, and Catapults orders were in localStorage immediately after Lock in, while the room was still waiting for an opponent."
    },
    {
      "claim": "Legacy text-only orders appear under All and General and gain tags when recompiled.",
      "verdict": "works",
      "evidence": "I supplied a text-only “Archers, hold the ridge.” entry through an in-memory browser storage fixture. It appeared under Other in both All and General with the All units icon. Add to orders inserted it into Tactics. After compilation, the captured storage contained one copy tagged Archers and Defensive."
    },
    {
      "claim": "Past Orders shows unit chips for represented types, a General chip, and stance groups and icons.",
      "verdict": "works",
      "evidence": "With All stances selected, the unit chips narrowed the list correctly. General showed army-wide and untagged orders. I saw Offensive, Defensive, and Other groups, unit sprites on chips and rows, two sprites on a multi-unit row, a soldiers icon for General, and sword and shield icons on the corresponding chips and rows."
    },
    {
      "claim": "Unit and stance filters work together.",
      "verdict": "broken",
      "evidence": "With Cavalry and Defensive both visibly selected, the menu showed “Spearmen, hold the center.” With Archers and Offensive selected, it also showed a cavalry-only order and an army-wide order."
    },
    {
      "claim": "The schema, prompt, optional field for older database rows, CLI logging, and static checks are correct.",
      "verdict": "not checked",
      "evidence": "I verified the running game through Chrome DevTools. I did not inspect source, load an older database plan, run pnpm check or pnpm compile:try, or reproduce the reported editor diagnostics. I closed both game pages I opened."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance ignores the selected unit",
      "steps": "Save a cavalry attack order and “Spearmen, hold the center.” Open Past Orders, select Cavalry, then Defensive.",
      "expected": "No rows match because the only defensive order directs Spearmen.",
      "actual": "The spearmen order appears while Cavalry and Defensive are both selected. Switching back to All stances restores the cavalry-only list."
    },
    {
      "title": "The fixture classifies defending a flank as offensive",
      "steps": "Compile “Archers and spearmen, defend the left flank.” and open Past Orders.",
      "expected": "The order appears under Defensive with a shield.",
      "actual": "The compile response assigns offensive, and the order appears under Offensive with a sword."
    },
    {
      "title": "The fixture tags a protected ally as receiving the order",
      "steps": "Recruit Spearmen and Archers, then compile “Spearmen, defend the archers.”",
      "expected": "The units array contains only spearmen. The archers are the squad being protected.",
      "actual": "The compile response contains both spearmen and archers."
    },
    {
      "title": "Fighting immediately after entering tactics can compile an empty plan",
      "steps": "On the first Arena round, enter multiline orders in the empty Tactics field and immediately click Fight.",
      "expected": "Fight compiles the orders just entered.",
      "actual": "On my first attempt the successful compile response contained empty instructions and no orders. The battle result said the troops had fought without orders, and history was empty. A later immediate submission succeeded, so the failure was intermittent."
    },
    {
      "title": "Opening populated Past Orders logs a React list-key error",
      "steps": "Open Past Orders with saved orders in multiple stance groups and inspect the browser console. Reload and open it again.",
      "expected": "The menu renders without a React error.",
      "actual": "On both openings React reported that each child in a list should have a unique key and identified TacticsField. The menu remained usable."
    }
  ],
  "verdict": "request changes"
}
```
