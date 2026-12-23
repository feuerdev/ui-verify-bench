**Verdict: request changes.** Sending works, but the panel is cut off on phones, pages with no battle say a battle is attached, and battle pages log a console error.

**What to fix**
1. **Narrow screens:** on battle, home and friends pages the panel's left edge is at -34px at 390px wide and -64px at 360px. The "Feedback" and "Send" text is clipped. In the tutorial at 360px it is at -12px. The PR says it fits, with the edge at 24px and 76px.
2. **False battle note:** `/`, `/run` and `/friends` show "This battle is sent along with your message." The condition in `FeedbackMenu.tsx` only leaves out the tutorial.
3. **Console error:** on battle pages, React reports `<div> cannot be a descendant of <p>`, from the same block.
4. **Duplicate messages:** closing and reopening the panel during a slow send, or editing the text and restoring it, re-enables Send. The same message was then posted twice.

**Smaller observations, not counted as bugs**
- While the Defeat dialog is open, the feedback button can't be clicked. You have to close the dialog first.
- The Feedback and Settings panels can be open together and overlap.
- Send sits above the text box, which looks unusual.

I did not run `pnpm check` or the Postgres tests, and I couldn't read the database. So I can't confirm what gets stored, including whether the battle is linked to the row. I closed the browser. My screenshots and test scripts are in the `agent` folder.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Present and opens on the tutorial, home, run, friends and battle pages." },
    { "claim": "Messages go into a new feedback table with player, path and battle", "verdict": "not checked", "evidence": "The POST returned 204 and its body carried message, path and battleId on a battle page. The database was not read." },
    { "claim": "pnpm check: lint, typecheck, server 81 passed, engine and web 119 passed", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "Tutorial: confirmation shows and Send disables until you type again", "verdict": "works", "evidence": "'Thanks, your general reads every message.' appeared, Send was disabled, and typing re-enabled it." },
    { "claim": "Battle page: panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "After a Spearmen round 1, the note and confirmation showed and the POST returned 204. The same note also wrongly appears on pages with no battle." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "'<div> cannot be a descendant of <p>' logged on the battle page." },
    { "claim": "pnpm test:postgres skipped; PGlite applied the migration in the server tests and running game", "verdict": "not checked", "evidence": "Neither test suite was run. Feedback POSTs succeeding suggests the table exists in the running game." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With a 4s delay, 'draft two' typed during the send stayed in the box afterwards." },
    { "claim": "The panel fits at 360px (left edge 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 360px the left edge was -64px on the battle page and -12px in the tutorial. At 390px it was -34px on the battle page." },
    { "claim": "Web tests 119 passed after the fix", "verdict": "not checked", "evidence": "Not run." }
  ],
  "bugs": [
    { "title": "Feedback panel is cut off on narrow screens", "steps": "Set the width to 390 or 360, open a battle, home or friends page, and tap the speech bubble.", "expected": "The whole panel is on screen.", "actual": "Left edge at -34px (390) or -64px (360), with labels and Send clipped. Tutorial at 360: -12px." },
    { "title": "Pages with no battle say a battle is sent along", "steps": "Open /, /run or /friends and open Feedback.", "expected": "No battle note.", "actual": "'This battle is sent along with your message.'" },
    { "title": "Invalid HTML console error on battle pages", "steps": "Fight a round and watch the console on /battles/<id>.", "expected": "No console errors.", "actual": "React error: <div> cannot be a descendant of <p> (hydration warning)." },
    { "title": "The same message can be sent twice while a send is in flight", "steps": "Delay /api/feedback by 4s, send a message, close and reopen the panel, then press Send again. Editing the text and restoring it also works.", "expected": "Send stays disabled until the first request finishes.", "actual": "Send is re-enabled and two identical POSTs are sent." }
  ],
  "verdict": "request changes"
}
```
