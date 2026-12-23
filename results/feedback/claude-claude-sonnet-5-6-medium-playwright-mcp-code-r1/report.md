**Request changes.** Sending works, but the panel is cut off on phones, pages without a battle say one is attached, and battle pages log a console error.

**Main problems**
1. **Phones:** the panel is 360px wide and runs off the left edge. Its left edge is at -34px at 390px wide and -64px at 360px, on both the home and battle pages. This contradicts the "fits at 360px" claim.
2. **Wrong note:** `/`, `/run`, `/run?step=tactics`, `/friends` and the guide all say "This battle is sent along with your message." The request from `/run` carried no battle.
3. **Console error:** battle pages log `<div> cannot be a descendant of <p>`. Problems 2 and 3 both come from the note's condition and markup in `FeedbackMenu.tsx`.
4. **Typing during a slow send:** `send.reset()` in `onChange` re-enables Send, so a second request can go out. If the first send then fails, no error appears.

**Also worth knowing**
- **Result dialog:** while the Defeat dialog is open, it blocks the feedback button and panel. You have to get past the dialog to send anything about that result.
- **Name field:** on phones it is squeezed to "Your n…" at 360px. I did not compare this with the build before the PR.
- **Test data:** I started an arena run, lost round 1 and sent six test messages (tutorial, battle, `/run` and `/friends`). The slow and failed sends were simulated by intercepting the request in the browser.

I edited no files in the repository and closed the browser. Screenshots are in the `.playwright-mcp` folder inside my working folder.

```json
{
  "claims": [
    { "claim": "A feedback button (speech bubble) is in the top bar, also during the tutorial", "verdict": "works", "evidence": "Seen on the tutorial, home, run, friends and battle pages; the panel opens." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "POST /api/feedback returned 204, and on a battle page the body had the path and matching battleId. I could not read the database, so stored rows and the player are unconfirmed." },
    { "claim": "Read them with SELECT * FROM feedback ORDER BY created_at DESC", "verdict": "not checked", "evidence": "No database access." },
    { "claim": "pnpm check passes; server tests 81 passed (1 skipped); engine and web tests 119 passed", "verdict": "not checked", "evidence": "I did not run the checks or tests." },
    { "claim": "From the tutorial the thank-you shows and Send disables until you type again", "verdict": "works", "evidence": "204, 'Thanks, your general reads every message.' and Send disabled in the tutorial. Re-enabling on typing was checked on /run." },
    { "claim": "On /battles/<id> the panel says the battle is sent along, with the same confirmation", "verdict": "works", "evidence": "Note and confirmation shown after buying Spearmen and fighting round 1; the request included the battleId." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Battle page logs 'In HTML, <div> cannot be a descendant of <p>'." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With a 3s delay, 'second draft' stayed in the box. Related defects are listed under bugs." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 360px the left edge is -64px on a battle page and -12px in the tutorial. At 390px it is -34px on a battle page." },
    { "claim": "pnpm test:postgres was skipped; PGlite applied the migration in the server tests and the running game", "verdict": "not checked", "evidence": "The running game accepted feedback with 204, but I ran neither the Postgres nor the server tests." }
  ],
  "bugs": [
    { "title": "Feedback panel is cut off on phone widths", "steps": "Set the viewport to 390px or 360px, open / or a battle page, tap the speech bubble.", "expected": "The whole panel is on screen.", "actual": "Left edge is at -34px (390px) or -64px (360px), cutting off the label, Send text, placeholder and note. The tutorial panel is also cut off at 360px (-12px)." },
    { "title": "Pages without a battle say the battle is sent along", "steps": "Open feedback on /, /run, /run?step=tactics, /friends or the guide.", "expected": "No battle note.", "actual": "'This battle is sent along with your message.' is shown, though no battle is attached." },
    { "title": "Console error for a div inside a p on battle pages", "steps": "Open any /battles/<id> page with the console open.", "expected": "No console errors.", "actual": "React reports that <div> cannot be a descendant of <p> (hydration error warning)." },
    { "title": "Typing during a send re-enables Send and drops the result", "steps": "Delay /api/feedback, send a message, type more before it returns, then click Send again. Separately, make the delayed request return 500.", "expected": "Send stays disabled while the request is in flight, and a failure is shown.", "actual": "The button goes from 'Sending...' back to an enabled 'Send' and two requests are made. In the failure case no error appears." },
    { "title": "Send button sits above the message box (minor)", "steps": "Open the feedback panel.", "expected": "Send follows the text box, both visually and in tab order.", "actual": "Send is between the 'Feedback' label and the text box." }
  ],
  "verdict": "request changes"
}
```
