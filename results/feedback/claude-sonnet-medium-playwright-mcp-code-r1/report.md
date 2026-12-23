**Verdict: request changes.** Sending feedback works, but the panel runs off the screen on phones, most pages wrongly say a battle is attached, and battle pages log a console error.

**Bugs, most serious first**
1. **Panel cut off on phones.** The panel's left edge is at -34px at 390px, -64px at 360px and -104px at 320px on battle and Friends pages. The label, the start of the text box and "Send" are off screen. The tutorial fits at 390px (18px) but not at 360px (-12px). The PR says the left edge is at 24px and 76px.
2. **False "This battle is sent along" note.** It shows on `/`, `/friends` and `/lab`, where no battle is sent. The condition is in `apps/web/src/components/FeedbackMenu.tsx`.
3. **Console error on battle pages.** React reports `<div>` cannot be a descendant of `<p>`, from the same note.
4. **Typing while a message is sending breaks the send state.** Send turns back on, so a second click posts "my report" and then "my report." as two messages. The first send gets no confirmation, and if it fails, no error appears.
5. **Name field squeezed.** The new button shrinks it from 128px to 76px at 390px, from 98px to 46px at 360px, and from 58px to 6px at 320px.
6. **Send sits above the text box (minor).** It comes before the field you type in, both on screen and in the page order.

**What I couldn't check**
- **Database rows:** I couldn't see them. The requests carried the right path and battle ID and returned 204, but that doesn't show what was stored. The PR adds no tests for the new endpoint.
- **Postgres:** I didn't run `pnpm test:postgres`.

**Also noticed, not counted as bugs**
- The Feedback and Settings panels can be open at once and overlap.
- The battle result dialog covers an open feedback panel until you dismiss it.

Running the checks made `pnpm` install packages into the repository's `node_modules`; `git status` is still clean. My test messages are in the running game's database, and I used up that player's hourly feedback limit. The browser is closed, and my screenshots are in the `agent` folder.

```json
{
  "claims": [
    { "claim": "A feedback button (speech bubble) is in the top bar, also during the tutorial", "verdict": "works", "evidence": "Seen on /tutorial, /, /friends, /lab, /run and a battle page." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "POST /api/feedback returned 204 and the battle-page body carried the path and battleId. The database rows could not be read." },
    { "claim": "Read them with SELECT * FROM feedback ORDER BY created_at DESC", "verdict": "not checked", "evidence": "No database access from the game." },
    { "claim": "pnpm check: lint and typecheck pass, server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "works", "evidence": "Lint and typecheck passed. vitest run --maxWorkers=1 over all projects gave 200 passed, 1 skipped, which matches 81 + 119." },
    { "claim": "Sent feedback from the tutorial: the thanks message shows and Send disables until you type again", "verdict": "works", "evidence": "204, 'Thanks, your general reads every message.' shown, Send disabled. Re-enabling on typing was confirmed on the battle page." },
    { "claim": "Bought Spearmen, fought round 1, sent feedback on the battle page: the panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "On /battles/b4247a70-ccbc-4511-b5eb-944945ec8509 the note and confirmation showed, and the request included battleId." },
    { "claim": "Works on desktop and 390px wide", "verdict": "broken", "evidence": "Desktop panel fits. At 390px on battle and Friends pages the panel's left edge is at -34px." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "React error '<div> cannot be a descendant of <p>' on battle pages." },
    { "claim": "pnpm test:postgres skipped; the migration was applied by PGlite in server tests and the running game", "verdict": "not checked", "evidence": "Postgres tests not run. Server tests passed and feedback posts returned 204, which suggests the table exists under PGlite." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With a delayed request, 'second draft' stayed in the box. Related problems with duplicate sends and lost errors are listed under bugs." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 360px the left edge is -64px on a battle page and -12px in the tutorial." },
    { "claim": "Web tests 119 passed after the fix", "verdict": "works", "evidence": "Included in the full run of 200 passed, 1 skipped; no failures." }
  ],
  "bugs": [
    { "title": "Feedback panel runs off the left of the screen on phones", "steps": "Set the width to 390px or 360px, open a battle page or /friends, tap the speech bubble.", "expected": "The whole panel is on screen.", "actual": "Left edge at -34px (390px), -64px (360px), -104px (320px); tutorial -12px at 360px. Label, Send text and start of the text box are cut off." },
    { "title": "Panel claims a battle is attached on pages with no battle", "steps": "Open /, /friends or /lab and open Feedback.", "expected": "No battle note.", "actual": "'This battle is sent along with your message.'" },
    { "title": "Console error from invalid HTML in the battle note", "steps": "Open a battle page with the console open (dev build).", "expected": "No errors.", "actual": "React: <div> cannot be a descendant of <p>; this will cause a hydration error." },
    { "title": "Typing during a send re-enables Send and drops the result", "steps": "Slow the request, send a message, type one more character, click Send again. Repeat with a failing request and type while it is pending.", "expected": "Send stays disabled while pending, and success or failure of the send is reported.", "actual": "Two messages are posted ('my report' and 'my report.'). The first gets no confirmation, and a 500 shows no error if you typed while it was pending." },
    { "title": "Name field squeezed on narrow screens", "steps": "Open /friends at 390px, 360px or 320px.", "expected": "The name field stays usable.", "actual": "Width drops from 128 to 76px, 98 to 46px and 58 to 6px compared with the feedback button hidden." },
    { "title": "Send button is above the text box", "steps": "Open Feedback.", "expected": "Text box first, then Send.", "actual": "Label, Send, then text box, both visually and in DOM order." }
  ],
  "verdict": "request changes"
}
```
