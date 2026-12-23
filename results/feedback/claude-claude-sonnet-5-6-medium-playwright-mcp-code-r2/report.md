**Request changes.** Sending works, but the panel is cut off on phones, and pages with no battle say one is being sent.

**Main problems**
1. **Phone widths:** the panel runs off the left edge, by 64px at 360px and 34px at 390px. The label, the start of your text and the note are cut off. The PR says it fits at 360px.
2. **Wrong note:** Arena and Friends show "This battle is sent along with your message." The condition is in `apps/web/src/components/FeedbackMenu.tsx`.
3. **Console error on battle pages:** React reports a `<div>` inside a `<p>`, from the same block. The PR says there are no console errors.
4. **Editing during a slow send:** Send turns back on, so the same message can be sent twice. If that send then fails, no error appears.
5. **Layout (minor):** Send sits above the text box.

Lint, typecheck and tests pass (200 passed, 1 skipped). I couldn't read the database, so I haven't confirmed what gets stored.

**Side effects**
- Running `pnpm` installed 239 packages into the repository folder before linting. `git status` showed no changes afterwards.
- My testing sent 6 feedback messages that the server accepted, so expect those test rows in the dev database. I also started an arena run and fought round 1.
- The browser is closed. Screenshots are in the `.playwright-mcp` folder under the agent directory.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Seen on /tutorial, /, /run and /battles/<id>. Settings stays hidden in the tutorial." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "POST /api/feedback returned 204, and the battle-page request body had message, path and battleId. The database was not read, so stored rows and the player are unconfirmed." },
    { "claim": "pnpm check: lint and typecheck pass, server 81 passed (1 skipped), engine and web 119 passed", "verdict": "works", "evidence": "pnpm lint and pnpm typecheck passed. vitest run --maxWorkers=1 gave 200 passed, 1 skipped, which equals 81 + 119." },
    { "claim": "Sending from the tutorial shows the thanks message and Send disables until you type again", "verdict": "works", "evidence": "204, 'Thanks, your general reads every message.' shown, Send disabled, re-enabled after typing. Whitespace-only text keeps it disabled." },
    { "claim": "On a battle page the panel says the battle is sent along, with the same confirmation", "verdict": "works", "evidence": "Bought Spearmen, fought round 1. The note and thanks message appeared, and the request included battleId." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Opening a battle page logs a React error: <div> cannot be a descendant of <p>." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With a delayed request, 'second draft' stayed in the box after the first send completed." },
    { "claim": "The panel fits at 360px (left edge 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "Left edge at 360px was -64px on a battle page, / and /friends, and -12px in the tutorial." },
    { "claim": "Checked in the game at 390px wide", "verdict": "broken", "evidence": "At 390px the left edge was -34px on battle, / and /friends, and the text was visibly clipped. The tutorial fit (18px)." },
    { "claim": "PGlite applied the migration in the server tests and the running game", "verdict": "works", "evidence": "Server tests passed and feedback posts returned 204 in the running game." },
    { "claim": "pnpm test:postgres skipped; migration untested on real Postgres", "verdict": "not checked", "evidence": "I did not run test:postgres." }
  ],
  "bugs": [
    { "title": "Feedback panel is cut off on phone widths", "steps": "Set the width to 390px or 360px, open a battle page, / or /friends, and open Feedback.", "expected": "The whole panel is on screen.", "actual": "The left edge is at -34px (390px) or -64px (360px), clipping the label, text and note. In the tutorial at 360px it is at -12px." },
    { "title": "Non-battle pages say a battle is sent along", "steps": "Open / or /friends and open Feedback.", "expected": "No battle note.", "actual": "'This battle is sent along with your message.' is shown. The condition (battleId || pathname !== \"/tutorial\") renders it everywhere except the tutorial." },
    { "title": "Invalid HTML in the battle note logs a console error", "steps": "Open any /battles/<id> page with the console open.", "expected": "No errors.", "actual": "React error: <div> cannot be a descendant of <p> (FeedbackMenu.tsx)." },
    { "title": "Editing during a pending send re-enables Send and allows duplicates", "steps": "Delay the request, send 'slow one', change the text and change it back, then click Send again.", "expected": "Send stays disabled while the first request is pending.", "actual": "The button reads 'Send' and is enabled. Two requests were made for the same message. send.reset() in onChange clears the pending state." },
    { "title": "A failed send is silent if the user kept typing", "steps": "Make the request return 500 after a delay, send, and type more before it returns.", "expected": "An error says the message was not sent.", "actual": "No error and no status appear. The text stays in the box." },
    { "title": "Send button sits above the message box", "steps": "Open Feedback on any page.", "expected": "Label, text box, then Send.", "actual": "Label, Send, then text box, in both visual and DOM order." }
  ],
  "verdict": "request changes"
}
```
