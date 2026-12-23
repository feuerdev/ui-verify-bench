```json
{
  "claims": [
    {
      "claim": "Compiled plans expose normalized order metadata and use compiler version 14",
      "verdict": "works",
      "evidence": "The schema defines text, allied unit types, and an offensive, defensive, or null stance. The Arena compile response contained all three fields and a version 14 signature. A repeated order with surrounding whitespace appeared once with trimmed text."
    },
    {
      "claim": "The LLM prompt includes order tagging instructions and an example",
      "verdict": "works",
      "evidence": "The diff adds orders to the output format and worked example. Rule 16 instructs the model to preserve the player's wording, split distinct orders, omit skipped instructions, and exclude enemy targets and allies referenced only for positioning."
    },
    {
      "claim": "The real LLM follows the tagging instructions across languages and phrasings",
      "verdict": "not checked",
      "evidence": "The running game used the fixture compiler."
    },
    {
      "claim": "The fixture compiler produces unit and stance tags, supports army-wide and neutral orders, and skips weather instructions",
      "verdict": "works",
      "evidence": "Arena tagged a cavalry charge as offensive, archer kiting as defensive, Everyone wait as army-wide and defensive, and Spearmen form a line with a null stance. The weather instruction appeared in the skipped notes and was absent from Past Orders."
    },
    {
      "claim": "Unit tags identify only the allied units directed by an order",
      "verdict": "broken",
      "evidence": "The fixture handled enemy archers and behind the spearmen correctly in the Arena examples. In Friends, it also tagged the opposing archers in a cavalry charge and the spearmen used as a positioning reference in an archer order."
    },
    {
      "claim": "Saved orders preserve the player's wording for reuse",
      "verdict": "broken",
      "evidence": "Friends accepted and retained a 333-character tactics entry, but Past Orders stored 300 characters. Add to orders restored the truncated text, ending mid-word."
    },
    {
      "claim": "FightAction saves compiled orders after preparation in Arena and Friends",
      "verdict": "works",
      "evidence": "Arena Fight saved the compiled tags and opened a playable battle. An unchanged round restored a forgotten tagged order using the existing compile result. Friends Lock in updated localStorage after preparation and before the lock request, as observed with browser logpoints."
    },
    {
      "claim": "Legacy localStorage entries remain usable and upgrade on recompilation",
      "verdict": "works",
      "evidence": "A text-only entry seeded in an isolated browser context opened with the All units icon and no stance. Once tagged orders existed, it appeared under All and General. Add to orders inserted it, and Friends Lock in upgraded the same entry to Shield Infantry and Defensive without duplicating it. The tags survived reload."
    },
    {
      "claim": "Existing database rows without compiled order metadata remain compatible",
      "verdict": "not checked",
      "evidence": "The diff makes CompiledPlan.orders optional. I did not exercise a pre-existing database row without the field."
    },
    {
      "claim": "The unit chips show the units present in history, with sprites and a General filter",
      "verdict": "works",
      "evidence": "On desktop, the menu showed All, the saved unit types with their sprites, and General. With All stances selected, Archers showed archer orders and General showed the army-wide and legacy entries."
    },
    {
      "claim": "Unit filter chips are usable on narrow screens",
      "verdict": "broken",
      "evidence": "At a 375 px viewport with three tagged unit types and general orders, the General chip was entirely clipped and the row had no touch-scroll access to it."
    },
    {
      "claim": "Unit and stance filters work together",
      "verdict": "broken",
      "evidence": "Archers and Offensive both appeared selected while the Cavalry-only charge stayed visible. Cavalry and Defensive showed archer and army-wide orders even though no saved order matched both selections."
    },
    {
      "claim": "All stances groups orders under Offensive, Defensive, and Other with the corresponding stance icons",
      "verdict": "broken",
      "evidence": "The three groups contained the expected rows. The Defensive heading used the same sword SVG as Offensive, while the Defensive chip and defensive rows correctly used a shield."
    },
    {
      "claim": "Order rows show affected unit tokens or the soldiers icon, plus the stance icon where applicable",
      "verdict": "works",
      "evidence": "The joint advance showed Spearmen and Archers tokens plus a sword. The archer kite showed an Archers token plus a shield. Everyone wait showed soldiers plus a shield, and the neutral Spearmen order had no stance icon."
    },
    {
      "claim": "The compiler CLI prints orders and the project checks pass",
      "verdict": "not checked",
      "evidence": "The diff adds an orders log to try-compile.ts. I did not run pnpm compile:try or pnpm check, or reproduce the earlier VS Code diagnostics and preview."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance overrides the unit filter",
      "steps": "Save Cavalry charge enemy archers and Archers and Spearmen advance. Open Past Orders and select Archers, then Offensive.",
      "expected": "Only offensive orders that direct Archers are shown.",
      "actual": "The Cavalry-only charge remains visible while both chips show as selected."
    },
    {
      "title": "The Defensive group heading shows a sword",
      "steps": "Save an offensive order and a defensive order. Open Past Orders with All stances selected.",
      "expected": "The Offensive heading shows a sword and the Defensive heading shows a shield.",
      "actual": "Both headings show a sword."
    },
    {
      "title": "Mobile Past Orders clips the General filter",
      "steps": "Save orders tagged Spearmen, Cavalry, and Archers, plus an army-wide order. Open Past Orders at a 375 px viewport.",
      "expected": "All unit chips are visible or reachable by touch.",
      "actual": "The chip row does not wrap or allow touch scrolling. General is entirely clipped."
    },
    {
      "title": "Unit chips trigger a React missing-key error",
      "steps": "Open Past Orders with tagged unit orders and inspect the Chrome console.",
      "expected": "The chip list renders without React list-key errors.",
      "actual": "React reports that each child in a list should have a unique key and identifies TacticsField."
    },
    {
      "title": "The fixture tags enemy targets and positioning references as directed units",
      "steps": "In the fixture-backed game, compile Cavalry charge the opposing archers and Archers hold near the spearmen on separate lines.",
      "expected": "The first order is tagged Cavalry and the second Archers.",
      "actual": "The first is tagged Cavalry and Archers. The second is tagged Archers and Spearmen."
    },
    {
      "title": "Past Orders truncates tactics longer than 300 characters in the fixture game",
      "steps": "In Friends, enter a single 333-character tactics line and Lock in. Unlock, clear the editor, and add the saved order from Past Orders.",
      "expected": "The saved order restores the full text accepted by the tactics editor.",
      "actual": "The editor restores 300 characters and drops the final 33, cutting the word archers in half."
    }
  ],
  "verdict": "request changes"
}
```
