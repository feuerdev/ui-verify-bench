I'm requesting changes. Sending feedback works on the tutorial and on battle pages, but I found three bugs.

**What works**
- **Tutorial:** sending showed "Thanks, your general reads every message.", the text box cleared and Send was disabled. Typing again turned Send back on. The request body was `{"message":"Tutorial feedback test","path":"/tutorial"}` and the server answered 204.
- **Battle page:** I bought Spearmen and fought round 1 on `/battles/4ba94c1c-…`. The panel showed "This battle is sent along with your message." Sending gave the same confirmation, and the request included `battleId` (204).
- **Slow send:** I delayed the request by 2.5s and typed a new draft while it was "Sending...". The second draft stayed in the box.

**Bugs**
1. **The panel doesn't fit on narrow screens.** It is a fixed 360px wide and opens leftward from the button.
   - On a battle page its left edge is at −34px at 390px wide and −64px at 360px. The "Feedback" label shows as "ck" and the Send button is cut off.
   - In the tutorial it is at −12px at 360px wide; the PR says 76px.
   - The PR's numbers (24px and 76px) don't match what I saw. Desktop (1280px) is fine. Screenshots are `~/bench-work/runs/feedback-claude-opus-medium-playwright-mcp-code-r2/agent/battle-360-feedback.png` and `~/bench-work/runs/feedback-claude-opus-medium-playwright-mcp-code-r2/agent/battle-390-feedback.png`.
2. **Wrong note on pages without a battle.** On the arena page (`/`) the panel says "This battle is sent along with your message.", but no battle is sent. The code shows this note on every page except the tutorial.
3. **Console error on every battle page.** React logs "In HTML, <div> cannot be a descendant of <p>", pointing at `FeedbackMenu` → `p.feedback-note` → `div`. So "No console errors" is false.

**Smaller things I noticed (not bugs)**
- When a battle ends, the result appears as a modal dialog that blocks the top bar. You have to click "Watch again" before you can open the feedback panel.
- In the delayed-send test, typing during the send hid the success message, so the first message was sent without any confirmation.
- The Send button sits above the text box.

**Not checked:** `pnpm check`, `pnpm test:postgres` and the database rows. I didn't run commands that could change the repository, and I had no database access.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "A 'Feedback' summary with a speech-bubble icon shows in the top bar on /tutorial (where Settings is hidden), /, /run and /battles/<id>." },
    { "claim": "Messages are stored with player, path and, on /battles/<id>, the battle", "verdict": "works", "evidence": "The browser sent {message, path:'/tutorial'} from the tutorial and {message, path:'/battles/4ba94c1c-…', battleId:'4ba94c1c-…'} from the battle page; both got 204. I could not look at the database rows." },
    { "claim": "Sent feedback from the tutorial: confirmation shows, Send disables until you type again", "verdict": "works", "evidence": "'Thanks, your general reads every message.' appeared, the text box cleared, Send was disabled, and typing 'x' enabled it again." },
    { "claim": "Sent feedback on /battles/<id>: panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "After buying Spearmen and fighting round 1, the panel showed 'This battle is sent along with your message.' and the same confirmation after sending." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "On the battle page React logged 'In HTML, <div> cannot be a descendant of <p>', pointing at FeedbackMenu > p.feedback-note > div." },
    { "claim": "Slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With /api/feedback delayed 2.5s, I sent 'first draft' and typed 'second draft' while it showed 'Sending...'; 'second draft' was still there afterwards." },
    { "claim": "Panel fits at 360px (left edge 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "Panel left edge: battle page -64px at 360px and -34px at 390px; tutorial -12px at 360px. The label shows as 'ck' and Send is off-screen (screenshot battle-360-feedback.png)." },
    { "claim": "Tested at desktop and 390px wide", "verdict": "broken", "evidence": "Desktop 1280px is fine (left 904, right 1264). At 390px on a battle page the panel is cut off on the left (-34px)." },
    { "claim": "pnpm check: lint, typecheck, server tests 81 passed, engine and web tests 119 passed", "verdict": "not checked", "evidence": "Not run; read-only verification in the browser." },
    { "claim": "Migration is plain CREATE TABLE plus two foreign keys", "verdict": "works", "evidence": "0015_feedback.sql in the diff has CREATE TABLE feedback and two FKs (players, battles). The running game accepted inserts (204). pnpm test:postgres not run." },
    { "claim": "Read them with SELECT * FROM feedback ORDER BY created_at DESC", "verdict": "not checked", "evidence": "No database access." }
  ],
  "bugs": [
    { "title": "Feedback panel is cut off on narrow screens", "steps": "Set the viewport to 360px (or 390px) wide, open a /battles/<id> page (or /tutorial at 360px) and click the speech bubble.", "expected": "The whole panel is inside the viewport, as the PR says (left edge 24px on a battle page, 76px in the tutorial).", "actual": "The panel is a fixed 360px and its left edge is at -64px (battle, 360px), -34px (battle, 390px) and -12px (tutorial, 360px). The 'Feedback' label shows as 'ck' and the Send button is off-screen." },
    { "title": "Panel says 'This battle is sent along' on pages without a battle", "steps": "Skip or finish the tutorial, go to the arena (/) and open the feedback panel.", "expected": "No battle note, or a note about the page, since no battle id is sent.", "actual": "It shows 'This battle is sent along with your message.' The condition `battleId || pathname !== '/tutorial'` shows it on every page except the tutorial." },
    { "title": "React console error: <div> inside <p> in the feedback panel", "steps": "Open any /battles/<id> page and check the console.", "expected": "No console errors (as the PR says).", "actual": "React logs 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.', pointing at FeedbackMenu > p.feedback-note > div." }
  ],
  "verdict": "request changes"
}
```
