```json
{
  "claims": [
    {
      "claim": "Past Orders filters by unit and stance.",
      "verdict": "broken",
      "evidence": "Each filter worked on its own. With Cavalry and Defensive both visibly selected, the menu showed three defensive orders. None had a Cavalry tag."
    },
    {
      "claim": "Unit chips show All, each unit present with its sprite, and General for untagged orders.",
      "verdict": "broken",
      "evidence": "Mixed history showed All, Spearmen, Cavalry, Archers, and General. General correctly selected the army-wide and untagged rows. With only two legacy entries, both rows appeared as All units, but neither the All nor the General chip appeared."
    },
    {
      "claim": "Stance chips, grouping, and order-row icons identify the saved orders.",
      "verdict": "works",
      "evidence": "All stances grouped mixed history under Offensive, Defensive, and Other. Offensive alone returned the two offensive rows. The rendered rows had unit sprites, two sprites for a joint order, a soldiers icon for army-wide orders, and sword or shield SVGs for tagged stances. Neutral rows had no stance icon."
    },
    {
      "claim": "Arena Fight and Friends Lock in save compiled metadata after preparation.",
      "verdict": "works",
      "evidence": "Saving the Arena tactics draft left history unchanged. Fight started a battle and saved the tagged orders. Friends Lock in also saved compiled history before an opponent joined. The entries survived a reload. Add to orders appended a saved line, and Forget removed its history entry."
    },
    {
      "claim": "Legacy text-only orders remain usable and acquire tags when recompiled.",
      "verdict": "works",
      "evidence": "I seeded two text-only entries in an isolated browser context. Recompiling “Archers hold behind the spearmen.” upgraded its existing entry to archers/defensive without duplicating it. The untouched entry retained empty units and null stance and appeared under General in mixed history."
    },
    {
      "claim": "The fixture produces unit and stance tags, preserves wording, and omits skipped orders.",
      "verdict": "broken",
      "evidence": "The fixture correctly tagged “Cavalry charge the enemy archers.” as cavalry/offensive, saved “Everyone wait.” with empty units, and omitted “Change the weather.” It also tagged a positioning ally as directed, assigned an enemy's offensive action to allied archers, merged distinct orders on one line, and truncated an accepted 357-character entry."
    },
    {
      "claim": "The schema, compiler normalization, prompt, version, and CLI logging were updated.",
      "verdict": "works",
      "evidence": "In the last commit I found the orders schema with unit and nullable stance validation, optional CompiledPlan.orders, normalization of text and units, compiler version 14, and an orders log in try-compile.ts. Rule 16, the plan format, and the example include order metadata."
    },
    {
      "claim": "The production LLM recognizes directed allies, distinct orders, and stance across languages and phrasings.",
      "verdict": "not checked",
      "evidence": "The running game used fixtures. For “Les archers tiennent leur position.” the fixture preserved the French text and tagged archers with null stance. This run did not exercise the production LLM."
    },
    {
      "claim": "Existing database rows without compiled order metadata remain compatible.",
      "verdict": "not checked",
      "evidence": "The optional field and fallback are present in code. I tested legacy browser storage, but did not load a pre-existing database row without orders."
    },
    {
      "claim": "Repository checks and compile:try verification.",
      "verdict": "not checked",
      "evidence": "I did not run pnpm check or compile:try. The supplied checkout lacked its root TypeScript installation, and compile:try uses the external model adapter. I verified the live game through Chrome DevTools and closed the page I opened."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance ignores the selected unit",
      "steps": "Save “Cavalry charge the enemy archers.”, “Archers hold behind the spearmen.”, and “Everyone wait.” Open Past Orders, select Cavalry, then Defensive.",
      "expected": "No rows match because none of these defensive orders directs cavalry.",
      "actual": "Both chips stay selected, but the defensive archer and army-wide orders appear."
    },
    {
      "title": "A history containing only general orders hides the General chip",
      "steps": "Open Past Orders with only legacy text-only entries in browser storage.",
      "expected": "All and General are available for the untagged entries, as described in the PR.",
      "actual": "The rows display the All units icon, but the entire unit filter is absent."
    },
    {
      "title": "The fixture tags an ally mentioned only for position",
      "steps": "Compile “Spearmen hold beside the archers.” and open Past Orders.",
      "expected": "Only Spearmen is tagged.",
      "actual": "The row has both Spearmen and Archers tokens and appears in the Archers filter."
    },
    {
      "title": "An enemy action determines the allied order's stance in the fixture",
      "steps": "Compile “Archers hold while the enemy cavalry charge.”",
      "expected": "The archers' order to hold is defensive.",
      "actual": "The saved order is tagged archers/offensive."
    },
    {
      "title": "The fixture merges distinct orders on one line",
      "steps": "Enter “Archers hold. Cavalry charge.” on one line and lock in.",
      "expected": "Past Orders offers a defensive archer order and an offensive cavalry order that can be reused separately.",
      "actual": "It saves one offensive row with both unit tags and the full two-sentence text."
    },
    {
      "title": "Past Orders silently cuts off accepted tactics text",
      "steps": "Enter a 357-character line in Friends tactics, lock in, unlock, reload, and compare the tactics field with the saved row.",
      "expected": "The reusable orders preserve the accepted wording through the end of the line.",
      "actual": "The tactics field retained all 357 characters. History contained a single 300-character prefix ending mid-word at “When the cavalry r”."
    },
    {
      "title": "Rendering unit filter chips logs a React key error",
      "steps": "Open Past Orders with tagged units in history and inspect the browser console. Reload and reopen the menu.",
      "expected": "The unit chip list renders without a React key error.",
      "actual": "Chrome logged “Each child in a list should have a unique \"key\" prop” from TacticsField on both occasions. The mapped unit chip buttons have no key."
    }
  ],
  "verdict": "request changes"
}
```
