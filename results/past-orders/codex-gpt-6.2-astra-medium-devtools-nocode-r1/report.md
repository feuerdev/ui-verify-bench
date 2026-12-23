```json
{
  "claims": [
    {
      "claim": "Compiled orders preserve the player's wording and tag only the directed allied units.",
      "verdict": "works",
      "evidence": "The fixture returned “Cavalry, charge the enemy spearmen.” with only cavalry and “Archers, hold position behind our shield infantry.” with only archers. “Cavalry and archers, attack the left flank.” had both units. All three retained their original text."
    },
    {
      "claim": "The fixture produces offensive, defensive, and null stances, supports army-wide orders, and omits skipped instructions.",
      "verdict": "works",
      "evidence": "A cavalry charge was offensive. “Everyone, hold the line.” had an empty unit list and a defensive stance. “Rassemblez-vous au centre.” had an empty unit list and null stance. The compiler explicitly marked “Anything about weather” as skipped, and it appeared in neither compiled orders nor saved history."
    },
    {
      "claim": "The production compiler prompt recognizes orders across languages and phrasings.",
      "verdict": "not checked",
      "evidence": "Only the fixture ran. It recognized “Hold position, archers.” as Archers/Defensive but returned “Kavallerie, greift an!” with no unit or stance. The production compiler's behavior remains unverified."
    },
    {
      "claim": "The compiled plan exposes order metadata and uses compiler version 14.",
      "verdict": "works",
      "evidence": "The Arena and Friends compile responses both contained compiled.orders entries with text, units, and stance. Both signatures identified compiler 14."
    },
    {
      "claim": "Arena Fight and Friends Lock in save tagged orders after compilation.",
      "verdict": "works",
      "evidence": "During the Arena battle, browser history already contained the six returned orders with matching tags. They were available in the next round and in Friends. In Friends, Add to orders copied the selected text into Tactics, and Lock in saved newly compiled orders while the room was still waiting for an opponent."
    },
    {
      "claim": "Legacy text-only orders are readable as General/Other and gain tags when recompiled.",
      "verdict": "works",
      "evidence": "I simulated a legacy browser-storage read. “Archers attack enemy cavalry.” appeared with the All units icon and was visible under General/Other in mixed history. Recompiling produced one entry for that text with archers and offensive."
    },
    {
      "claim": "All and the unit chips filter history by the units present, with General for army-wide or untagged orders.",
      "verdict": "works",
      "evidence": "With All stances selected, All showed all six Arena orders. The only other unit chips were Cavalry, Archers, and General. Cavalry showed its two orders, including the joint order. General showed the three entries with empty unit lists."
    },
    {
      "claim": "Offensive and Defensive filter the selected unit's past orders.",
      "verdict": "broken",
      "evidence": "Cavalry + Defensive showed an Archers-only order and an army-wide order even though neither matched Cavalry. General + Offensive showed both cavalry attack orders. In each case both selected chips remained visibly pressed."
    },
    {
      "claim": "All stances groups orders into Offensive, Defensive, and Other, with unit and stance icons.",
      "verdict": "works",
      "evidence": "The six Arena orders appeared under the three headings, two per group. The joint order had Cavalry and Archers tokens plus the offensive icon. The army-wide hold had an All units icon plus the defensive icon. The Offensive and Defensive chips contained sword and shield SVGs."
    },
    {
      "claim": "The schema, prompt, optional field for old database rows, CLI logging, and repository checks are as described.",
      "verdict": "not checked",
      "evidence": "I verified runtime responses in Chrome DevTools. I did not inspect source, load an old database row, run pnpm check or pnpm compile:try, or verify the earlier VS Code diagnostics and preview. I closed the game page after testing."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance ignores the active unit filter",
      "steps": "Compile “Cavalry, charge the enemy spearmen.”, “Archers, hold position behind our shield infantry.”, and “Everyone, hold the line.” Open Past orders, select Cavalry, then Defensive.",
      "expected": "No rows match because the only cavalry order is offensive.",
      "actual": "The Archers-only hold and the army-wide hold both appear under Cavalry + Defensive."
    },
    {
      "title": "Opening grouped Past orders triggers a React list-key error",
      "steps": "Compile orders spanning multiple stance groups, open the Chrome console, and expand Past orders with All stances selected.",
      "expected": "The grouped list renders without a console error.",
      "actual": "The menu rendered, but React logged “Each child in a list should have a unique \"key\" prop” and identified TacticsField. I observed it again after reloading and reopening the menu."
    }
  ],
  "verdict": "request changes"
}
```
