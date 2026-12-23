**Request changes.** Sending feedback works, but the panel is cut off on phones, battle pages log a console error, and most other pages wrongly say a battle is attached.

1. **Panel cut off on narrow screens.** It is a fixed 360px wide (`.feedback-panel` in `layout.css`). Its left edge sits at -34px at 390px and -64px at 360px, both on the arena and on a battle page. In the tutorial it fits at 390px but sits at -12px at 360px. This contradicts the PR's 24px and 76px figures.
2. **Wrong note outside battles.** The arena page says "This battle is sent along with your message." The condition at `FeedbackMenu.tsx:46` shows it on every page except the tutorial.
3. **Console error on battle pages.** React logs `In HTML, <div> cannot be a descendant of <p>`, caused by the `<div>` at `FeedbackMenu.tsx:49`.
4. **Send sits above the message box.** You type, then have to go back up to send, and Tab from the box skips past Send.

Smaller point, not counted as a bug: the Feedback and Settings panels can be open at once, and Settings covers part of the feedback panel.

I couldn't read the `feedback` table, so the stored rows are unchecked. I saw only the request contents and the 204 responses.

I edited no tracked files, and `git status` was clean afterwards. Running the checks did make pnpm install dependencies (239 packages) in the code folder. In the game I created one run, fought one battle and sent a few test messages.

```json
{
  "claims": [
    { "claim": "A speech bubble feedback button is in the top bar, also during the tutorial", "verdict": "works", "evidence": "Seen and opened in the tutorial, on the arena and on a battle page." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "POSTs returned 204 with path /tutorial, and with path and battleId on a battle page. The stored rows and player id could not be read." },
    { "claim": "Rows can be read with SELECT * FROM feedback ORDER BY created_at DESC", "verdict": "not checked", "evidence": "No database access." },
    { "claim": "pnpm check: lint and typecheck pass, server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "works", "evidence": "Lint and typecheck passed. vitest run --maxWorkers=1 gave 200 passed, 1 skipped, which equals 81 + 119." },
    { "claim": "Sending from the tutorial shows the thanks message and disables Send until you type again", "verdict": "works", "evidence": "Message shown, box cleared, Send disabled; typing enabled it again and removed the thanks. Whitespace only stays disabled." },
    { "claim": "On a battle page the panel says the battle is sent along, with the same confirmation", "verdict": "works", "evidence": "Bought Spearmen, fought round 1, sent on /battles/9dd0edd2-…: note shown, 204, thanks shown." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "On a battle page: 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.'" },
    { "claim": "pnpm test:postgres was skipped", "verdict": "not checked", "evidence": "I did not run it." },
    { "claim": "The migration is a plain CREATE TABLE plus two foreign keys, applied by PGlite in tests and the running game", "verdict": "works", "evidence": "The SQL matches that description, server tests passed and feedback POSTs returned 204 in the game." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With the request delayed 1.5s, 'second draft' stayed after 'first' was sent." },
    { "claim": "The panel fits at 360px (left edge 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "Left edge was -64px on a battle page and -12px in the tutorial." }
  ],
  "bugs": [
    { "title": "Feedback panel is cut off on the left on phones", "steps": "Set the width to 390px or 360px and open Feedback on the arena or a battle page (also the tutorial at 360px).", "expected": "The whole panel is on screen.", "actual": "Left edge at -34px (390px) and -64px (360px); -12px in the tutorial at 360px. The label, Send text and start of the message are clipped." },
    { "title": "Non-battle pages say a battle is sent along", "steps": "Open Feedback on the arena page (/).", "expected": "No battle note.", "actual": "Shows 'This battle is sent along with your message.'" },
    { "title": "Console error from invalid HTML on battle pages", "steps": "Load or reload /battles/<id> with the console open.", "expected": "No errors.", "actual": "React error: <div> cannot be a descendant of <p>." },
    { "title": "Send button is above the message box", "steps": "Open Feedback, type a message, press Tab.", "expected": "Send follows the message box, both visually and in tab order.", "actual": "Send is above the box, and Tab moves past it to the page (Skip tutorial link in the tutorial)." }
  ],
  "verdict": "request changes"
}
```
