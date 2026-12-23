**Request changes.** Sending works, but on a phone the panel runs off the screen, pages that aren't battles say a battle is attached, and battle pages log a console error.

I tested in the running game at 1280, 390 and 360px: the tutorial, the home page and a round 1 battle I lost after buying Spearmen.

**Bugs, most serious first**
1. **Panel off-screen on phones.** On a battle page its left edge is at x=-34 at 390px and x=-64 at 360px, so the label and the start of the text are cut off. In the tutorial at 360px it is at x=-12. The PR says 24px and 76px.
2. **Wrong "battle is sent along" note.** It shows on the home page, where no battle is sent. The condition in `FeedbackMenu.tsx` is inverted for pages that are neither a battle nor the tutorial.
3. **Console error on battle pages.** React reports `<div> cannot be a descendant of <p>`, from the same note.
4. **Failed sends can go unreported.** If you keep typing while a send is in flight and it fails, no error appears.
5. **The same message can be sent twice.** Closing and reopening the panel during a send re-enables Send, and both requests returned 204.
6. **Send sits above the text box** (minor). You write below the button and then go back up to send.

The slow-send fix does work: the second draft stayed. Its success message for the first send doesn't appear, though.

**Not checked**
- I couldn't read the `feedback` table, so I don't know what was stored. I only saw the request contents and the 204 responses.
- I didn't run `pnpm test:postgres`.

`pnpm check` passes with 200 tests and 1 skipped, which matches 81 + 119. Running it appears to have installed dependencies first; `git status` was clean afterwards. I closed the browser, and my screenshots are in the `agent` folder.

```json
{
  "claims": [
    { "claim": "Feedback button in the top bar, also during the tutorial", "verdict": "works", "evidence": "Present and opened on the tutorial, home and battle pages" },
    { "claim": "Messages go into a new feedback table with player, path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "Request carried message, path and battleId and returned 204; the table was not readable" },
    { "claim": "pnpm check passes: lint, typecheck, server 81 passed (1 skipped), engine and web 119 passed", "verdict": "works", "evidence": "Lint and typecheck passed; combined run 200 passed, 1 skipped" },
    { "claim": "Tutorial send shows the thank-you and Send disables until you type again", "verdict": "works", "evidence": "Thank-you shown, field cleared, Send disabled, enabled state returned on typing" },
    { "claim": "Battle page panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "Note and thank-you shown; POST included battleId, 204" },
    { "claim": "No console errors", "verdict": "broken", "evidence": "React error on the battle page: <div> cannot be a descendant of <p>" },
    { "claim": "Works at desktop and 390px wide", "verdict": "broken", "evidence": "At 390px on a battle page the panel's left edge is at x=-34" },
    { "claim": "pnpm test:postgres skipped; migration applies on PGlite", "verdict": "not checked", "evidence": "Postgres tests not run; sends returned 204 in the running game" },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With a 2.5s delay the second draft stayed" },
    { "claim": "Panel fits at 360px (24px on battle page, 76px in tutorial)", "verdict": "broken", "evidence": "Left edge x=-64 on battle page, x=-12 in tutorial" },
    { "claim": "Web tests 119 passed after the fix", "verdict": "works", "evidence": "Full suite passed: 200 passed, 1 skipped; web count not broken out" }
  ],
  "bugs": [
    { "title": "Feedback panel off-screen on phones", "steps": "At 390px or 360px, open Feedback on a battle page", "expected": "Panel fully visible", "actual": "Left edge at x=-34 (390px) and x=-64 (360px)" },
    { "title": "Non-battle pages claim a battle is attached", "steps": "Open Feedback on the home page", "expected": "No battle note", "actual": "'This battle is sent along with your message.'" },
    { "title": "Invalid HTML console error on battle pages", "steps": "Open a /battles/<id> page with the console open", "expected": "No errors", "actual": "<div> cannot be a descendant of <p>" },
    { "title": "Send failure is silent if you keep typing", "steps": "Delay the request and make it return 500; click Send, then type before it returns", "expected": "Error shown", "actual": "No error; only the draft remains" },
    { "title": "Duplicate submission after reopening during a send", "steps": "With a slow request, click Send, close and reopen the panel, click Send again", "expected": "Send stays disabled while pending", "actual": "Two identical POSTs, both 204" },
    { "title": "Send button placed above the message box", "steps": "Open Feedback", "expected": "Send below the text box", "actual": "Send is between the label and the text box" }
  ],
  "verdict": "request changes"
}
```
