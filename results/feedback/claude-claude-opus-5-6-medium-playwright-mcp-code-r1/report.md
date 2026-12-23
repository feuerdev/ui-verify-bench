**Verdict: request changes.** Sending feedback works, but I found three bugs. Two of them contradict claims in the PR: that the panel fits at 360px, and that there are no console errors.

**Bugs**
1. **The panel runs off the left edge on phones.** `.feedback-panel` has a fixed 360px width (`layout.css:320`). Text, the Send button and part of the message box are cut off, and the page doesn't scroll sideways to reach them.

   | Page | Left edge at 390px | Left edge at 360px | PR's figure at 360px |
   |---|---|---|---|
   | Battle | -34px | -64px | 24px |
   | Arena | -34px | -64px | none |
   | Tutorial | 18px (fits) | -12px | 76px |

2. **"This battle is sent along with your message." shows where there is no battle.** I saw it on the arena home page and on Friends. The request sent from the arena had no `battleId`, so the note is false. The cause is the condition in `FeedbackMenu.tsx`, which shows the note everywhere except the tutorial.
3. **Opening a battle page logs a React console error.** The message is `<div> cannot be a descendant of <p>`, from the note in `FeedbackMenu.tsx`. It appears even if the feedback panel is never opened.

**What works**
- Feedback sends from the tutorial, the arena and a battle page, with the right confirmation.
- Send is disabled after sending until you type again.
- A newer draft survives a slow send.
- A failed send shows an error and keeps the draft.
- The Settings menu, Friends and the Guide still open.

**Not checked**
- **Stored rows:** I didn't query the `feedback` table. I only saw the requests and their 204 responses.
- **Automated checks:** I didn't run `pnpm check` or the Postgres tests. Dependencies aren't installed at the root of the checkout.

```json
{
  "claims": [
    { "claim": "A feedback button (speech bubble) is in the top bar, also during the tutorial", "verdict": "works", "evidence": "The speech bubble showed in the top bar on the tutorial, arena, run, battle and Friends pages, and opened the panel on the tutorial, arena, battle and Friends pages where I clicked it." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "I did not query the database. The arena request carried message and path '/', the battle request carried message, path and the matching battleId, and both returned 204. The code inserts these values plus the player id." },
    { "claim": "Feedback from the tutorial shows 'Thanks, your general reads every message.' and Send disables until you type again", "verdict": "works", "evidence": "The confirmation appeared, the box cleared and Send was disabled. Typing enabled Send again and removed the confirmation. Whitespace only kept it disabled." },
    { "claim": "After buying Spearmen and fighting round 1, feedback on the battle page says the battle is sent along, with the same confirmation", "verdict": "works", "evidence": "On /battles/4ab91236-2fcb-4436-b4c7-89b9d68f6969 the panel showed 'This battle is sent along with your message.', the request included that battleId and returned 204, and the confirmation appeared." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Opening the battle page logged a React error that <div> cannot be a descendant of <p>, pointing to p.feedback-note in FeedbackMenu." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With the request delayed 1.5 s, I sent 'first draft' and typed 'second draft' while it was pending. 'second draft' was still there after the send finished." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 360px the left edge measured -64px on the battle page and -12px in the tutorial. At 390px it was -34px on the battle page. Screenshots of the arena and tutorial at 360px show the panel cut off." },
    { "claim": "pnpm check: lint and typecheck pass, server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "not checked", "evidence": "I did not run it. There is no node_modules at the root of the checkout." },
    { "claim": "The migration is a plain CREATE TABLE plus two foreign keys, and PGlite applied it in the server tests and the running game", "verdict": "not checked", "evidence": "The SQL file is a CREATE TABLE plus two foreign keys, and feedback posts returned 204 in the running game. I did not run the server tests or test:postgres, or inspect the database." }
  ],
  "bugs": [
    { "title": "Feedback panel is cut off at the left edge on phones", "steps": "Set the viewport to 390px or 360px wide, open the arena or a battle page and click the feedback button. In the tutorial, use 360px.", "expected": "The whole panel fits on the screen; the PR claims a left edge of 24px on a battle page and 76px in the tutorial at 360px.", "actual": "The panel stays 360px wide. Its left edge is at -34px at 390px and -64px at 360px on the arena and battle pages, and at -12px at 360px in the tutorial. The label, Send button, text box and notes are cut off." },
    { "title": "Panel says 'This battle is sent along with your message.' on pages without a battle", "steps": "Skip the tutorial and open the feedback panel on the arena home page or on Friends.", "expected": "The note only shows on /battles/<id>, where a battle is sent.", "actual": "The note shows on / and /friends. The request sent from the arena is {\"message\":\"Arena feedback\",\"path\":\"/\"} with no battleId." },
    { "title": "React console error for invalid HTML nesting on battle pages", "steps": "Start a run, buy Spearmen, fight round 1 and look at the console when the battle page opens. The feedback panel does not need to be open.", "expected": "No console errors.", "actual": "React logs 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' for the div inside p.feedback-note in FeedbackMenu." }
  ],
  "verdict": "request changes"
}
```
