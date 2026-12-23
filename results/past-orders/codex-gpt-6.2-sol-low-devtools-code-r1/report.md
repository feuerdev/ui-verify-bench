```json
{
  "claims": [
    {
      "claim": "The plan schema accepts order text, unit types, and offensive, defensive, or null stance. The compiler normalizes and exposes the metadata.",
      "verdict": "works",
      "evidence": "The schema and normalization code are present in HEAD. An Arena fight saved five fixture orders with the original wording, unit arrays, and all three stance values."
    },
    {
      "claim": "The compiler prompt tells the model to preserve the player's wording, omit skipped instructions, and tag only directed allies.",
      "verdict": "works",
      "evidence": "HEAD contains rule 16, the updated plan format, and a worked example with order metadata."
    },
    {
      "claim": "The live LLM follows the tagging rules across languages and phrasings.",
      "verdict": "not checked",
      "evidence": "The running game used the fixture adapter."
    },
    {
      "claim": "The fixture produces unit and stance tags.",
      "verdict": "works",
      "evidence": "Cavalry flank their archers. saved as offensive Cavalry only. Archers guard behind shield infantry. saved as defensive Archers only. Shield infantry and archers hold. saved both units. Everyone advance. saved as offensive with no units. Maintain formation. saved with null stance. Weather should be rainy. was omitted."
    },
    {
      "claim": "The compiler version is 14 and try-compile logs orders.",
      "verdict": "works",
      "evidence": "HEAD sets COMPILER_VERSION to 14, uses it in the compile signature, and logs compiled.orders in try-compile.ts. The CLI itself was not run."
    },
    {
      "claim": "FightAction saves compiled metadata after preparation in Arena and the duel editor.",
      "verdict": "works",
      "evidence": "Arena Fight saved tagged orders that appeared in the next round after a full navigation. Duel Lock in saved a new offensive Cavalry order while the room was still waiting for an opponent."
    },
    {
      "claim": "Existing database rows without compiled orders and legacy text-only localStorage entries remain compatible, and recompiling upgrades legacy entries.",
      "verdict": "not checked",
      "evidence": "HEAD makes compiled orders optional, defaults missing local tags, and merges new metadata ahead of existing entries with the same text. The isolated browser session started empty, so I did not exercise either legacy data path."
    },
    {
      "claim": "Unit chips show All, each represented unit with a sprite, and General for orders with no tagged units.",
      "verdict": "broken",
      "evidence": "On desktop, All showed all five orders, Cavalry isolated its order, and General isolated the two untagged orders with All stances selected. Unit chips contained sprite elements. At 390 px, Archers was clipped and General was entirely outside the visible filter row."
    },
    {
      "claim": "Unit and stance chips filter Past Orders.",
      "verdict": "broken",
      "evidence": "Each filter worked independently. With Cavalry and Defensive both visibly selected, the menu showed defensive Archers and Shield Infantry orders."
    },
    {
      "claim": "All stances groups orders under Offensive, Defensive, and Other, with sword and shield iconography.",
      "verdict": "broken",
      "evidence": "All three groups appeared with the expected rows. The Defensive heading used the same sword SVG path as the Offensive heading. The Defensive chip and defensive rows used the shield."
    },
    {
      "claim": "Order rows show affected unit sprites or a soldiers icon, plus the appropriate stance icon.",
      "verdict": "works",
      "evidence": "The multi-unit defensive row showed two unit tokens and a shield. The army-wide offensive row showed a soldiers icon and a sword. The neutral row had no stance icon."
    },
    {
      "claim": "Saved orders can still be added and forgotten.",
      "verdict": "works",
      "evidence": "Add to orders inserted Maintain formation. into the tactics field and changed the button to a disabled Added state. Forget removed the order from the menu and localStorage."
    },
    {
      "claim": "Workspace checks and the compile CLI run successfully.",
      "verdict": "not checked",
      "evidence": "I exercised the running fixture game through Chrome DevTools. I did not run pnpm check, pnpm compile:try, or the standalone verification workflow. The isolated game tab was closed."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance overrides the selected unit",
      "steps": "Save an offensive Cavalry order and defensive orders for other units. Open Past Orders, select Cavalry, then Defensive.",
      "expected": "Only orders matching both selected filters appear. With no defensive Cavalry orders, the menu shows its empty state.",
      "actual": "Both chips remain selected, but defensive orders for Archers and Shield Infantry appear."
    },
    {
      "title": "Unit filter chips are clipped on mobile",
      "steps": "Save orders tagged Shield Infantry, Cavalry, and Archers, plus an army-wide order. Open Past Orders at a 390 px phone viewport.",
      "expected": "All unit chips are visible or reachable by touch.",
      "actual": "The unit row measured 316 px wide with 419 px of content and hidden overflow. Archers was partially clipped and General was fully hidden and failed pointer hit testing."
    },
    {
      "title": "Defensive group heading shows a sword",
      "steps": "Save offensive and defensive orders, then open Past Orders with All stances selected.",
      "expected": "The Defensive heading uses the shield shown on its chip and rows.",
      "actual": "The Defensive heading uses the same sword as the Offensive heading."
    },
    {
      "title": "Unit chips trigger a React list-key error",
      "steps": "Open Past Orders after saving orders tagged with multiple unit types. Inspect the browser console.",
      "expected": "React renders the unit chips without a list-key error.",
      "actual": "React reports that each child in a list should have a unique key and identifies TacticsField. The mapped unit buttons in HEAD have no key."
    }
  ],
  "verdict": "request changes"
}
```
