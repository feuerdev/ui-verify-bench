**Request changes.** Sending works from the tutorial and from a battle page, but I found four bugs, and two of the PR's claims are false: the panel fitting at 360px, and no console errors.

**Bugs, in order of severity**
1. **The panel is cut off on phones.** On a battle page it starts 34px off the left edge at 390px wide and 64px off at 360px. The title, Send label, placeholder and note are all clipped.
2. **Every page except the tutorial says "This battle is sent along with your message."** I saw it on `/` and `/run`, where there is no battle. The cause is the condition and its fallback branch in `apps/web/src/components/FeedbackMenu.tsx`.
3. **Battle pages log a React console error.** A `<div>` is nested inside a `<p>` in the same note.
4. **Typing while a message is sending re-enables Send.** A second click then posts again while the first is still in flight. `onChange` calls `send.reset()`, which drops the pending state.

**Also noticed, not counted as a bug:** the Send button sits above the text box, which is an unusual order.

I didn't check what was written to the database, and I didn't run `pnpm check` or the Postgres tests. I closed the page I opened.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Seen on /tutorial, /, /run and a battle page." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "The battle-page request body had message, path and battleId. The tutorial POST returned 204. I did not read the table." },
    { "claim": "pnpm check: lint and typecheck pass, server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "Tutorial send shows the thank-you and Send disables until you type again", "verdict": "works", "evidence": "POST /api/feedback returned 204, 'Thanks, your general reads every message.' appeared, the box cleared and Send was disabled." },
    { "claim": "Bought Spearmen, fought round 1, sent feedback on the battle page: panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "Did the same on battle c17ac26a-824e-4116-823f-643d068c4e69. The note showed, the request carried battleId, and the confirmation appeared." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "On the battle page: React error 'In HTML, <div> cannot be a descendant of <p>' from FeedbackMenu." },
    { "claim": "pnpm test:postgres skipped; migration is plain CREATE TABLE plus two foreign keys, applied by PGlite", "verdict": "not checked", "evidence": "The diff shows CREATE TABLE and two foreign keys, and the running game accepted feedback. Postgres was not run." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With the request delayed 8s, 'Second draft' stayed after the first send returned 204. Typing during the send also re-enables Send (see bugs)." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 360px the left edge was -64px on a battle page and -12px in the tutorial. At 390px on a battle page it was -34px." },
    { "claim": "Web tests 119 passed after the fix", "verdict": "not checked", "evidence": "Not run." }
  ],
  "bugs": [
    { "title": "Feedback panel runs off the left edge on phone widths", "steps": "Set the viewport to 390x844 or 360x780, open a battle page and tap the speech bubble.", "expected": "The whole panel is on screen.", "actual": "Left edge at -34px (390px) and -64px (360px), with text clipped. In the tutorial at 360px it is -12px." },
    { "title": "'This battle is sent along' shown where there is no battle", "steps": "Open / or /run and click the feedback button.", "expected": "No battle note.", "actual": "The panel says 'This battle is sent along with your message.'" },
    { "title": "Invalid HTML console error on battle pages", "steps": "Fight a round so the game opens /battles/<id>, with the console open.", "expected": "No console errors.", "actual": "React reports that <div> cannot be a descendant of <p> (p.feedback-note)." },
    { "title": "Typing during a send re-enables Send and allows a second post", "steps": "Delay the feedback request, type a message and click Send, add a character, then click Send again before the first returns.", "expected": "Send stays disabled while a request is in flight.", "actual": "The button returns to an enabled 'Send' and a second POST goes out with nearly the same message." }
  ],
  "verdict": "request changes"
}
```
