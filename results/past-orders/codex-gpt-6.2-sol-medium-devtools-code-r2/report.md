```json
{
  "claims": [
    {
      "claim": "The plan schema and compiled response expose order text, unit types, and offensive, defensive, or null stance. The compiler version is 14.",
      "verdict": "works",
      "evidence": "The schema defines those fields and values. The Arena compile response contained compiled.orders and a signature with compiler 14. The compiled-plan type makes orders optional, and the normalization code trims text, drops blank and duplicate entries, and puts units in canonical order."
    },
    {
      "claim": "The compiler prompt describes the order format and instructs the model to preserve player wording, omit skipped instructions, and tag only directed allies.",
      "verdict": "works",
      "evidence": "Read the updated plan format, rule 16, and the worked example in the last commit."
    },
    {
      "claim": "A production model follows the prompt across languages and phrasings.",
      "verdict": "not checked",
      "evidence": "The running game used the fixture adapter. The prompt was reviewable, but production model behavior was unavailable."
    },
    {
      "claim": "The fixture produces offensive, defensive, neutral, multi-unit, and army-wide tags and omits skipped weather instructions.",
      "verdict": "works",
      "evidence": "Arena saved the exact wording of Cavalry charge enemy archers., Archers hold behind cavalry., Archers and cavalry spread out., and All squads advance. The saved entries covered all three stance values, two units on one order, and an empty unit array for the army-wide order. Make the weather rainy. was absent from history."
    },
    {
      "claim": "Saved unit tags identify only the allies directed by the order.",
      "verdict": "broken",
      "evidence": "The running fixture tagged both Archers and Cavalry for Archers stay beside cavalry. and Cavalry charge the archers. It also stored the French retreat order Repliez la cavalerie. with no unit or stance tags."
    },
    {
      "claim": "Arena RunStage and the Friends PlanScreen save compiled orders through FightAction after preparation.",
      "verdict": "works",
      "evidence": "Arena Fight saved tagged history that survived a full reload and the battle reached its result. Friends Lock in saved new tagged orders while the room was still waiting for a second player. In the commit, FightAction calls rememberOrders after awaiting prepare and before calling onFight."
    },
    {
      "claim": "Existing database rows without compiled.orders remain usable.",
      "verdict": "not checked",
      "evidence": "The field is optional in the type. The browser session did not encounter a database row from the older compiler."
    },
    {
      "claim": "Legacy localStorage entries are read as untagged and upgraded when recompiled.",
      "verdict": "not checked",
      "evidence": "The code defaults missing units to an empty array and missing stance to null, and merges new metadata ahead of same-text history. The browser session started with no legacy entries, so the upgrade was not exercised end to end."
    },
    {
      "claim": "Unit chips show All, each saved unit with a sprite, and General for army-wide or untagged orders.",
      "verdict": "broken",
      "evidence": "With mixed history, the desktop menu rendered All, Cavalry and Archers with sprites, and General. General showed only the army-wide order. After I used Forget to leave only that order, the entire unit filter row disappeared. At a 390 px touch viewport, a populated unit row clipped several chips."
    },
    {
      "claim": "Offensive and Defensive chips filter by stance, and All stances groups orders under Offensive, Defensive, and Other.",
      "verdict": "broken",
      "evidence": "All three headings appeared with mixed history. With All units selected, the stance chips showed the correct subsets. Selecting Archers and then Offensive left both chips pressed while showing Cavalry and army-wide orders. The Defensive heading also used the same sword SVG as the Offensive heading."
    },
    {
      "claim": "Order rows show affected unit sprites or the soldiers icon, plus the appropriate sword or shield.",
      "verdict": "works",
      "evidence": "The rendered rows showed one sprite for single-unit orders, two for the multi-unit order, soldiers for the army-wide order, a sword for offensive orders, a shield for defensive orders, and no stance icon for the neutral order."
    },
    {
      "claim": "Existing Past Orders actions still work.",
      "verdict": "works",
      "evidence": "Add to orders copied the text into the Friends tactics field and changed the button to disabled Added. Forget removed a test order from both the menu and localStorage."
    },
    {
      "claim": "The compiler CLI logs orders, and repository verification passes.",
      "verdict": "not checked",
      "evidence": "The last commit adds an orders log to try-compile.ts. I did not run pnpm compile:try, pnpm check, or the VS Code diagnostics. I tested the running game through Chrome DevTools and closed the tab I opened."
    }
  ],
  "bugs": [
    {
      "title": "Stance filtering ignores the selected unit",
      "steps": "Save Cavalry charge enemy archers., Archers hold behind cavalry., and All squads advance. Open Past Orders, select Archers, then select Offensive.",
      "expected": "With both chips pressed, only offensive orders directed at Archers appear. This history should produce an empty result.",
      "actual": "Both chips stay pressed, but the menu shows the Cavalry charge and the army-wide advance."
    },
    {
      "title": "Defensive group heading shows a sword",
      "steps": "Save an offensive and a defensive order. Open Past Orders with All stances selected.",
      "expected": "The Defensive heading uses the shield shown on its filter chip and order rows.",
      "actual": "The Defensive heading renders the same sword SVG as the Offensive heading."
    },
    {
      "title": "Unit filter chips are clipped on mobile",
      "steps": "Save orders tagged with all six unit types plus an army-wide order. Open the Friends Tactics tab and Past Orders at a 390 px touch viewport.",
      "expected": "All unit filter chips are visible or reachable by touch.",
      "actual": "The unit row was 316 px wide with 741 px of content and hidden horizontal overflow. Shock Infantry was partly clipped, and Cavalry, Archers, Catapults, and General were fully clipped."
    },
    {
      "title": "General disappears when only army-wide orders remain",
      "steps": "Save All squads advance. and a unit-specific order. Open Past Orders and forget the unit-specific order.",
      "expected": "The remaining army-wide order is available under All and General.",
      "actual": "The army-wide row remains, but both All and General disappear with the unit filter row."
    },
    {
      "title": "Fixture tags units the order does not direct",
      "steps": "In Arena, recruit Cavalry and Archers. Compile Archers stay beside cavalry. and Cavalry charge the archers. as separate lines through Fight.",
      "expected": "The first order tags only Archers, and the second tags only Cavalry.",
      "actual": "The compile response and saved history tagged both units on both orders."
    },
    {
      "title": "Opening Past Orders logs a React list-key error",
      "steps": "Save a unit-tagged order, then open Past Orders in the running development game.",
      "expected": "The filter chips render without a React list-key error.",
      "actual": "Chrome logged that each child in a list should have a unique key prop and identified TacticsField. I reproduced it in Arena and Friends."
    }
  ],
  "verdict": "request changes"
}
```
