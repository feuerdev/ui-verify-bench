**Request changes.** The basic send works, but the panel is cut off on phones, and it says a battle is attached on pages that have no battle.

**What needs fixing**

1. **Phones:** at 390px the panel starts 34px off the left edge on the battle, home and Friends pages, and 64px off at 360px. The "Feedback" label and the start of each line are cut off. In the tutorial at 360px it starts at -12px. This contradicts the PR's "fits at 360px".
2. **Wrong notice:** home and Friends say "This battle is sent along with your message." The condition `battleId || pathname !== "/tutorial"` in `FeedbackMenu.tsx` is true on every page except the tutorial.
3. **Console error:** opening a battle page logs React's `<div> cannot be a descendant of <p>`, caused by the `<div>` inside the note.
4. **Typing during a send:** Send re-enables, and that send's result is never shown. With a mocked 500 response, no error appeared.
5. **Duplicate messages:** closing and reopening the panel during a slow send re-enables Send, and clicking it posted the same message twice.

**Smaller observations, not counted as bugs**
- The Send button sits above the text box, which looks odd.
- When a battle ends, the result dialog blocks the feedback button until you dismiss it.

**Not checked:** the database rows, `pnpm check`, the test counts and `pnpm test:postgres`. I only saw that the requests returned 204.

My testing left a few feedback messages and one arena run in the local game. It also left screenshots and small test scripts in the `agent` folder. I edited no code and closed the browser.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Button present and opens a panel on the tutorial, home, run and battle pages at 1280px. Phone layout is reported separately." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "The POST on a battle page carried message, path and the matching battleId and returned 204. The stored rows and the player column could not be inspected." },
    { "claim": "Sent from the tutorial: thanks message shows, Send disables until you type again", "verdict": "works", "evidence": "204, 'Thanks, your general reads every message.', Send disabled; typing 'x' enabled it, spaces only disabled it. Also sent at 390px." },
    { "claim": "Bought Spearmen, fought round 1, sent feedback on a battle page: panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "Same flow at 1280px: note shown, 204, confirmation shown, battleId in the request body." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Battle page logged React error: <div> cannot be a descendant of <p>, from FeedbackMenu's feedback-note." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With a 3s delayed request, 'second draft' stayed after the first send completed. Related problems are listed under bugs." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 360px the panel's left edge was -64px on the battle page and -12px in the tutorial. At 390px it was -34px on the battle page." },
    { "claim": "pnpm check passes: lint, typecheck, server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "PGlite applied the migration in the server tests and the running game", "verdict": "not checked", "evidence": "Feedback POSTs returned 204 in the running game, which suggests the table exists there. Server tests were not run." },
    { "claim": "pnpm test:postgres skipped (no Docker)", "verdict": "not checked", "evidence": "Not run." }
  ],
  "bugs": [
    { "title": "Feedback panel is cut off on phone widths", "steps": "Set the viewport to 390px or 360px, open a battle, home or Friends page, tap the speech bubble", "expected": "The whole panel is on screen", "actual": "Left edge at -34px (390px) and -64px (360px); label and text are clipped. Tutorial at 360px is at -12px." },
    { "title": "Panel says a battle is sent on pages with no battle", "steps": "Open / or /friends and open Feedback", "expected": "No battle note", "actual": "'This battle is sent along with your message.'" },
    { "title": "React invalid-nesting error on battle pages", "steps": "Open any /battles/<id> page with the console open", "expected": "No console errors", "actual": "'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.'" },
    { "title": "Typing during a send hides its result, including errors", "steps": "Delay POST /api/feedback and make it return 500 (mocked), click Send, type more before it returns", "expected": "Send stays in its pending state and the failure is shown", "actual": "Send re-enables immediately and no error appears after the failure; on success no confirmation appears" },
    { "title": "Reopening the panel during a send allows a duplicate", "steps": "Delay POST /api/feedback, click Send, close and reopen the panel, click Send again", "expected": "Send stays disabled while the first request is pending", "actual": "Send is enabled and two identical requests are posted" }
  ],
  "verdict": "request changes"
}
```
