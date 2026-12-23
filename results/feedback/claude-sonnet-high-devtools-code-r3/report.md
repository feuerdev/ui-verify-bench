**Request changes.** Sending feedback works, but the panel is cut off on phones, it claims to send a battle when there isn't one, and the battle page logs a console error.

**Bugs, most serious first**
1. **Panel runs off the screen on narrow widths.** On a battle page its left edge is at -34px at 390px wide and -64px at 360px, cutting off the label, Send and the text box. In the tutorial at 360px it is at -12px. The PR says 24px and 76px. `.feedback-panel` is a fixed `width: 360px` (`apps/web/src/styles/layout.css`).
2. **False "This battle is sent along with your message."** It shows on the home page, where there is no battle. The condition at `apps/web/src/components/FeedbackMenu.tsx:47` only excludes the tutorial.
3. **Console error on battle pages:** a `<div>` inside a `<p>`, from the same block.
4. **Duplicate sends.** Closing and reopening the panel during a slow send re-enables Send, and a second click posts the same message again.
5. **Lost send errors.** If you type while a send is in flight and it then fails, no error appears. Bugs 4 and 5 both come from `send.reset()` discarding the pending state.
6. **Send sits above the text box.** Tabbing forward from the text box skips it.
7. **Name field squeezed on phones.** At 390px it shrinks from 128px to 76px, clipping "Your name".

**Not checked**
- **`pnpm check` and the test counts:** the code folder has no installed dependencies, and installing them would have changed it.
- **Postgres migration:** I did not run it.
- **Stored rows:** I could not query the database. I saw the requests and their 204 responses only.

**Also seen (not counted as bugs)**
- The Feedback and Settings panels can be open at once and overlap.
- At 360px the battle result dialog covers the top bar, so feedback can't be opened until it is dismissed. Choosing "Prepare round 2" leaves the battle page, so later feedback won't include that battle.

I closed the pages I opened and changed no files. In the game I started a run, played round 1 (a defeat) and sent several test messages, so the `feedback` table now holds test rows.

```json
{
  "claims": [
    { "claim": "A feedback button (speech bubble) is in the top bar, also during the tutorial", "verdict": "works", "evidence": "Seen on /tutorial, /, /run and /battles/<id>; the panel opens." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "POST /api/feedback returned 204. Request bodies carried path=/tutorial, and path plus battleId on the battle page. The database could not be queried, so stored rows and the player id were not seen." },
    { "claim": "pnpm check: lint and typecheck pass, server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "not checked", "evidence": "No node_modules in the code folder; installing would have modified it." },
    { "claim": "Sending from the tutorial shows 'Thanks, your general reads every message.' and Send disables until you type again", "verdict": "works", "evidence": "204, confirmation shown, Send disabled with the box empty, enabled again after typing (desktop and narrow)." },
    { "claim": "Bought Spearmen, fought round 1, sent feedback on /battles/<id>: the panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "Reproduced on /battles/44b6b1f7-...: note shown, request included battleId, 204 and confirmation. The same note also appears wrongly on the home page (see bugs)." },
    { "claim": "Works in the game at desktop and 390px wide", "verdict": "broken", "evidence": "At 390px on a battle page the panel's left edge is at -34px, cutting off the label, Send and text box. Desktop and the 390px tutorial fit." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "'In HTML, <div> cannot be a descendant of <p>' logged on the battle page, from FeedbackMenu." },
    { "claim": "pnpm test:postgres skipped; the migration is plain CREATE TABLE plus two foreign keys, and PGlite applied it in the server tests and the running game", "verdict": "not checked", "evidence": "The SQL in the diff is one CREATE TABLE and two foreign keys, and the running game accepted feedback with 204. Server tests and Postgres were not run." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With the app's feedback request delayed 3s in the page, a second draft typed during the send stayed in the box." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 360px the left edge measured -64px on the battle page and -12px in the tutorial." },
    { "claim": "Web tests 119 passed after the fix", "verdict": "not checked", "evidence": "Dependencies not installed; tests not run." }
  ],
  "bugs": [
    { "title": "Feedback panel is cut off on narrow screens", "steps": "Set the viewport to 360px or 390px wide, open a battle page and open Feedback. Or open Feedback in the tutorial at 360px.", "expected": "The whole panel is on screen.", "actual": "Left edge at -34px (390px, battle), -64px (360px, battle) and -12px (360px, tutorial)." },
    { "title": "Panel says a battle is sent when there is none", "steps": "Skip the tutorial and open Feedback on the home page.", "expected": "No battle note outside /battles/<id>.", "actual": "Shows 'This battle is sent along with your message.'" },
    { "title": "Console error: <div> inside <p>", "steps": "Open any /battles/<id> page with the console open.", "expected": "No console errors.", "actual": "React logs 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.'" },
    { "title": "Reopening the panel during a send allows a duplicate", "steps": "With the request delayed 3s: type a message, Send, close and reopen the panel, click Send again.", "expected": "Send stays disabled while the first request is pending.", "actual": "Send is enabled and the same message is posted twice." },
    { "title": "Send failure is hidden if you type while it is pending", "steps": "With the request delayed 3s and made to fail: type, Send, then type more before it fails.", "expected": "An error says the message was not sent.", "actual": "No error and no confirmation; the edited draft just stays in the box." },
    { "title": "Send button is above the message box", "steps": "Open Feedback, type a message, press Tab.", "expected": "Send is below the text box and next in tab order.", "actual": "Send is above the box; Tab moves focus out of the panel (to 'Skip tutorial' in the tutorial)." },
    { "title": "Name field squeezed by the new button on phones", "steps": "View any non-tutorial page at 390px wide.", "expected": "The name field and its placeholder stay readable.", "actual": "The input shrinks from 128px to 76px (measured with and without the button) and 'Your name' is clipped." }
  ],
  "verdict": "request changes"
}
```
