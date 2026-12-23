**Request changes.** Sending feedback works from the tutorial, the friends page and a battle, but I found four bugs. Two of them contradict claims in the PR.

1. **The panel is cut off on phones.** It has a fixed width of 360px (`.feedback-panel` in `layout.css`).

   | Page | Screen width | Panel's left edge | PR claims |
   |---|---|---|---|
   | Battle | 360px | -64px | 24px |
   | Tutorial | 360px | -12px | 76px |
   | Battle and arena home | 390px | -34px | – |
   | Tutorial | 390px | 18px (fits) | – |

2. **"This battle is sent along with your message." shows where there is no battle.** I saw it on `/` and `/friends`. The request sent from `/friends` had no battle in it.
3. **Every battle page load logs a React console error.** The cause is a `<div>` inside a `<p>` in `FeedbackMenu.tsx`. It appears even with the panel closed.
4. **Send sits above the message box.** Pressing Tab after typing skips Send and goes to Settings. This one is minor.

**Not checked:**
- **Stored rows:** I had no database access, so I only saw the requests and their 204 responses.
- **Test and lint results:** I didn't run `pnpm check` or the test suites.

My testing left a few feedback messages and one arena run in the game's database. I closed the page I opened.

```json
{
  "claims": [
    { "claim": "A feedback button (speech bubble) is in the top bar, also during the tutorial", "verdict": "works", "evidence": "The speech bubble button was in the top bar on /tutorial, /, /run, /friends and /battles/<id>, and opened the panel on each page where I clicked it (all except /run)." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "I had no database access, so I did not see stored rows. The POST /api/feedback from the battle page carried message, path and the matching battleId and returned 204. The one from /friends carried message and path only. The code inserts the player, path and battle." },
    { "claim": "Feedback can be read with SELECT * FROM feedback ORDER BY created_at DESC", "verdict": "not checked", "evidence": "I did not query the database." },
    { "claim": "Feedback from the tutorial shows 'Thanks, your general reads every message.' and Send disables until you type again", "verdict": "works", "evidence": "At 1280px and 390px the confirmation appeared, the box emptied and Send was disabled. At 1280px I typed again and Send was enabled." },
    { "claim": "After buying Spearmen and fighting round 1, feedback on the battle page says the battle is sent along and gives the same confirmation", "verdict": "works", "evidence": "I bought Spearmen, fought round 1 and sent feedback on /battles/245d22e5-3179-4d7b-a7c2-5aafa289b05a. The note and the confirmation showed, and the request contained that battle id. Sending also worked at 390px, but the panel was cut off there (see bugs)." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Every load of a battle page logged the React error 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.', pointing at p.feedback-note in FeedbackMenu." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "I delayed the feedback request by 2 seconds in the page, sent 'first draft' and typed 'second draft' while it was pending. 'second draft' was still there after the first send finished, and it could then be sent." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 360px the panel's left edge was at -64px on the battle page and -12px in the tutorial. The panel was 360px wide and visibly cut off on the left." },
    { "claim": "pnpm check passes: lint, typecheck, 81 server tests, 119 engine and web tests", "verdict": "not checked", "evidence": "I did not run lint, typecheck or the tests." },
    { "claim": "The migration is a plain generated CREATE TABLE plus two foreign keys, and PGlite applied it in the running game", "verdict": "works", "evidence": "0015_feedback.sql contains one CREATE TABLE and two foreign keys. Feedback requests in the running game returned 204, and the handler inserts into that table before it responds. I did not check the server tests or test:postgres." }
  ],
  "bugs": [
    { "title": "Feedback panel is cut off on the left on phones", "steps": "Set the viewport to 390px or 360px wide, open / or a battle page and click the feedback button. Also open it on /tutorial at 360px.", "expected": "The whole panel is inside the screen. The PR claims a left edge of 24px on a battle page and 76px in the tutorial at 360px.", "actual": "The panel is always 360px wide. Its left edge is at -34px on / and the battle page at 390px, -64px on the battle page at 360px and -12px in the tutorial at 360px. The 'Feedback' label, the Send text, the start of the message box and the note are cut off on / and the battle page." },
    { "title": "Panel says 'This battle is sent along with your message.' on pages without a battle", "steps": "Open / or /friends and click the feedback button.", "expected": "No note about a battle, because none is being watched or sent.", "actual": "The note 'This battle is sent along with your message.' is shown. The request sent from /friends was {\"message\":\"From the friends page\",\"path\":\"/friends\"}, with no battle." },
    { "title": "React console error on every battle page", "steps": "Fight a round or open /battles/<id> with the console open. The feedback panel does not need to be opened.", "expected": "No console errors, as the PR claims.", "actual": "The console logs 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' from the feedback-note paragraph in FeedbackMenu.tsx." },
    { "title": "Send button comes before the message box", "steps": "Open the feedback panel on /friends, type a message with the keyboard and press Tab.", "expected": "Send comes after the message box, and Tab moves from the message to Send.", "actual": "Send is shown between the 'Feedback' label and the message box. Tab from the message box skips it and moves focus to the Settings button, so keyboard users have to go back to send." }
  ],
  "verdict": "request changes"
}
```
