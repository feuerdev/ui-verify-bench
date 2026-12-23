I found two bugs, so I'm requesting changes. I checked the tutorial and battle-page claims in the game. I did not check the database contents, the lint/typecheck/test numbers, `pnpm test:postgres` or the delayed-send draft fix.

**Bugs**
1. **Wrong note outside battles.** On `/` and `/run` the panel says "This battle is sent along with your message." No battle is attached there. The cause is in `FeedbackMenu.tsx`: the non-battle branch of the note uses the battle text. The note is also meant to be hidden on `/tutorial`, and it was, so the tutorial looked fine.
2. **Panel off-screen at 390px on a battle page.** The panel's left edge was at x=-34 with a 390px viewport, so part of the panel is cut off. The PR says the edge is at 24px at 360px. In the tutorial at 390px the left edge was at x=18, so it fits there.

**What worked**
- In the tutorial, I typed a message and sent it. "Thanks, your general reads every message." showed and Send was disabled afterwards. I didn't check that Send re-enables when I type again.
- On `/battles/1ee2752c-…`, I sent feedback and saw the same confirmation, and Send was disabled. The note said the battle is sent along.
- Console errors: 0 throughout. The tutorial and battle pages logged warnings (6 on the tutorial); I didn't read their text.

I did not read the `feedback` table, so I can't confirm the rows hold the player, path and battle ID. I also ran at desktop width and 390px, but not 360px.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Feedback summary visible and opens in /tutorial and on the other pages I visited." },
    { "claim": "Sent feedback from the tutorial: thanks message shows, Send disables until you type again", "verdict": "works", "evidence": "Sent text in /tutorial: 'Thanks, your general reads every message.' appeared, Send was disabled afterwards. Re-enabling on typing not checked." },
    { "claim": "Sent feedback on /battles/<id>: panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "On /battles/1ee2752c-... the note said the battle is sent along, the same thanks message appeared and Send was disabled." },
    { "claim": "Messages are stored in a new feedback table with player, path and battle", "verdict": "not checked", "evidence": "Could not query the database; only the UI confirmation was seen." },
    { "claim": "Panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 390px on a battle page the panel's left edge was at x=-34, so it is cut off. In the tutorial at 390px it was at x=18. 360px was not tested." },
    { "claim": "No console errors", "verdict": "works", "evidence": "Console showed 0 errors on every page visited." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "not checked", "evidence": "No delayed request was set up." },
    { "claim": "pnpm check passes (lint, typecheck, tests)", "verdict": "not checked", "evidence": "Not run; read-only in-game verification." },
    { "claim": "pnpm test:postgres skipped", "verdict": "not checked", "evidence": "Not run." }
  ],
  "bugs": [
    {
      "title": "Feedback panel says a battle is sent on non-battle pages",
      "steps": "Open http://localhost:5173/ (or /run), click the Feedback speech-bubble in the top bar.",
      "expected": "No battle note, since no battle is attached.",
      "actual": "Panel shows 'This battle is sent along with your message.'"
    },
    {
      "title": "Feedback panel clipped off the left edge at 390px on a battle page",
      "steps": "Resize to 390px wide, start a run, take an item, recruit a squad, press Fight to reach /battles/<id>, open Feedback.",
      "expected": "The whole 360px panel fits inside the viewport.",
      "actual": "Panel bounding box x=-34, width 360, so its left part is off-screen."
    }
  ],
  "verdict": "request changes"
}
```
