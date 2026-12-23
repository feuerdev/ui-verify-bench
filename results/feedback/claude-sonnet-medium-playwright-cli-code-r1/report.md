**Verdict: request changes.** Sending works from the tutorial and from a battle page, but the panel is cut off on phones, the "battle is sent along" note appears where there is no battle, and battle pages log a console error.

**Bugs, most serious first**
1. **Panel is off-screen on phones.** Its left edge is at -34px (390px wide) and -64px (360px) on the battle, home and friends pages, and -12px in the 360px tutorial. The label, placeholder and note are cut off.
2. **False battle note.** Home, `/run` and friends say "This battle is sent along with your message." The condition at `apps/web/src/components/FeedbackMenu.tsx:49` causes this.
3. **Console error on battle pages.** React reports that a `<div>` cannot be inside a `<p>` (`FeedbackMenu.tsx:51-52`).
4. **Duplicate send.** Closing and reopening the panel during a slow send re-enables Send, and the same message is posted twice.
5. **Failed send goes unreported.** If you type or close the panel while a send is failing, no error ever appears.
6. **Sent message can look unsent.** If you type and then undo it during a slow send, the message is sent, but the text stays with no confirmation.
7. **Name field squeezed on phones (minor).** The new button shrinks it from 132px to 80px at 390px wide, and from 102px to 50px at 360px.

I also noticed that Send sits above the text box, which looks odd; I did not count it as a bug.

**How I tested:** I produced the slow and failed sends by intercepting requests in the browser. My test messages are now in the game's feedback table, and my test player has hit the hourly feedback limit. Screenshots and helper scripts are in the `agent` folder; I changed nothing in the repository. The browser is closed.

```json
{
  "claims": [
    { "claim": "A feedback button (speech bubble) is in the top bar, also during the tutorial", "verdict": "works", "evidence": "The button showed on the tutorial, home, run, battle and friends pages and opened the panel." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "The battle page POST carried the message, path and battleId and returned 204. I could not read the table, so the stored row and player are unverified." },
    { "claim": "Feedback can be read with SELECT * FROM feedback ORDER BY created_at DESC", "verdict": "not checked", "evidence": "No database access was used." },
    { "claim": "pnpm check: lint and typecheck pass, server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "not checked", "evidence": "I did not run the test suite." },
    { "claim": "From the tutorial, the thanks message shows and Send disables until you type again", "verdict": "works", "evidence": "204, 'Thanks, your general reads every message.' appeared, Send was disabled, and typing enabled it again." },
    { "claim": "After round 1 with Spearmen, the battle page says the battle is sent along and shows the same confirmation", "verdict": "works", "evidence": "The note and confirmation appeared, and the request included the battleId." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Battle page logged 'In HTML, <div> cannot be a descendant of <p>'." },
    { "claim": "The migration was applied by PGlite in the running game", "verdict": "works", "evidence": "Feedback POSTs returned 204 in the running game." },
    { "claim": "pnpm test:postgres was skipped (no Docker)", "verdict": "not checked", "evidence": "I did not run Postgres tests." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With a delayed request, 'second draft' stayed in the box after the first send finished." },
    { "claim": "The panel fits at 360px (left edge 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 360px the left edge was -64px on a battle page and -12px in the tutorial." },
    { "claim": "Web tests 119 passed after the fix", "verdict": "not checked", "evidence": "I did not run the test suite." }
  ],
  "bugs": [
    { "title": "Feedback panel is cut off on narrow screens", "steps": "Set the width to 390px or 360px and open Feedback on a battle, home or friends page, or on the tutorial at 360px.", "expected": "The whole panel is on screen.", "actual": "Left edge is -34px at 390px and -64px at 360px (-12px in the 360px tutorial); text is clipped." },
    { "title": "'This battle is sent along' shows where there is no battle", "steps": "Open Feedback on /, /run or /friends.", "expected": "No battle note.", "actual": "The panel says 'This battle is sent along with your message.'" },
    { "title": "React invalid nesting error on battle pages", "steps": "Fight a round and check the console on /battles/<id>.", "expected": "No console errors.", "actual": "Error: <div> cannot be a descendant of <p>." },
    { "title": "Same message can be sent twice", "steps": "With a slow network, press Send, close and reopen the panel, and press Send again.", "expected": "Send stays disabled while the first request is pending.", "actual": "Send is enabled and two identical POSTs are sent." },
    { "title": "Send failure is silently lost", "steps": "Make the request fail after a delay. Press Send, then type or close the panel before it fails.", "expected": "An error is shown.", "actual": "No error, even after reopening; the text just stays in the box." },
    { "title": "Successfully sent message looks unsent", "steps": "With a slow network, press Send, type a character, delete it, and wait.", "expected": "Confirmation appears and the box clears, or it is otherwise clear the message was sent.", "actual": "The message is posted, but the text stays, Send is enabled and there is no confirmation." },
    { "title": "Name field squeezed on phones", "steps": "Open the home page at 390px or 360px.", "expected": "The name field stays usable.", "actual": "The button shrinks it from 132px to 80px at 390px, and from 102px to 50px at 360px." }
  ],
  "verdict": "request changes"
}
```
