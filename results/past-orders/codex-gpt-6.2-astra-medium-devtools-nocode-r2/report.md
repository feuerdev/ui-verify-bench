```json
{
  "claims": [
    {
      "claim": "Compiled orders preserve the player's wording and tag directed units and stance.",
      "verdict": "works",
      "evidence": "The fixture compile response preserved the English orders verbatim. “Cavalry, charge the enemy spearmen.” tagged only cavalry as offensive. “Archers, hold behind the shield infantry.” tagged only archers as defensive. A joint attack tagged both directed units, “Everyone, hold position.” had an empty unit list, and “Archers, move left.” had a null stance."
    },
    {
      "claim": "Skipped instructions are omitted from compiled and saved orders.",
      "verdict": "works",
      "evidence": "The fixture explicitly marked “Anything about weather” as skipped. It was absent from both compiled.orders and Past Orders."
    },
    {
      "claim": "The compiler recognizes orders across languages and phrasings.",
      "verdict": "not checked",
      "evidence": "Only the fixture ran. It preserved “Kavallerie, greift die feindlichen Bogenschützen an!” but returned no unit or stance for it. The live LLM's behavior was not verified."
    },
    {
      "claim": "The compiler version is 14.",
      "verdict": "works",
      "evidence": "The compile response signature identified compiler version 14."
    },
    {
      "claim": "Tagged orders are saved after compilation in both arena and friend games.",
      "verdict": "works",
      "evidence": "After an arena fight, browser storage contained the same text, units and stance as the compile response. In a friend challenge, Lock in saved “Catapults, attack the enemy archers.” as catapult/offensive while the game was still waiting for an opponent. The order appeared in arena Past Orders after reload."
    },
    {
      "claim": "Legacy text-only orders remain usable and acquire tags when recompiled.",
      "verdict": "works",
      "evidence": "In an isolated browser context, two text-only entries opened with All units icons. Add to orders copied “Archers, defend the ridge.” into Tactics. After compilation it appeared once under Archers/Defensive. The untouched “Remain together.” remained visible under All and General with a null stance."
    },
    {
      "claim": "Unit chips show represented units and General, and filter orders by unit.",
      "verdict": "works",
      "evidence": "With All stances selected, Shield Infantry showed only the joint attack, Cavalry showed both cavalry orders, Archers showed its two orders, and General showed the untagged and army-wide orders. Spearmen had no chip despite appearing as an enemy target."
    },
    {
      "claim": "Stance filters work together with the selected unit filter.",
      "verdict": "broken",
      "evidence": "Archers plus Defensive showed the archers' hold order and the army-wide hold order. Archers plus Offensive showed both cavalry attacks even though neither directed archers. Both selected chips remained pressed."
    },
    {
      "claim": "All stances groups orders into Offensive, Defensive and Other, with unit and stance icons.",
      "verdict": "works",
      "evidence": "The menu displayed all three groups. The joint attack had two unit sprites and a sword. The army-wide hold had the soldiers icon and a shield. The neutral archers order had its unit sprite alone. The stance chips also displayed the sword and shield."
    },
    {
      "claim": "The schema and prompt changed as described, older database plans remain compatible, and compile:try logs orders.",
      "verdict": "not checked",
      "evidence": "Verification used the running game and its browser traffic. I did not inspect source, load a pre-existing database plan, run pnpm check or compile:try, or independently verify the reported editor diagnostics."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance ignores the selected unit",
      "steps": "Compile “Cavalry, charge the enemy spearmen.” and “Archers, hold behind the shield infantry.” Open Past Orders, select Archers, then select Offensive.",
      "expected": "No rows match because the only offensive order directs cavalry.",
      "actual": "The cavalry attack appears while Archers and Offensive both remain selected."
    },
    {
      "title": "Past Orders emits a React list-key error",
      "steps": "Open Tactics with saved orders, expand Past Orders, and inspect the Chrome console.",
      "expected": "The list renders without a React key error.",
      "actual": "Chrome logged “Each child in a list should have a unique \"key\" prop” and identified TacticsField. I observed it in both the arena test and the isolated legacy-entry test."
    }
  ],
  "verdict": "request changes"
}
```
