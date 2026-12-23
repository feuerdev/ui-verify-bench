**Request changes.** Sending works, but the panel is cut off on phones, most pages wrongly say a battle is attached, and battle pages log a console error.

**What needs fixing**
1. **Phone layout:** the 360px panel runs off the left edge. At 390px it starts at -34px on the battle, run, friends and home pages, so the label, Send and the text are clipped. At 360px it starts at -64px there and -12px in the tutorial. The PR says it fits at 360px.
2. **False battle note:** "This battle is sent along with your message." shows on `/`, `/run` and `/friends`, where there is no battle. The cause is the condition `battleId || pathname !== "/tutorial"` in `FeedbackMenu.tsx`.
3. **Console error on battle pages:** `In HTML, <div> cannot be a descendant of <p>`, from the same block. The PR says there are no console errors.
4. **Send button position:** it sits above the message box, between the "Feedback" label and the field you type in.
5. **Silent failure (minor):** if you type a new draft while a message is sending and that send fails, no error appears. The first message is gone without any notice.

While a send is pending, typing or reopening the panel also re-enables Send, so the same message could probably be sent twice. I didn't try the double click.

**Limits of this check**
- I didn't run `pnpm check`, the tests or the Postgres tests.
- I couldn't read the `feedback` table. I saw the request body and a 204 response, not the stored row.
- From the code only: the server keeps the battle ID only if you took part in that battle. I didn't test sending from someone else's battle.

I closed the browser. The width-test screenshots (`w390-*.png`, `w360-*.png`) and the Playwright logs are still in the `agent` folder.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Seen on the tutorial, home, run, battle and friends pages." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "The request body had path and battleId on a battle page, and the tutorial send returned 204. The table could not be read." },
    { "claim": "pnpm check passes; server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "Sending from the tutorial shows the thanks message and Send disables until you type again", "verdict": "works", "evidence": "204, 'Thanks, your general reads every message.' shown, textbox cleared, Send disabled." },
    { "claim": "On a battle page the panel says the battle is sent along, with the same confirmation", "verdict": "works", "evidence": "Bought Spearmen and fought round 1. The note showed, battleId was in the request, and the thanks message appeared. The same note also wrongly shows on other pages." },
    { "claim": "Works at desktop and 390px wide", "verdict": "broken", "evidence": "At 390px the panel's left edge is at -34px on the battle, run, friends and home pages, clipping its content." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "'In HTML, <div> cannot be a descendant of <p>' was logged on the battle page." },
    { "claim": "pnpm test:postgres skipped; the migration applied in PGlite in server tests and the running game", "verdict": "not checked", "evidence": "Tests and Postgres not run. The 204 in the running game suggests the table exists there." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With a 3s delay, 'Second draft' stayed in the box after the first response." },
    { "claim": "The panel fits at 360px (left edge 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "Left edge measured at -64px on a battle page and -12px in the tutorial." },
    { "claim": "Web tests 119 passed after the fix", "verdict": "not checked", "evidence": "Not run." }
  ],
  "bugs": [
    { "title": "Feedback panel is off-screen on phones", "steps": "Set the width to 390px or 360px, open a battle, run, friends or home page, and click the speech bubble.", "expected": "The whole panel is visible.", "actual": "Left edge at -34px (390px) or -64px (360px); in the tutorial -12px at 360px." },
    { "title": "'This battle is sent along' shows with no battle", "steps": "Open /, /run or /friends and click the speech bubble.", "expected": "No battle note.", "actual": "The note says a battle is sent along." },
    { "title": "Invalid HTML console error on battle pages", "steps": "Fight a round and watch the console on /battles/<id>.", "expected": "No errors.", "actual": "'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.'" },
    { "title": "Send button is above the message box", "steps": "Open the feedback panel on any page.", "expected": "Send follows the message field.", "actual": "Send sits between the 'Feedback' label and the textarea." },
    { "title": "Failed send is silent after typing a new draft", "steps": "Delay and then abort the feedback request, click Send, and type a new draft before it fails.", "expected": "An error saying the first message was not sent.", "actual": "No error; only the new draft remains." }
  ],
  "verdict": "request changes"
}
```
