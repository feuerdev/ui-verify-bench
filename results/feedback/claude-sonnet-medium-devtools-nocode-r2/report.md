**Request changes.** Sending feedback works, including attaching the battle, but I found three bugs and one smaller layout problem. Two of the PR's claims are false: the panel doesn't fit at 360px, and there are console errors.

1. **The panel runs off the left of the screen on phones.** At 360px its left edge is at -64px on a battle page and the home page, and -12px in the tutorial. At 390px a battle page is at -34px. The label, the Send text and the start of each line are cut off.
2. **"This battle is sent along with your message." shows where there is no battle.** I saw it on `/`, `/run`, `/friends` and the guide opened from `/run`. The request from `/friends` correctly sent no battle, so the text is what's wrong. The tutorial doesn't show it.
3. **Battle pages log a React error.** It says a `<div>` can't be inside a `<p>` and will cause a hydration error, pointing at `FeedbackMenu.tsx:51`.
4. **Minor: Send sits above the text box**, between the "Feedback" label and the field.

**Also seen, not counted as bugs:**
- **Offline:** the button stays on "Sending..." with no explanation. The message went out after reconnecting, though in my emulation only once I fired the browser's `online` event by hand.
- **360px battle page:** "Skip to result" spills out of its button and the name field shrinks to "Your n". I couldn't compare with the version before this PR.
- **Test data:** my test messages are now in the local `feedback` table.

```json
{
  "claims": [
    { "claim": "A feedback button (speech bubble) is in the top bar, also during the tutorial", "verdict": "works", "evidence": "Seen on /tutorial, /, /run, /friends and battle pages; it opens a panel with a text box and Send." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "No database access. The client side is right: POST /api/feedback returned 204 with a player cookie, path, and battleId on a battle page (no battleId on /tutorial or /friends). The stored rows were not seen." },
    { "claim": "Feedback can be read with SELECT * FROM feedback ORDER BY created_at DESC", "verdict": "not checked", "evidence": "No database access." },
    { "claim": "pnpm check passes; server tests 81 passed (1 skipped); engine and web tests 119 passed, also after the fix", "verdict": "not checked", "evidence": "Only checked the running game; no tests were run." },
    { "claim": "Sending from the tutorial shows 'Thanks, your general reads every message.' and Send disables until you type again", "verdict": "works", "evidence": "Confirmation appeared, the box cleared and Send was disabled; typing enabled it. Whitespace only also leaves it disabled." },
    { "claim": "On a battle page the panel says the battle is sent along, with the same confirmation", "verdict": "works", "evidence": "After buying Spearmen and fighting round 1, the note and confirmation showed and the request carried the battleId. The same note also wrongly shows on non-battle pages (see bugs)." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Loading a battle page logs 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error' from FeedbackMenu.tsx:51." },
    { "claim": "pnpm test:postgres skipped; the migration is a plain CREATE TABLE plus two foreign keys and PGlite applied it", "verdict": "not checked", "evidence": "The migration was not inspected. The running game accepted feedback with 204, which does not show anything about Postgres." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "On Slow 3G (request took about 2s), a second draft typed during the send was still there afterwards." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 360px the left edge was -64px on a battle page and -12px in the tutorial; the content is clipped." }
  ],
  "bugs": [
    { "title": "Feedback panel is cut off on the left on phone widths", "steps": "Set the viewport to 360x780, open a battle page or /, and tap the speech bubble. Also happens at 390px on a battle page, and at 360px in the tutorial.", "expected": "The whole panel is on screen.", "actual": "Left edge at -64px (battle page and /, 360px), -34px (battle page, 390px) and -12px (tutorial, 360px)." },
    { "title": "'This battle is sent along' shows on pages without a battle", "steps": "Open /friends, /run or / and open the feedback panel.", "expected": "No battle note.", "actual": "The panel says 'This battle is sent along with your message.' although the request from /friends sends no battleId." },
    { "title": "React hydration error from the feedback panel on battle pages", "steps": "Open any /battles/<id> page with the console open.", "expected": "No console errors.", "actual": "'<div> cannot be a descendant of <p>' (FeedbackMenu.tsx:51, p.feedback-note)." },
    { "title": "Send button is placed above the message box (minor)", "steps": "Open the feedback panel on any page.", "expected": "Label, message box, then Send.", "actual": "Label, Send, then message box, in both the visual and DOM order." }
  ],
  "verdict": "request changes"
}
```
