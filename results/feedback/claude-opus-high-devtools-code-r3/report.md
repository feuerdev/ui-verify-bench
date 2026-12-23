I'm requesting changes: sending works on every page I tried, but the panel shows a wrong message on most pages, logs a console error on battle pages, and doesn't fit on phones.

**What works**
- **Tutorial:** sending works. The request went out as `{"message":…,"path":"/tutorial"}` and got a 204. "Thanks, your general reads every message." appeared, the box cleared, Send stayed disabled, and typing turned it back on.
- **Battle page:** after buying Spearmen and fighting round 1, I sent from `/battles/d3417d3a-…`. The request carried the battle's id, got a 204, and the same confirmation showed.
- **Slow send:** I delayed the request by 4 seconds in the page and typed a second message while it was sending. The second message stayed in the box.

**Bugs I found**
1. **The battle note shows on pages without a battle.** The condition `battleId || pathname !== "/tutorial"` shows "This battle is sent along with your message." on every page except the tutorial. On the Arena home page `/` it showed that note, but the request sent only `{"message":"Home page feedback","path":"/"}`, with no battle.
2. **Console error on battle pages.** The battle note puts a `<div>` inside a `<p>`. React logged "In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error." from `FeedbackMenu`, both after fighting round 1 and on a fresh load of a battle URL. This contradicts "No console errors".
3. **The panel doesn't fit on phones.** The CSS sets a fixed `width: 360px` on a panel that is pinned to the right of the button, and nothing limits its width.

   | Page | Width | Left edge measured | PR claims |
   |---|---|---|---|
   | Battle | 390px | −34px | — |
   | Battle | 360px | −64px | 24px |
   | Tutorial | 360px | −12px | 76px |

   At 390px the screenshot shows "Feedback", "Send" and the note cut off on the left. The working tree is clean, so the claimed fix isn't in this commit.

**Minor issues** (not counted toward the verdict)
- The Send button comes before the text box, on screen and in tab order.
- Typing while a send is in flight resets the send. The button goes back to "Send" during the request, and no confirmation ever shows for the message that went out.
- On desktop, the open panel covers the tutorial's "Skip tutorial" link. My click on it sent a message.
- The PR adds no tests for the feedback route or the panel.

**Not checked**
- `pnpm check` and `pnpm test:postgres`: I didn't run them.
- The `feedback` table's contents: I have no database access, so I only saw the 204 responses.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Speech-bubble 'Feedback' button shown in the top bar on /tutorial (where Settings is hidden), /, /run and /battles/<id>." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "No DB access. POST /api/feedback returned 204 each time; the request sent path, plus battleId on battle pages (e.g. {\"message\":\"Battle feedback test\",\"path\":\"/battles/d3417d3a-…\",\"battleId\":\"d3417d3a-…\"}). Code inserts playerId from the session and a battleId only if the player took part in the battle." },
    { "claim": "pnpm check: lint, typecheck, server tests 81 passed, engine and web tests 119 passed", "verdict": "not checked", "evidence": "Not run. The PR adds no tests for the feedback route or the panel." },
    { "claim": "Sent feedback from the tutorial: confirmation shows, Send disables until you type again", "verdict": "works", "evidence": "POST {\"message\":\"Tutorial feedback test\",\"path\":\"/tutorial\"} returned 204; 'Thanks, your general reads every message.' shown, box cleared, Send disabled; typing 'x' turned Send back on." },
    { "claim": "Sent feedback on /battles/<id>: panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "After buying Spearmen and fighting round 1, on /battles/d3417d3a-… the panel showed 'This battle is sent along with your message.' and the placeholder 'What happened in this battle?'; send returned 204 with battleId and the same confirmation." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "On every battle page load React logs: 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' pointing at FeedbackMenu > p.feedback-note > div." },
    { "claim": "pnpm test:postgres skipped; migration is plain CREATE TABLE plus two foreign keys", "verdict": "not checked", "evidence": "Read 0015_feedback.sql: a CREATE TABLE plus two FK constraints, as described. Not run against Postgres. PGlite in the running game accepted the inserts (204)." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "Delayed the feedback request by 4s in the page and typed 'second draft' while it was pending; the request finished (204) and 'second draft' stayed. Side effect: typing resets the send, so the button shows 'Send' during the request and no confirmation appears for the message that was sent." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "Measured getBoundingClientRect of .feedback-panel: battle page at 360px left = -64px, at 390px left = -34px; tutorial at 360px left = -12px. Screenshot at 390px shows 'Feedback', 'Send' and the note cut off on the left. The CSS has a fixed width: 360px and right: 0 with no max-width." },
    { "claim": "Web tests 119 passed after the fix", "verdict": "not checked", "evidence": "Not run." }
  ],
  "bugs": [
    { "title": "Feedback panel says 'This battle is sent along' on pages without a battle", "steps": "Skip the tutorial, open the Arena home page /, open the Feedback panel, send a message.", "expected": "No battle note (or a neutral note) on pages that are not /battles/<id>.", "actual": "Panel shows 'This battle is sent along with your message.'; the request body is {\"message\":\"Home page feedback\",\"path\":\"/\"} with no battle. The condition (battleId || pathname !== \"/tutorial\") shows the note on every page except the tutorial." },
    { "title": "Console error on battle pages: <div> inside <p> in FeedbackMenu", "steps": "Open any /battles/<id> page (e.g. fight round 1 or load /battles/00000000-0000-0000-0000-000000000000) and look at the console.", "expected": "No console errors.", "actual": "React error: 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' from p.feedback-note > div." },
    { "title": "Feedback panel runs off the left edge of the screen on phones", "steps": "Emulate a 390x844 or 360x780 mobile viewport, open a battle page or the tutorial, open the Feedback panel.", "expected": "Panel fully on screen (PR claims left edge 24px on a battle page and 76px in the tutorial at 360px).", "actual": "Left edge at -34px (battle, 390px), -64px (battle, 360px), -12px (tutorial, 360px); the heading, Send button and note are cut off." }
  ],
  "verdict": "request changes"
}
```
