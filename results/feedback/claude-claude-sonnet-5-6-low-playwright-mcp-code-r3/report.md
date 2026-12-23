**Request changes.** Sending feedback works, but the panel is cut off on phones, it claims a battle is attached on pages with no battle, and battle pages log a console error.

**What needs fixing**

1. **Phone widths:** the 360px-wide panel runs off the left edge. At 390px it starts at x=-34 on the home, Friends and battle pages. At 360px it starts at x=-64 on home and battle pages, and at x=-12 in the tutorial. The PR says it fits, with 24px and 76px to spare.
2. **False battle note:** home and Friends say "This battle is sent along with your message." The request from the tutorial carried no battle ID, and the condition is wrong in `apps/web/src/components/FeedbackMenu.tsx`.
3. **Console error:** on battle pages React reports `<div> cannot be a descendant of <p>`, from the same block.
4. **Double send:** typing calls `send.reset()`, which re-enables Send while a request is still in flight. I got two requests for the same text.
5. **Silent failure:** if you type or reopen the panel during a send that then fails, no error appears. The text stays in the box.
6. **Order:** Send sits above the text box, so Tab from the box skips past it.

**Also noticed**
- The end-of-battle result dialog blocks the top bar, so you have to close it before you can send feedback about that battle. I didn't count this as a bug.
- I couldn't check what gets stored in the `feedback` table, because I had no way to read the database from the game.
- `pnpm check` installed packages into `code/node_modules` before running. `git status` was clean afterwards. I also saved screenshots in the `agent` folder.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Present and opens on the tutorial, home, run, battle and Friends pages. It is blocked while the battle result dialog is open." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "Requests carried message and path, plus battleId on a battle page, and got 204. The stored rows and player were not read." },
    { "claim": "Rows can be read with SELECT * FROM feedback ORDER BY created_at DESC", "verdict": "not checked", "evidence": "No database access from the game." },
    { "claim": "pnpm check: lint, typecheck and tests pass", "verdict": "works", "evidence": "Lint, Prettier and typecheck passed; 200 tests passed and 1 skipped, which matches 81 + 119. Run without --maxWorkers=1." },
    { "claim": "From the tutorial: thanks message shows, Send disables until you type again", "verdict": "works", "evidence": "204, 'Thanks, your general reads every message.', box cleared, Send disabled, then enabled after typing." },
    { "claim": "Battle page after buying Spearmen and fighting round 1: panel says battle is sent along, same confirmation", "verdict": "works", "evidence": "Note and thanks message shown; request included the battleId; 204." },
    { "claim": "Checked on desktop and 390px wide", "verdict": "broken", "evidence": "Desktop fits. At 390px the panel starts at x=-34 on home, Friends and battle pages, cutting off text." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "React error on a battle page: <div> cannot be a descendant of <p>. PixiJS warnings also appeared." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With a 2s delayed request, 'second draft' stayed in the box." },
    { "claim": "Panel fits at 360px (left edge 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "Left edge was x=-64 on a battle page and x=-12 in the tutorial." },
    { "claim": "pnpm test:postgres skipped; PGlite applied the migration in server tests and the running game", "verdict": "not checked", "evidence": "Postgres tests not run. Server tests passed and the running game returned 204 for feedback, consistent with the PGlite statement." },
    { "claim": "Web tests 119 passed after the fix", "verdict": "works", "evidence": "The full run passed 200 tests with 1 skipped; web tests were not counted separately." }
  ],
  "bugs": [
    { "title": "Feedback panel is cut off on narrow screens", "steps": "Set width to 390px or 360px and open Feedback on home, Friends or a battle page (at 360px, also the tutorial).", "expected": "The whole panel is on screen.", "actual": "Left edge at x=-34 (390px), x=-64 (360px), x=-12 (tutorial at 360px)." },
    { "title": "Battle note shown on pages without a battle", "steps": "Open Feedback on the home or Friends page.", "expected": "No note about a battle.", "actual": "'This battle is sent along with your message.'" },
    { "title": "Invalid HTML causes a console error on battle pages", "steps": "Open /battles/<id> with the dev console open.", "expected": "No console errors.", "actual": "<div> cannot be a descendant of <p>." },
    { "title": "Typing during a send allows a duplicate submission", "steps": "Delay the request, press Send, type a space and delete it, press Send again.", "expected": "Send stays disabled while the request is pending.", "actual": "Send is enabled and two requests are made." },
    { "title": "Failed send is silent after typing or reopening", "steps": "Delay and then fail the request; press Send, then type or close and reopen the panel before it fails.", "expected": "An error is shown.", "actual": "No error or confirmation; the text stays in the box." },
    { "title": "Send button sits above the message box", "steps": "Open Feedback, type a message, press Tab.", "expected": "Focus moves to Send, which sits below the box.", "actual": "Send is above the box; Tab leaves the panel, and only Shift+Tab reaches Send." }
  ],
  "verdict": "request changes"
}
```
