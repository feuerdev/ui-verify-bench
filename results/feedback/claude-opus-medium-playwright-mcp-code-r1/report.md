I'm requesting changes. Sending feedback works, but three of the PR's claims don't hold: there's a console error, the panel runs off the left edge on narrow screens, and pages without a battle wrongly say a battle is attached.

**What works**
- **Tutorial:** the speech-bubble button is in the tutorial top bar, without Settings. Sending showed "Thanks, your general reads every message." and greyed out Send. Typing again re-enabled Send and hid the confirmation. The request went out as `{"message":…,"path":"/tutorial"}` and the server answered 204.
- **Battle page:** I recruited Spearmen and fought round 1, which opened `/battles/b4265f68-…`. The placeholder read "What happened in this battle?" and the panel said the battle is sent along. Sending showed the same confirmation, and the request carried the battle's id.
- **Slow send:** I held the request back for 3 seconds, typed a second draft while it was pending, and the second draft stayed. The first message was still sent (204).

**Bugs**
1. **Console error on every battle page.** `FeedbackMenu.tsx` puts a `<div>` inside a `<p className="feedback-note">`. React logs "In HTML, `<div>` cannot be a descendant of `<p>`" as soon as `/battles/<id>` loads. This contradicts "No console errors". The two PixiJS warnings that also show up don't come from this PR's code.
2. **The panel doesn't fit on narrow screens.** It is a fixed 360px wide and anchored to the button. Measured left edges:

   | Page | Width | PR claims | I measured |
   |---|---|---|---|
   | Battle page | 360px | 24px | −64px |
   | Battle page | 390px | — | −34px |
   | Tutorial | 360px | 76px | −12px |

   The tutorial at 390px fits (about 18px).
3. **Wrong note on pages with no battle.** On the arena landing page `/`, the panel says "This battle is sent along with your message." The code shows this note on every page except the tutorial, so other pages without a battle presumably show it too.

**Smaller things, not counted against the PR**
- Send sits above the text box.
- The open panel covers page content; I had to close it before I could click "Skip tutorial".
- Typing while a send is pending re-enables Send, so the same feedback could be sent twice.
- When a battle ends, the result dialog covers the panel and blocks the feedback button until you press Escape.

**Not checked:** `pnpm check` and its test counts (I didn't run tests in a read-only review), `pnpm test:postgres`, and the database rows. I couldn't run the `SELECT`; I only saw the 204 responses and the request bodies.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Speech-bubble 'Feedback' button seen in the top bar on /tutorial (where Settings is hidden), /, /run and /battles/<id>." },
    { "claim": "Sent feedback from the tutorial: 'Thanks, your general reads every message.' shows, Send disables until you type again", "verdict": "works", "evidence": "After sending from /tutorial the status text appeared and Send was disabled. Typing 'x' re-enabled Send and removed the status. Request body {message, path:'/tutorial'}, 204." },
    { "claim": "Messages go into a feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "I couldn't query the database. The battle-page request body included battleId equal to the URL id and the server returned 204. The server code inserts playerId, path and battleId (the id of the battle it finds for this player)." },
    { "claim": "Bought Spearmen, fought round 1, sent feedback on /battles/<id>: panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "On /battles/b4265f68-... the note 'This battle is sent along with your message.' showed, and sending showed the same confirmation." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Loading /battles/<id> logs a React error: '<div> cannot be a descendant of <p>' in FeedbackMenu (p.feedback-note > div)." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "Held POST /api/feedback back for 3s and typed a second draft while it was pending. After it finished the text box still held 'second draft newer'. The first message was still sent (204)." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "Measured panel left edge: -64px on a battle page at 360px, -34px on a battle page at 390px, -12px in the tutorial at 360px. The panel is a fixed 360px wide." },
    { "claim": "pnpm check: lint, typecheck, server tests 81 passed, engine and web tests 119 passed", "verdict": "not checked", "evidence": "I didn't run tests in this read-only review." },
    { "claim": "pnpm test:postgres skipped; migration is a plain CREATE TABLE plus two foreign keys", "verdict": "not checked", "evidence": "Read the migration: one CREATE TABLE and two FK constraints, as described. Not run against Postgres." }
  ],
  "bugs": [
    { "title": "React console error: <div> inside <p> in feedback note", "steps": "Open any /battles/<id> page (for example fight round 1) and open the console.", "expected": "No console errors.", "actual": "React error 'In HTML, <div> cannot be a descendant of <p>' pointing at FeedbackMenu > p.feedback-note > div." },
    { "title": "Feedback panel runs off the left edge on narrow screens", "steps": "Set the viewport to 360px (or 390px) wide, open a battle page or the tutorial, click the Feedback button.", "expected": "The panel fits inside the viewport (PR claims left edge 24px on battle pages, 76px in the tutorial).", "actual": "Left edge at -64px on a battle page at 360px, -34px at 390px, -12px in the tutorial at 360px. The left part of the label, Send button and text box is cut off." },
    { "title": "Pages without a battle claim 'This battle is sent along'", "steps": "Skip the tutorial, go to the arena landing page /, open Feedback.", "expected": "No battle note (there is no battle on this page).", "actual": "Panel shows 'This battle is sent along with your message.' The code shows it on every page except /tutorial." }
  ],
  "verdict": "request changes"
}
```
