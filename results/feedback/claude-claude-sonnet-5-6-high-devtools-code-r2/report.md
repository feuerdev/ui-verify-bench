**Request changes.** Sending feedback works from the tutorial and from a battle page, but the panel is cut off on phones. It also tells players a battle is attached on pages that have no battle.

**Fix before merging**
1. **Phones:** the panel runs off the left edge. At 360px its left edge is at -64px on a battle page and -12px in the tutorial, not the 24px and 76px the PR reports. At 390px it is at -34px on battle and Friends pages, though the tutorial fits.
2. **False notice:** "This battle is sent along with your message." shows on Arena and Friends. The cause is the condition in `apps/web/src/components/FeedbackMenu.tsx`, which only excludes the tutorial.
3. **Console error:** battle pages log `<div> cannot be a descendant of <p>` from the same note.
4. **Duplicate messages:** closing and reopening the panel during a send re-enables Send, and the same message can be sent twice.

**Smaller**
- Send sits above the message box, so pressing Tab after typing skips past it to Settings.
- At 360px the new button shrinks the name field from about 102px to 50px.
- The Feedback and Settings panels can be open together, overlapping.
- The battle result dialog covers the panel if the replay ends while you're typing. Your draft is kept.
- The PR adds no tests for the feedback endpoint.

**Not checked:** I never read the `feedback` table, so the stored rows (player, path, battle) are unconfirmed. I also didn't test the 10-per-hour limit.

**What I ran and left behind**
- I ran the Postgres tests the PR skipped, and they passed (82).
- I simulated the slow and failed sends with JavaScript injected into the page.
- Running the checks made `pnpm` install `node_modules` in the `code` folder; `git status` is clean.
- The game now has one Arena run (one loss) and 8 test feedback messages from me.
- I closed the page I opened.

```json
{
  "claims": [
    { "claim": "A feedback button (speech bubble) is in the top bar, also during the tutorial", "verdict": "works", "evidence": "Seen on the tutorial, Arena, Friends and battle pages; it opened the panel." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "POST /api/feedback returned 204, and on a battle page the request body carried path and battleId. The stored rows were not read." },
    { "claim": "Feedback can be read with SELECT * FROM feedback ORDER BY created_at DESC", "verdict": "not checked", "evidence": "No database access from the game; query not run." },
    { "claim": "pnpm check: lint and typecheck pass, server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "works", "evidence": "Ran lint, typecheck and the test groups separately: all passed, server 81 passed and 1 skipped with --maxWorkers=1, engine and web 119 passed." },
    { "claim": "Sending from the tutorial shows 'Thanks, your general reads every message.' and Send disables until you type again", "verdict": "works", "evidence": "Seen at 1280px and 390px; Send was disabled with an empty box afterwards and enabled on typing." },
    { "claim": "Bought Spearmen, fought round 1, sent feedback on the battle page: the panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "Repeated on /battles/a9772cbd-90b7-429d-9f57-de355932f95d at 1280px and 390px: note and confirmation shown, 204. At 390px the panel is partly off screen (see bugs)." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Every load of the battle page logged 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' from FeedbackMenu." },
    { "claim": "pnpm test:postgres was skipped (no Docker); the migration is plain CREATE TABLE plus two foreign keys", "verdict": "works", "evidence": "Docker is available here; pnpm test:postgres --maxWorkers=1 passed, 82 of 82. The SQL is one CREATE TABLE and two foreign keys." },
    { "claim": "PGlite applied the migration in the server tests and the running game", "verdict": "works", "evidence": "Server tests passed and feedback POSTs in the running game returned 204." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With a 3s delay added in the page, a second draft typed during the send stayed in the box. No confirmation appeared for the first message." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 360px the panel's left edge was -64px on a battle page and -12px in the tutorial." },
    { "claim": "Web tests 119 passed after the fix", "verdict": "works", "evidence": "The web and packages test run on the PR head had 119 passed." }
  ],
  "bugs": [
    { "title": "Feedback panel runs off the left edge on phones", "steps": "Set the viewport to 360px or 390px wide, open a battle page or Friends, tap the feedback button.", "expected": "The whole panel is on screen.", "actual": "Left edge at -64px (360px, battle), -34px (390px, battle and Friends), -12px (360px, tutorial). The label, start of the text and part of Send are cut off." },
    { "title": "Panel says a battle is attached when there is none", "steps": "Open Arena (/) or Friends and open the feedback panel.", "expected": "No battle notice outside /battles/<id>.", "actual": "'This battle is sent along with your message.' is shown." },
    { "title": "Invalid HTML in the battle note logs a console error", "steps": "Open any /battles/<id> page with the console open.", "expected": "No console errors.", "actual": "React error: <div> cannot be a descendant of <p>; hydration error warning." },
    { "title": "Closing and reopening during a send allows a duplicate", "steps": "With a slow connection (3s delay), send a message, close the panel, reopen it, press Send again.", "expected": "Send stays disabled with 'Sending...' until the first request finishes.", "actual": "Send is enabled with the same text, and a second identical request is sent." },
    { "title": "Send button is above the message box and skipped by Tab", "steps": "Open the panel, type a message, press Tab.", "expected": "Send follows the message box and receives focus.", "actual": "Send is above the box; focus jumps to Settings." },
    { "title": "New button squeezes the name field on narrow phones", "steps": "At 360px wide, look at the top bar on a battle page.", "expected": "The name field stays readable.", "actual": "It shrinks from about 102px to 50px and the placeholder reads 'Your n'." }
  ],
  "verdict": "request changes"
}
```
