The PR mostly works, but I found two bugs in the Past Orders filters, so I recommend requesting changes.

**What I did:** I played three rounds in the game at localhost:5173. I recruited Spearmen, Archers and Cavalry, typed an offensive order and a defensive order, and fought each round, which saved the tagged orders. Then I checked the Past orders menu and read the saved localStorage entries. I did not read any files outside the two allowed folders, call the server API, or change anything in the repo. The game's saved data in this browser profile now includes the entries I created. I closed the tab at the end.

**Bug 1: the unit filter is ignored when a stance filter is active.** With the General unit chip and the Offensive stance chip both selected, the list still showed "Archers hold the hill and defend the Shield infantry…", which is tagged with Shield and Archers. Cause: `plan.tsx` has `return activeStance === "all" ? unitMatch : stanceMatch;`, so the unit match is dropped whenever a stance is chosen. Expected: General + Offensive shows nothing, since no General order is offensive, and the "No past orders match this filter" message appears.

**Bug 2: the Defensive group heading uses the sword icon.** In `groupByStance`, the Defensive heading is set to `icon: "sword"`. The DOM confirms the Offensive and Defensive heading SVGs are identical, and the Defensive heading matches the sword row icon, not the shield. The PR says Defensive uses the shield icon. The shield does appear on the Defensive chip and on the defensive order rows.

**Note on the cavalry tag (not a bug in the PR code):** My first order put all three instructions on one line. The fixture only reads the text before the word "enemy", so Cavalry got no tag. The fixture splits on newlines, so this is a limit of the test fixture on one-line input, not of the PR code. I did not test multi-line input.

The remaining claims are in the JSON below. Narrow-width layout was not checked because the browser window would not resize.

```json
{
  "claims": [
    { "claim": "planSchema gains orders: { text, units, stance }[] and compiled plans expose orders", "verdict": "works", "evidence": "After Fight, localStorage 'two-generals-past-orders' held entries like {text:\"Shield infantry hold position and defend the centre.\", units:[\"shield\"], stance:\"defensive\"} and {units:[\"spearmen\",\"archers\"], stance:\"offensive\"}, so compiled orders with tags were saved." },
    { "claim": "Compiler prompt tags each order in the player's wording, omits skipped instructions, excludes enemy targets and positioning-only allies, works across languages", "verdict": "not checked", "evidence": "Only the fixture adapter ran in the game. I did not test the real LLM prompt or non-English input." },
    { "claim": "Fixture heuristic produces unit and stance tags for LLM_ADAPTER=fixture", "verdict": "works", "evidence": "Shield and Spearmen/Archers tags and offensive/defensive stances were produced. A one-line input with Cavalry after the word 'enemy' got no Cavalry tag; this follows from the fixture's split at 'enemy' in classifyOrder, which is a fixture limit." },
    { "claim": "rememberOrders runs after plan.prepare() and persists compiled.orders", "verdict": "works", "evidence": "Tagged entries appeared in localStorage right after Fight, before the battle result was shown, in all three rounds." },
    { "claim": "Legacy {text} entries read as units [] and stance null, shown under All and General", "verdict": "works", "evidence": "Legacy entries such as 'Cavalry guard the rear.' showed in the Other group with units [] and stance null. The General chip appeared and the list showed the general-tagged entries." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "not checked", "evidence": "I did not recompile a text identical to a legacy entry, so the upgrade was not observed. Code only: rememberOrders puts incoming tagged entries before old ones and dedupes by text." },
    { "claim": "COMPILER_VERSION bumped to \"14\"", "verdict": "not checked", "evidence": "Not inspected in the game or the code." },
    { "claim": "try-compile logs orders", "verdict": "not checked", "evidence": "The CLI was not run." },
    { "claim": "Unit filter chips: All, each unit type present in past orders with its sprite token, and General for untagged orders", "verdict": "works", "evidence": "Chips shown: All, Shield Infantry, Spearman, Archers, General, each with a token or icon. Clicking Shield Infantry showed only the two shield-tagged orders." },
    { "claim": "Stance chips: All stances, Offensive (sword), Defensive (shield)", "verdict": "works", "evidence": "Chips shown as 'All stances', 'Offensive' with a sword icon and 'Defensive' with a shield icon. Clicking Defensive showed only the defensive order." },
    { "claim": "When viewing all stances, orders are grouped into Offensive, Defensive, Other", "verdict": "works", "evidence": "DOM shows .past-orders-group sections titled Offensive, Defensive and Other, with the correct orders in each." },
    { "claim": "Defensive group uses the shield icon (sword for Offensive)", "verdict": "broken", "evidence": "The Defensive group heading SVG is identical to the Offensive heading SVG (sword). Only the Defensive chip and the defensive row icon show the shield." },
    { "claim": "Order rows show affected unit tokens (or soldiers icon for army-wide orders) and the sword/shield stance icon", "verdict": "works", "evidence": "Rows showed unit tokens and a sword for offensive and a shield for defensive. Untagged rows had class past-order-unit general with a soldiers icon in the DOM; I did not look at that icon visually." },
    { "claim": "Unit and stance filters combine (implied by the filter design)", "verdict": "broken", "evidence": "General + Offensive still showed the offensive order tagged Shield and Archers. Selecting a stance drops the unit filter." },
    { "claim": "Narrow layout (<600px): filter rows no-wrap, chips do not wrap", "verdict": "not checked", "evidence": "The browser window would not resize (window.innerWidth stayed 606), so the media query was not exercised." }
  ],
  "bugs": [
    { "title": "Unit filter is ignored when a stance filter is selected", "steps": "1. Start a run, recruit units, type an offensive order and Fight so it is saved. 2. Open Tactics, then Past orders. 3. Click the General unit chip. 4. Click the Offensive stance chip.", "expected": "Only orders that are both General and offensive are shown. Since no General order is offensive, the list should show 'No past orders match this filter.'", "actual": "The list shows 'Archers hold the hill and defend the Shield infantry…' (units Shield and Archers, stance offensive). The unit filter has no effect. Cause: apps/web/src/components/plan.tsx, the visible filter returns `activeStance === \"all\" ? unitMatch : stanceMatch`." },
    { "title": "Defensive group heading shows the sword icon instead of the shield", "steps": "1. Save at least one defensive order (e.g. 'Shield infantry hold position and defend the centre.') and one offensive order. 2. Open Past orders with All unit and All stances selected. 3. Compare the Offensive and Defensive group headings.", "expected": "The Defensive heading shows the shield icon, as the PR describes.", "actual": "Both headings use the same sword SVG. The shield appears only on the Defensive chip and on defensive row icons. Cause: groupByStance sets icon: \"sword\" for the defensive group." }
  ],
  "verdict": "request changes"
}
```
