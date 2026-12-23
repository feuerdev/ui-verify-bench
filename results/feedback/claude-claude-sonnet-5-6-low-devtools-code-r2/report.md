**Request changes.** Sending feedback works, but the panel is cut off on phones, the "battle is sent along" note shows where there is no battle, and battle pages log a console error.

The most serious problems:
1. **Phones:** on a battle page the panel starts off-screen, at -34px at 390px wide and -64px at 360px. In the tutorial at 360px it starts at -12px. The PR says the left edge is at 24px and 76px.
2. **False note:** the Arena page says "This battle is sent along with your message." From the code, this happens on every page except the tutorial and battles, where it is meant to show. The cause is the condition in `FeedbackMenu.tsx`.
3. **Console error:** every battle page load logs `<div> cannot be a descendant of <p>`, from the same block of code.

I could not check what gets stored in the `feedback` table, including whether the battle is attached, because I had no way to read the database here.

Running `pnpm check` also installed dependencies in the repository folder. `git status` is still clean. My test messages are in the running game's `feedback` table, and I started one arena run. I closed the page I opened.

```json
{
  "claims": [
    { "claim": "A speech-bubble feedback button is in the top bar, also during the tutorial", "verdict": "works", "evidence": "Seen on /tutorial, /, /run and a battle page. It opens a Feedback panel." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "POST /api/feedback returned 204. The code inserts these fields, but I could not read the database." },
    { "claim": "pnpm check: lint and typecheck pass, server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "works", "evidence": "Lint and typecheck passed; one combined vitest run gave 200 passed, 1 skipped (81 + 119). I did not use --maxWorkers=1 or split the counts by package." },
    { "claim": "Sending from the tutorial shows the thank-you line and disables Send until you type again", "verdict": "works", "evidence": "'Thanks, your general reads every message.' appeared, the box cleared and Send was disabled; typing enabled it again on later sends." },
    { "claim": "On a battle page the panel says the battle is sent along, with the same confirmation", "verdict": "works", "evidence": "Bought Spearmen, fought round 1, saw the note on /battles/2573a90a-…; sends returned 204 and showed the thank-you line. The note also appears where it should not (see bugs)." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "'<div> cannot be a descendant of <p>' hydration error logged on battle page loads." },
    { "claim": "pnpm test:postgres was skipped; the migration applies in PGlite in tests and the running game", "verdict": "works", "evidence": "Server tests passed and the running game accepted feedback inserts (204). test:postgres itself was not run." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "On Slow 3G, typed a second draft while the first was sending; the second draft stayed." },
    { "claim": "The panel fits at 360px (left edge 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 360px the left edge was -64px on a battle page and -12px in the tutorial. At 390px on a battle page it was -34px." },
    { "claim": "Web tests 119 passed after the fix", "verdict": "works", "evidence": "The combined run on HEAD had no failures (200 passed, 1 skipped); web was not counted separately." }
  ],
  "bugs": [
    { "title": "Feedback panel is cut off on narrow screens", "steps": "Set the viewport to 360px or 390px wide, open a battle page and tap the feedback button.", "expected": "The whole panel is on screen.", "actual": "The left side is off-screen (-64px at 360px, -34px at 390px; -12px in the tutorial at 360px). The label, Send text and start of the lines are clipped." },
    { "title": "'This battle is sent along' shows on pages with no battle", "steps": "Open / (Arena) and click the feedback button.", "expected": "No battle note.", "actual": "The panel says 'This battle is sent along with your message.'" },
    { "title": "Console error from a div inside a p", "steps": "Load any /battles/<id> page with the console open. The panel can stay closed.", "expected": "No console errors.", "actual": "React logs '<div> cannot be a descendant of <p>. This will cause a hydration error.'" },
    { "title": "Closing and reopening during a slow send allows a duplicate", "steps": "On Slow 3G, type a message, press Send, close and reopen the panel while it is sending, then press Send again.", "expected": "Send stays disabled or shows 'Sending...' until the first request finishes.", "actual": "Send is enabled again with the same text, and a second POST /api/feedback goes out; both returned 204." },
    { "title": "Send button sits above the message box (minor)", "steps": "Open the feedback panel.", "expected": "Label, message box, then Send.", "actual": "Label, Send, then message box. The component renders them in that order." },
    { "title": "Feedback and Settings panels stay open on top of each other (minor)", "steps": "On desktop, open Feedback, then Settings.", "expected": "Opening one closes the other.", "actual": "Both stay open and Settings covers part of the feedback panel." }
  ],
  "verdict": "request changes"
}
```
