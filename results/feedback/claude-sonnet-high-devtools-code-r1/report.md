**Request changes.** Sending feedback works, but the panel runs off the screen on phones, it says a battle is attached on pages with no battle, and battle pages log a console error.

**Must fix**
1. **The panel is cut off on narrow screens.** On a battle page its left edge is at -34px at 390px wide and -64px at 360px, so the text is cut off. In the tutorial at 360px it is at -12px. The PR says 24px and 76px. The fixed `width: 360px` at `apps/web/src/styles/layout.css:320` looks like the cause.
2. **False "This battle is sent along with your message."** I saw it on the Arena start page and on Friends, where no battle is sent. The condition at `apps/web/src/components/FeedbackMenu.tsx:48` shows it everywhere except the tutorial. It should depend on `battleId` only.
3. **Console error on battle pages.** React reports that a `<div>` cannot be inside a `<p>`, from the same note.

**Minor**
- At 390px the new button shrinks the name field from 132px to 80px, clipping "Your name". At 360px it is 50px.
- Send sits above the message box, so Tab from the box skips to Settings. This may be intentional.

**Also noticed**
- If you type while a message is still sending, Send turns back on and the first message never gets its confirmation. The new draft is kept.
- I found no test that mentions feedback.

I couldn't read the database, so I don't know what the saved rows contain. I did not test the limit of 10 messages per hour.

Running the checks made `pnpm` install dev dependencies in the code folder; `git status` stayed clean. My testing also left a few feedback messages and a one-round arena run in the local game. I closed the page I opened.

```json
{
  "claims": [
    { "claim": "pnpm check: lint and typecheck pass, server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "works", "evidence": "pnpm lint and pnpm typecheck exited 0. pnpm test --maxWorkers=1 gave 200 passed, 1 skipped, which matches 81 + 119. I ran them together, not per package." },
    { "claim": "A feedback button (speech bubble) is in the top bar, also during the tutorial", "verdict": "works", "evidence": "Seen in the tutorial, Arena, run, battle and Friends pages." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "POST /api/feedback returned 204, and from a battle page the body carried path and battleId. I could not read the stored rows." },
    { "claim": "Read them with SELECT * FROM feedback ORDER BY created_at DESC", "verdict": "not checked", "evidence": "No database access." },
    { "claim": "Sending from the tutorial shows the thanks message, and Send disables until you type again", "verdict": "works", "evidence": "204, 'Thanks, your general reads every message.' shown, box cleared, Send disabled, then enabled after typing elsewhere." },
    { "claim": "After a round 1 battle, feedback on /battles/<id> says the battle is sent along and gives the same confirmation", "verdict": "works", "evidence": "Bought Spearmen, fought round 1, panel showed the note, request included battleId, 204 and the same confirmation." },
    { "claim": "Works in the game on desktop and 390px wide", "verdict": "broken", "evidence": "Desktop sending works. At 390px on a battle page the panel's left edge is at -34px and its text is cut off." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' on the battle page." },
    { "claim": "pnpm test:postgres skipped (no Docker)", "verdict": "not checked", "evidence": "I did not run it." },
    { "claim": "The migration is a plain generated CREATE TABLE plus two foreign keys, applied by PGlite in server tests and the running game", "verdict": "works", "evidence": "The SQL has one CREATE TABLE and two foreign keys. Server tests passed and inserts in the running game returned 204." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "Delayed the request 15s in the page, typed a second draft while it was pending; the draft was still there after the send completed." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 360px the left edge is at -64px on a battle page and -12px in the tutorial." },
    { "claim": "Web tests 119 passed after the fix", "verdict": "works", "evidence": "The full test run passed (200 passed, 1 skipped). I did not count web tests separately." }
  ],
  "bugs": [
    { "title": "Feedback panel runs off the left edge on phones", "steps": "Set the viewport to 390 or 360px wide, open a battle page or the tutorial, tap the speech bubble.", "expected": "The whole panel is on screen.", "actual": "Left edge at -34px (390px, battle), -64px (360px, battle) and -12px (360px, tutorial); labels, Send text and note are clipped." },
    { "title": "'This battle is sent along' shown on pages without a battle", "steps": "Open / (Arena) or /friends and click the speech bubble.", "expected": "No battle note.", "actual": "The panel says 'This battle is sent along with your message.'" },
    { "title": "Console error: <div> inside <p> in the feedback note", "steps": "Open a /battles/<id> page with the dev console open.", "expected": "No console errors.", "actual": "React error that <div> cannot be a descendant of <p> and will cause a hydration error." },
    { "title": "Name field squeezed on narrow screens (minor)", "steps": "View any non-tutorial page at 390 or 360px wide.", "expected": "The 'Your name' placeholder stays readable.", "actual": "The field is 80px at 390px (132px with the button hidden) and 50px at 360px, so the placeholder is clipped." },
    { "title": "Send button sits above the message box (minor)", "steps": "Open the panel, type a message, press Tab.", "expected": "Focus moves to Send below the box.", "actual": "Send is above the box, and Tab moves focus to Settings." }
  ],
  "verdict": "request changes"
}
```
