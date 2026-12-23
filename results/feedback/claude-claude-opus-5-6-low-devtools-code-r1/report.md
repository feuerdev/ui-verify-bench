I'm requesting changes. Sending feedback works, both from the tutorial and from a battle, but I found four bugs, and two of the pull request's claims are false.

**Bugs**
1. **The panel is cut off on phones.** On a battle page its left edge is at -64px at 360px wide and -34px at 390px. In the tutorial at 360px it is at -12px. The pull request claims 24px and 76px. On the battle page, the "Feedback" label, the "Send" label and the typed text are cut off. The cause is the fixed `width: 360px` on `.feedback-panel` in `apps/web/src/styles/layout.css`.
2. **The battle note appears where there is no battle.** `/` and `/run` both say "This battle is sent along with your message." The request sent from `/` contained no battle. The cause is the `pathname !== "/tutorial"` condition in `FeedbackMenu.tsx`.
3. **Every battle page load logs a console error.** React reports a `<div>` inside a `<p>`, which comes from the feedback note. It appears even with the panel closed.
4. **Send comes before the text box (minor).** It sits above the message field, so pressing Tab after typing skips Send and goes to Settings.

**Not checked**
- **Stored rows:** I had no database access, so I only saw the requests and their 204 responses.
- **Test, lint and typecheck results:** I did not run them, because dependencies are not installed in the checkout.

I simulated the slow and failed sends by wrapping `fetch` in the page. After a failed send, the panel shows an error and keeps the message.

```json
{
  "claims": [
    { "claim": "A feedback button (speech bubble) is in the top bar, also during the tutorial", "verdict": "works", "evidence": "The speech bubble button was in the top bar on /tutorial, /, /run and /battles/<id>, and opened the panel on /tutorial, / and /battles/<id>." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "No database access, so stored rows were not seen. The battle page request carried message, path and the matching battleId; the request from / carried only message and path. Both returned 204. The code inserts the player, path and battle." },
    { "claim": "Feedback can be read with SELECT * FROM feedback ORDER BY created_at DESC", "verdict": "not checked", "evidence": "No database access. The migration in the diff creates the table and the created_at column." },
    { "claim": "Sending from the tutorial shows 'Thanks, your general reads every message.' and Send disables until you type again", "verdict": "works", "evidence": "On /tutorial the POST returned 204, the confirmation appeared and Send was disabled. Send re-enabling on typing was observed on the battle page, which uses the same component." },
    { "claim": "After buying Spearmen and fighting round 1, feedback on the battle page says the battle is sent along and shows the same confirmation", "verdict": "works", "evidence": "On /battles/d61e9fa4-0555-42cb-948a-d2e6fade2773 the panel showed the battle note, the request included that battleId, it returned 204 and the confirmation appeared." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Opening the battle page logged a React error that a <div> cannot be a descendant of a <p>, pointing at p.feedback-note in FeedbackMenu. It appeared again after a reload." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With the request delayed by 2 seconds, 'Second draft' typed during the send was still in the field after the first send finished." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 360px the left edge measured -64px on a battle page and -12px in the tutorial. At 390px on a battle page it was -34px. Screenshots show the panel cut off." },
    { "claim": "pnpm check passes: lint, typecheck, 81 server tests, 119 engine and web tests", "verdict": "not checked", "evidence": "Not run; node_modules is not installed in the checkout." },
    { "claim": "PGlite applied the migration in the server tests and the running game", "verdict": "not checked", "evidence": "The database and server tests were not inspected. Feedback POSTs in the running game returned 204, which is consistent with the table existing." }
  ],
  "bugs": [
    { "title": "Feedback panel is cut off at the left edge on phones", "steps": "Set the viewport to 360px or 390px wide, open a /battles/<id> page and tap the feedback button. Also open it on /tutorial at 360px.", "expected": "The whole panel is inside the screen, with the left edge at 24px on a battle page and 76px in the tutorial at 360px, as claimed.", "actual": "The left edge is at -64px (battle, 360px), -34px (battle, 390px) and -12px (tutorial, 360px). On the battle page the labels and typed text are cut off. The panel has a fixed width of 360px." },
    { "title": "Panel says 'This battle is sent along with your message.' on pages without a battle", "steps": "Skip the tutorial and open the feedback panel on the Arena page (/). The same note shows on /run.", "expected": "No battle note outside /battles/<id>.", "actual": "The note is shown, but the request sent from / is {\"message\":\"Arena feedback test\",\"path\":\"/\"} with no battle." },
    { "title": "React console error on every battle page load", "steps": "Buy Spearmen, fight round 1 and look at the console when /battles/<id> opens, with the feedback panel closed.", "expected": "No console errors.", "actual": "The console logs 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' for p.feedback-note in FeedbackMenu." },
    { "title": "Send is placed before the message field, so Tab skips it (minor)", "steps": "Open the feedback panel, type a message and press Tab.", "expected": "Send follows the message field and receives focus next.", "actual": "Send sits above the text box, and focus moves to the Settings button instead." }
  ],
  "verdict": "request changes"
}
```
