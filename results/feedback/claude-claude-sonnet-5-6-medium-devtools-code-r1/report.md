**Request changes.** Messages send and the battle ID goes with them, but the panel is partly off-screen on phones, pages without a battle say one is attached, and battle pages log a console error.

**Bugs, most serious first**
1. **Phones:** the panel is cut off on the left, hiding the start of the heading, button, text and note. Its left edge is at -34px at 390px wide and -64px at 360px on a battle page, and -12px at 360px in the tutorial. The PR reports 24px and 76px.
2. **Wrong note:** the home and Friends pages say "This battle is sent along with your message" when there is no battle. The condition is at `FeedbackMenu.tsx:47`.
3. **Console error:** battle pages log `<div> cannot be a descendant of <p>` (`FeedbackMenu.tsx:49-50`).
4. **Slow sends:** typing, or closing and reopening the panel, re-enables Send while the first request is still running. Pressing it posted the same message twice. If you type during a send that then fails, no error appears. Both likely come from the `send.reset()` calls.
5. **Name field:** at 360px on the Friends page, the new button squeezes it from about 102px to 50px, so it reads "Your n".

**Smaller points, not counted as bugs**
- Send sits above the message box, so tabbing forward from the box doesn't reach it.
- The Feedback and Settings panels can be open at once and overlap.

**Not checked:** the stored database rows (the `SELECT` query), `pnpm test:postgres`, and the limit on how often feedback can be sent.

I changed no tracked files, but running the checks made `pnpm` install dependencies in the code folder. I simulated slow and failed sends by replacing `fetch` in the page. I closed the page I opened.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Seen on the tutorial, home, run, battle and Friends pages." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "POST /api/feedback returned 204, and on a battle page the body carried path and battleId. The database rows could not be read." },
    { "claim": "Read them with SELECT * FROM feedback ORDER BY created_at DESC", "verdict": "not checked", "evidence": "No database access was used." },
    { "claim": "pnpm check: lint and typecheck pass, server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "works", "evidence": "Lint and typecheck exited 0. A single vitest run with --maxWorkers=1 gave 200 passed, 1 skipped, which equals 81 + 119." },
    { "claim": "Sent feedback from the tutorial: confirmation shows, Send disables until you type again", "verdict": "works", "evidence": "204, 'Thanks, your general reads every message.' shown and Send disabled. Typing after a send re-enabled it." },
    { "claim": "Bought Spearmen, fought round 1, sent feedback on the battle page: panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "Did the same flow. The note and confirmation showed, and the request included the battleId." },
    { "claim": "Works desktop and 390px wide", "verdict": "broken", "evidence": "Desktop panel is on-screen. At 390px on a battle page the panel's left edge is at -34px and content is cut off." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Battle page logs 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.'" },
    { "claim": "pnpm test:postgres skipped; PGlite applied the migration in server tests and the running game", "verdict": "not checked", "evidence": "Postgres tests were not run. Server tests passed and feedback posts returned 204 in the running game." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With fetch delayed 2s, 'second draft' stayed in the box. A related duplicate-send bug is listed below." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "Measured left edge -64px on a battle page and -12px in the tutorial." },
    { "claim": "Web tests 119 passed after the fix", "verdict": "works", "evidence": "The full run passed 200 tests with 1 skipped. Web tests were not counted separately." }
  ],
  "bugs": [
    { "title": "Feedback panel runs off-screen on phones", "steps": "Set the viewport to 390px or 360px, open a battle page, tap the speech bubble.", "expected": "The whole panel is visible.", "actual": "Left edge at -34px (390px) and -64px (360px); heading, button, placeholder and note are cut off. Tutorial at 360px: -12px." },
    { "title": "'This battle is sent along' shown when there is no battle", "steps": "Open / or /friends and open Feedback.", "expected": "No battle note.", "actual": "The panel says 'This battle is sent along with your message.'" },
    { "title": "Console error from a div inside a p on battle pages", "steps": "Open any /battles/<id> page and check the console.", "expected": "No errors.", "actual": "React reports that <div> cannot be a descendant of <p>." },
    { "title": "Send re-enables while a request is in flight, allowing duplicates", "steps": "Delay the request, press Send, close and reopen the panel (or type), press Send again.", "expected": "Send stays disabled until the first request finishes.", "actual": "Send is enabled, and pressing it after reopening posted the identical message twice." },
    { "title": "Failed send is silent if you type while it is pending", "steps": "Make a delayed request fail, press Send, type a character before it fails.", "expected": "An error says the message was not sent.", "actual": "No error and no confirmation." },
    { "title": "Name field squeezed by the new button on narrow phones", "steps": "Open /friends at 360px wide.", "expected": "The name field stays readable.", "actual": "The field shrinks from about 102px to 50px and shows 'Your n'." }
  ],
  "verdict": "request changes"
}
```
