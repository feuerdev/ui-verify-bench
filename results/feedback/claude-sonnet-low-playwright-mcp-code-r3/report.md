**Request changes.** Sending works from the tutorial, the arena and a battle page, but the panel is cut off on phones, and there are other bugs.

**Main problems**
1. **Cut off on phones:** on every non-tutorial page, the panel's left edge is at -64px at 360px wide and -34px at 390px. The labels and the start of the text are off screen. The PR says it fits at 360px.
2. **Wrong note:** arena, `/run` and Friends say "This battle is sent along with your message." with no battle there.
3. **Editing during a send:** typing while a message is in flight re-enables Send, so the same message can be posted twice. If that send then fails, no error appears.
4. **Console error on battle pages:** React reports `<div> cannot be a descendant of <p>`.
5. **Send sits above the message box:** this looks unintended.

**Other checks**
- `pnpm check` passed, with 200 tests passed and 1 skipped. That matches the PR's 81 + 119 total.
- I couldn't read the database, so I haven't confirmed what gets stored. I only saw the request and its 204 response.
- I didn't edit or commit anything. My screenshots are in the `agent` folder, and I closed the browser.

```json
{
  "claims": [
    { "claim": "Feedback button in the top bar, also during the tutorial", "verdict": "works", "evidence": "Speech bubble button seen and opened on /tutorial, /, /run, /friends and a battle page." },
    { "claim": "Messages go into a new feedback table with the player, path and battle", "verdict": "not checked", "evidence": "Requests carried message, path and (on a battle) battleId, and the battle send returned 204. The code inserts these plus the player ID. I did not query the database." },
    { "claim": "Read them with SELECT * FROM feedback ORDER BY created_at DESC", "verdict": "not checked", "evidence": "No database access used." },
    { "claim": "pnpm check: lint and typecheck pass, server 81 passed (1 skipped), engine and web 119 passed", "verdict": "works", "evidence": "pnpm check passed: lint, Prettier and typecheck clean, 200 tests passed and 1 skipped in one combined run. I did not confirm the per-package split." },
    { "claim": "Tutorial send shows the thanks message and Send disables until you type again", "verdict": "works", "evidence": "Thanks message shown, field cleared, Send disabled. Typing re-enabled it and hid the message." },
    { "claim": "Bought Spearmen, fought round 1, sent feedback on the battle page: panel says the battle is sent, same confirmation", "verdict": "works", "evidence": "On /battles/0064820e-… the request included battleId, returned 204, and both the note and the thanks message showed. The panel is clipped at 390px." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "React error on the battle page: <div> cannot be a descendant of <p>. The two ERR_FAILED errors in the log came from requests I aborted on purpose and are not counted." },
    { "claim": "Desktop and 390px wide work", "verdict": "broken", "evidence": "Desktop fits. At 390px the panel's left edge is at -34px on battle, /run and /friends." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With a delayed request, 'second draft' stayed in the field. The first send got no confirmation, and see the double-send bug." },
    { "claim": "The panel fits at 360px (left edge 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 360px the left edge is -64px on a battle page and -12px in the tutorial." },
    { "claim": "pnpm test:postgres skipped; the migration is applied by PGlite in server tests and the running game", "verdict": "not checked", "evidence": "I did not run Postgres. Server tests passed and feedback requests returned success in the running game." },
    { "claim": "Web tests 119 passed after the fix", "verdict": "works", "evidence": "The full test run passed (200 passed, 1 skipped). The web count was not separated out." }
  ],
  "bugs": [
    { "title": "Feedback panel is cut off on narrow screens", "steps": "Set the width to 360 or 390px, open any non-tutorial page (battle, /run, /friends) and open Feedback. In the tutorial, use 360px.", "expected": "The whole panel is on screen.", "actual": "Left edge at -64px (360) and -34px (390) on non-tutorial pages, and -12px in the tutorial at 360. The panel is 360px wide and anchored to the button, which has the settings gear to its right." },
    { "title": "'This battle is sent along' appears on pages with no battle", "steps": "Skip the tutorial and open Feedback on /, /run or /friends.", "expected": "No battle note.", "actual": "The note is shown. The condition in FeedbackMenu.tsx is (battleId || pathname !== \"/tutorial\"), and both branches print the same text." },
    { "title": "Editing during a send re-enables Send and allows a duplicate", "steps": "Delay /api/feedback by 2s, send 'dup test', type a character and delete it, then click Send again.", "expected": "Send stays disabled while the request is in flight.", "actual": "The button returned to an enabled 'Send' and two identical requests were posted. send.reset() in onChange clears the pending state." },
    { "title": "A failed send is silent if the user kept typing", "steps": "Make /api/feedback fail after 1s, send a message, then edit the text before it fails.", "expected": "An error says the message was not sent.", "actual": "No error or confirmation. Without the edit, 'The server did not answer. Check your connection.' appears." },
    { "title": "Invalid HTML causes a console error on battle pages", "steps": "Open Feedback on /battles/<id> and check the console.", "expected": "No console errors.", "actual": "React reports a <div> inside <p className=\"feedback-note\"> and warns of a hydration error." },
    { "title": "Send button is above the message field", "steps": "Open Feedback.", "expected": "Message field first, then Send.", "actual": "Order is heading, Send, textarea." }
  ],
  "verdict": "request changes"
}
```
