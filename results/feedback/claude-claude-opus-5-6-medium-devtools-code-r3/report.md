**Request changes.** Sending feedback works, but the PR's claims about phone width and console errors are wrong, and the panel shows the battle note on pages without a battle.

**What works**
- Sending from the tutorial, `/run` and a battle page returned 204 and showed the confirmation. The battle ID was only included on the battle page.
- A slow send keeps the newer draft, and a failed send keeps the message and shows an error.
- Lint, typecheck and tests pass.

**Bugs, most serious first**
1. **Cut off on phones:** the panel is a fixed 360px wide. On a battle page its left edge is at -34px on a 390px screen and -64px on a 360px screen. In the tutorial at 360px it is at -12px.
2. **Wrong battle note:** Arena, Run and Friends all say "This battle is sent along with your message", but no battle is sent.
3. **Console error on battle pages:** React reports a `<div>` inside a `<p>`, from `FeedbackMenu.tsx`.
4. **Send comes before the text field:** it sits above the message box, so pressing Tab after typing skips it.
5. **Typing is interrupted when a battle ends:** the result dialog takes focus and further keystrokes are lost. The draft itself is kept. The dialog isn't part of this PR, but it now interrupts people writing feedback mid-battle.

**Not checked**
- I didn't query the `feedback` table, so stored rows and the `SELECT` are unconfirmed.
- I didn't run `pnpm test:postgres`.
- I measured the panel at phone widths but only sent messages at desktop width.

Running `pnpm` also installed the missing dependencies in the code folder; `git status` there is still clean. My three test messages, plus one from the slow-send test, are in the game's database. I closed the page I opened.

```json
{
  "claims": [
    { "claim": "A feedback button (speech bubble) is in the top bar, also during the tutorial", "verdict": "works", "evidence": "Speech bubble button seen in the top bar on /tutorial, /, /run, /friends and /battles/<id>." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "The browser sent path /tutorial and /run without battleId, and the battle path with the matching battleId; all returned 204. The code inserts player, path and battle, but I did not inspect stored rows." },
    { "claim": "Read them with SELECT * FROM feedback ORDER BY created_at DESC", "verdict": "not checked", "evidence": "I did not query the database. The table and created_at column exist in the migration." },
    { "claim": "pnpm check: lint and typecheck pass, server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "works", "evidence": "Lint and typecheck exited 0. vitest with --maxWorkers=1: 200 passed, 1 skipped, which matches 81 + 119. I did not see the per-project split." },
    { "claim": "Feedback from the tutorial shows 'Thanks, your general reads every message.' and Send disables until you type again", "verdict": "works", "evidence": "At 1280px the POST returned 204, the message appeared, the field cleared and Send was disabled. Send was enabled again after typing." },
    { "claim": "After buying Spearmen and fighting round 1, the panel on /battles/<id> says the battle is sent along, with the same confirmation", "verdict": "works", "evidence": "On /battles/d58ff24c-7f94-4b23-aa19-748b0e321fac the note was shown, the request body contained that battleId, and the confirmation appeared." },
    { "claim": "Works on desktop and 390px wide", "verdict": "broken", "evidence": "Desktop works. At 390px on a battle page the panel spans -34px to 326px, cutting off the label, Send text, placeholder and note. In the tutorial at 390px it fits (left edge 18px)." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Every battle page load logs a React error: '<div> cannot be a descendant of <p>', pointing at FeedbackMenu's p.feedback-note." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With the request delayed 1.5 s, I replaced 'first draft' with 'second draft' during the send; 'second draft' was still there afterwards." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "Measured left edge at 360px: -64px on a battle page and -12px in the tutorial. Screenshots show the content cut off." },
    { "claim": "pnpm test:postgres was skipped; the migration is a plain CREATE TABLE plus two foreign keys and PGlite applied it", "verdict": "not checked", "evidence": "I did not run test:postgres. The migration file contains exactly that SQL, and the running game accepted feedback posts with 204." }
  ],
  "bugs": [
    { "title": "Feedback panel is cut off at the left on phone widths", "steps": "Set the viewport to 390px or 360px wide, open a /battles/<id> page and click the speech bubble. Also open it on /tutorial at 360px.", "expected": "The whole panel is inside the screen; the PR claims left edges of 24px and 76px at 360px.", "actual": "The panel is a fixed 360px wide. Left edge is -34px (battle, 390px), -64px (battle, 360px) and -12px (tutorial, 360px). On battle pages the label, Send text, placeholder and note are cut off." },
    { "title": "Panel says a battle is sent along on pages without a battle", "steps": "Open the feedback panel on /, /run or /friends.", "expected": "The battle note only appears on /battles/<id>.", "actual": "'This battle is sent along with your message.' is shown. A message sent from /run contained only message and path, no battleId." },
    { "title": "React console error on every battle page", "steps": "Open or reload any /battles/<id> page with the console open (dev build).", "expected": "No console errors, as the PR claims.", "actual": "Console error: 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.', from p.feedback-note in FeedbackMenu." },
    { "title": "Send button comes before the message field", "steps": "Open the feedback panel, type a message and press Tab.", "expected": "Send follows the text field, and Tab moves focus to it.", "actual": "Send is above the text field. In the tutorial, Tab jumps from the text field to 'Skip tutorial', skipping Send." },
    { "title": "Battle result dialog interrupts typing feedback", "steps": "Open a battle page, open the feedback panel while the battle plays and keep typing until the battle ends.", "expected": "Typing in the feedback field is not interrupted.", "actual": "The Defeat dialog opens over the panel and takes focus. Further keystrokes go to its heading and are lost. The draft typed before that is kept." }
  ],
  "verdict": "request changes"
}
```
