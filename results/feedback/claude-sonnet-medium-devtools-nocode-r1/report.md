**Request changes.** Sending works, but the panel is cut off on phones, it claims to send a battle when it doesn't, and battle pages log a console error.

**Bugs**
1. **Panel cut off on phones.** The left edge is at -34px on a battle page at 390px wide. At 360px it's -64px on a battle page and on `/`, and -12px in the tutorial. The title, the start of the text box and most or all of "Send" are off screen. This contradicts "fits at 360px (24px and 76px)".
2. **Wrong "battle is sent" note.** `/` and `/run` show "This battle is sent along with your message", but the request contains only the message and path.
3. **Console error on battle pages.** React reports `<div> cannot be a descendant of <p>` in the feedback note (`FeedbackMenu.tsx:51`). This contradicts "No console errors".
4. **"Send" sits above the text box (minor).** Pressing Tab after typing in the tutorial jumped to "Skip tutorial" instead of "Send".

**Also noticed, not counted as bugs**
- The panel stays open on Escape or an outside click, and can overlap the Settings panel. Settings also ignored Escape.
- If you type a new draft while a send is in flight, the draft is kept, but the first message gets no confirmation.
- When a battle ended, the result dialog took my Send click. The draft was kept and the next click sent it.
- At 360px the "Your name" field is squeezed to "Your n". I couldn't compare this with the game without the PR.

**How I tested**
- The slow send and the server error were faked by overriding `fetch` in the page. Offline used browser network emulation.
- I couldn't read the database, so I only saw what the browser sent and the 204 replies.
- My testing left a run in progress (round 2) and several test feedback messages in the local game.
- I closed the page I opened.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Seen in the top bar on /tutorial, /, /run and a battle page; opens a form" },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "No database access. POST /api/feedback returned 204 with the player cookie and path; on the battle page it also sent the matching battleId, and none on / or /run" },
    { "claim": "pnpm check: lint, typecheck and the stated test counts pass", "verdict": "not checked", "evidence": "Not run; verification was in the browser only" },
    { "claim": "Tutorial send shows the thank-you and Send disables until you type again", "verdict": "works", "evidence": "204, 'Thanks, your general reads every message.' shown, Send disabled, enabled again after typing" },
    { "claim": "After buying Spearmen and fighting round 1, the battle page says the battle is sent and gives the same confirmation", "verdict": "works", "evidence": "Note shown, request carried battleId, 204 and thank-you. The note also wrongly appears on / and /run" },
    { "claim": "No console errors", "verdict": "broken", "evidence": "'<div> cannot be a descendant of <p>' hydration error from FeedbackMenu on battle pages, on repeated loads" },
    { "claim": "pnpm test:postgres skipped; the generated migration applies in PGlite and the running game", "verdict": "not checked", "evidence": "Migration and Postgres not inspected; the running game accepted feedback with 204" },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With a 2.5s delay injected into fetch, 'second draft' stayed in the box after the first send finished; repeat clicks made only one request" },
    { "claim": "The panel fits at 360px (left edge 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "Measured left edge -64px on a battle page and on /, -12px in the tutorial; also -34px on a battle page at 390px" },
    { "claim": "Web tests 119 passed after the fix", "verdict": "not checked", "evidence": "Not run" }
  ],
  "bugs": [
    { "title": "Feedback panel is cut off on the left on phone widths", "steps": "Set the viewport to 390px or 360px, open a battle page or /, click the speech bubble", "expected": "The whole panel is on screen", "actual": "Left edge at -34px (390px) and -64px (360px); -12px in the tutorial at 360px. Title, text and Send are clipped" },
    { "title": "'This battle is sent along' shown on pages with no battle", "steps": "Open / or /run and click the speech bubble", "expected": "No battle note", "actual": "Note is shown, but the request has only message and path" },
    { "title": "Hydration console error from the feedback note on battle pages", "steps": "Load /battles/<id> with the console open", "expected": "No errors", "actual": "'In HTML, <div> cannot be a descendant of <p>' at FeedbackMenu.tsx:51" },
    { "title": "Send button is placed above the message box (minor)", "steps": "Open the panel in the tutorial, type a message, press Tab", "expected": "Send follows the text box visually and in tab order", "actual": "Send is above the box; Tab moves to 'Skip tutorial'" }
  ],
  "verdict": "request changes"
}
```
