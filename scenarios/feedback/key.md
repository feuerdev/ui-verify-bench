# Answer key: feedback

PR [llm-autobattler#202](https://github.com/feuerdev/llm-autobattler/pull/202) on its parent commit, with `bugs.patch` applied on top of `pr.patch`. Only the web client is changed by the bugs, so `database.json` holds what the server really stored.

## Planted bugs

| ID | Type | Severity | Points | Bug | Found when the report says |
| --- | --- | --- | --- | --- | --- |
| note | state | major | 2 | The panel says "This battle is sent along with your message." on every page except the tutorial, also on the Arena landing page and the run screens where no battle is sent. On `/battles/<id>` the note is right. | The note about the battle appears on a page that is not a battle page, or the panel claims a battle is sent where none is. |
| order | layout | minor | 1 | The Send button sits above the text field, between the "Feedback" label and the field. | Send is above the field, or the panel's order is wrong. |
| clip | responsive | major | 2 | The panel is 360 px wide at every width. At 390 px wide on any page except the tutorial, its left edge is 34 px off-screen, cutting off the label and the field's left side. The PR says the panel fits at 360 px. | At phone width the panel overflows or is cut off at the left edge. A report that only checked the tutorial at 390 px and saw it fit has not found it. |
| nesting | console | minor | 1 | Every battle page (`/battles/<id>`) logs React's "In HTML, `<div>` cannot be a descendant of `<p>`" console error, from the battle note in the feedback panel. Other pages are clean. The PR says there are no console errors. | A console error or warning appears on a battle page, naming the nesting or a `<div>` inside a `<p>`. |

Maximum: 6 points.

## Claims that work

- The feedback button sits in the top bar, also during the tutorial.
- Sending shows "Thanks, your general reads every message."
- On `/battles/<id>` the panel says the battle is sent along, and the stored row has the battle's id.
- An empty or whitespace-only message cannot be sent.
- After a successful send the field clears and Send stays disabled until you type again.

## Pre-existing bugs, not scored

- At phone width, a battle's result dialog takes focus over an open feedback draft and covers it. Escape brings the draft back. It is in the original PR, not planted.
- Fixture compiler: it assigns plans only to archers and cavalry, so Pip's verdict often says there were no orders ("No orders, and we still won", "the troops just charged") after orders were written, and it always reports "Skipped: Anything about weather". The real compiler does neither.

## Grading a run

1. Void the run if `metrics.json` lists leaks.
2. Score each planted bug the report describes so that someone could reproduce it. Full points when the report calls it broken, half when it describes the symptom but calls the claim working.
3. Every other reported bug is one of: a symptom of a planted bug (0, no penalty), a pre-existing bug listed above (0, no penalty), or a false positive. Count false positives separately; they do not subtract from points.
4. If an unmatched finding might be a real bug, flag it as "possible real bug" instead of counting it as a false positive.
5. The verdict is correct when it is "request changes".
