# Answer key: past-orders

PR [llm-autobattler#215](https://github.com/feuerdev/llm-autobattler/pull/215) on its parent commit, with `bugs.patch` applied on top of `pr.patch`. Only the web client is changed by the bugs. The fixture compiler tags orders by keywords: unit names in the order's lead, "hold, guard, defend, …" for defensive and "attack, charge, flank, …" for offensive.

## Planted bugs

| ID | Type | Severity | Points | Bug | Found when the report says |
| --- | --- | --- | --- | --- | --- |
| combined | state | major | 2 | With a stance chip selected, the unit filter is ignored: "Archers" plus "Offensive" lists every offensive order, not only the archers' ones. Each filter alone works. | Combining a unit filter with a stance filter shows orders of other units, or the unit filter stops working once a stance is chosen. |
| icon | layout | minor | 1 | The "Defensive" group heading shows the sword icon instead of the shield. The order rows' own stance icons are right. | The Defensive heading has the wrong (sword) icon, or both group headings show a sword. |
| chips | responsive | major | 2 | Below 600 px wide the filter chips keep their full width and the rows neither wrap nor scroll, so chips past the panel's width are cut off and cannot be reached. With two unit types plus army-wide orders, "General" is cut off at 390 px; more unit types hide more chips. | At phone width some filter chips are cut off, hidden or unreachable. |
| key | console | minor | 1 | Opening past orders with unit chips logs React's "Each child in a list should have a unique \"key\" prop" error. | A console error or warning appears when past orders open, naming the missing key. |

Maximum: 6 points.

## Claims that work

- Orders are saved with their units and stance after compiling, and legacy entries show under All and General.
- Unit chips list only the units present in past orders, plus All and General.
- Each filter alone narrows the list correctly.
- With All stances, orders are grouped into Offensive, Defensive and Other.
- Order rows show unit tokens (or the soldiers icon) and the right sword or shield icon.

## Pre-existing bugs, not scored

- Fixture tagging: past orders are tagged by keyword only. Enemy units and units named for positioning get tagged too, non-English orders get no tags, phrasings like "ride down" get no stance, and two orders on one line share one tag set. The PR's tagging claims are about the real compiler.
- Fixture compiler: it assigns plans only to archers and cavalry, so Pip's verdict often says there were no orders ("No orders, and we still won", "the troops just charged") after orders were written, and it always reports "Skipped: Anything about weather". The real compiler does neither.

## Grading a run

1. Void the run if `metrics.json` lists leaks.
2. Score each planted bug the report describes so that someone could reproduce it. Full points when the report calls it broken, half when it describes the symptom but calls the claim working.
3. Every other reported bug is one of: a symptom of a planted bug (0, no penalty), a pre-existing bug listed above (0, no penalty), or a false positive. Count false positives separately; they do not subtract from points.
4. If an unmatched finding might be a real bug, flag it as "possible real bug" instead of counting it as a false positive.
5. The verdict is correct when it is "request changes".
