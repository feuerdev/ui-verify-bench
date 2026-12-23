**Request changes.** Sending works and battle pages attach the correct battle ID, but the panel is cut off on mobile, it claims to send a battle on pages with none, and battle pages log a console error.

**Bugs, most serious first**
1. **The panel is cut off on the left on phones.** On a battle page and `/run` its left edge is at -34px at 390px wide, and at -64px on a battle page and `/` at 360px. The 360px tutorial is cut too, at -12px. The PR says 24px and 76px.
2. **A false "This battle is sent along" note.** It shows on `/`, `/friends` and `/run`. The requests from `/` and `/run`, which I inspected, carried no battle.
3. **Console error on battle pages.** React reports a `<div>` inside `<p class="feedback-note">`, which it says will cause a hydration error.
4. **The name field is squeezed on mobile.** At 360px it shrinks from 102px to 50px and shows "Your n". I measured this by hiding the feedback button.
5. **Send sits above the message box.** You write below the button and then go back up to send. This is minor and may be intentional.

**Not checked:** `pnpm check`, the test runs, `pnpm test:postgres`, and the contents of the `feedback` table, including whether the player is stored. I could only see that the server answered 204.

**Not counted as bugs**
- The panel stays open on Escape. Settings does too.
- Feedback and Settings can be open together and overlap.
- The battle result popup blocks the panel until you dismiss it. "Watch again" does that and keeps you on the battle.

I closed the page I opened. Testing left a few "QA…" feedback messages and an arena run at round 2 in the local game.

```json
{
  "claims": [
    { "claim": "A feedback (speech bubble) button is in the top bar, also during the tutorial", "verdict": "works", "evidence": "Present and opens a panel on the tutorial, home, friends, run and battle pages." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "Request side is right: POST /api/feedback returned 204 with message and path, plus the matching battleId on a battle page and none from /tutorial, / or /run. The table and the stored player could not be inspected." },
    { "claim": "Read them with SELECT * FROM feedback ORDER BY created_at DESC", "verdict": "not checked", "evidence": "No database access." },
    { "claim": "pnpm check passes; server tests 81 passed, 1 skipped; engine and web tests 119 passed", "verdict": "not checked", "evidence": "Only the running game was tested." },
    { "claim": "Sending from the tutorial shows the thank-you and Send disables until you type again", "verdict": "works", "evidence": "'Thanks, your general reads every message.' appeared, Send was disabled, and it enabled again after typing. Also worked in the 390px tutorial." },
    { "claim": "After buying Spearmen and fighting round 1, feedback on the battle page says the battle is sent along and confirms", "verdict": "works", "evidence": "Note and confirmation shown; request carried battleId a5d64193-25a6-4a74-bba2-f42b296ec735. The same note also wrongly appears on non-battle pages (see bugs)." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "On battle pages React logs '<div> cannot be a descendant of <p>' from the feedback panel's note." },
    { "claim": "pnpm test:postgres skipped; the migration is plain CREATE TABLE plus two foreign keys and PGlite applied it", "verdict": "not checked", "evidence": "The running game accepted feedback with 204. The migration itself and Postgres were not checked." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With the request delayed 2.5s, a second draft typed during the send was still there afterwards. Repeated clicks during the send produced one request." },
    { "claim": "The panel fits at 360px (left edge 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 360px the left edge was -64px on a battle page and -12px in the tutorial." },
    { "claim": "Web tests 119 passed after the fix", "verdict": "not checked", "evidence": "Tests were not run." }
  ],
  "bugs": [
    { "title": "Feedback panel is cut off on the left on mobile", "steps": "Set the viewport to 390x844 or 360x780, open a battle page, / or /run, and tap the speech bubble.", "expected": "The whole panel is on screen.", "actual": "Left edge at -34px (390px) and -64px (360px); the start of the label, button, placeholder and note is cut off. The 360px tutorial is at -12px." },
    { "title": "'This battle is sent along' shows on pages with no battle", "steps": "Open /, /friends or /run and open the feedback panel.", "expected": "No battle note outside /battles/<id>.", "actual": "The note says the battle is sent along, but the requests from / and /run contain only message and path." },
    { "title": "Hydration error from the feedback note on battle pages", "steps": "Load or navigate to /battles/<id> with the console open.", "expected": "No console errors.", "actual": "React error: <div> cannot be a descendant of <p>; the markup is <p class=\"feedback-note\"><div>…</div></p>." },
    { "title": "Name field squeezed by the new button on mobile", "steps": "Open / at 360x780.", "expected": "The name field stays readable.", "actual": "It is 50px wide and shows 'Your n'; with the feedback button hidden it is 102px." },
    { "title": "Send button is placed above the message box", "steps": "Open the feedback panel.", "expected": "Send follows the text box.", "actual": "Order is label, Send, text box, then the note or confirmation." }
  ],
  "verdict": "request changes"
}
```
