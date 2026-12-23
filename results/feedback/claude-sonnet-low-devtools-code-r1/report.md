**Verdict: request changes.** Sending works, but the panel runs off the screen on phones, most pages falsely say a battle is attached, and battle pages log a console error.

**Bugs, most serious first**
1. **Panel is cut off on narrow screens.** The left edge is at -64px on a battle page at 360px, -34px at 390px (battle and Friends pages), and -12px in the tutorial at 360px. The PR says it sits at 24px and 76px. The panel has a fixed 360px width.
2. **False "This battle is sent along with your message."** It appears on the home and Friends pages, where there is no battle. The condition at `apps/web/src/components/FeedbackMenu.tsx:48` causes it.
3. **Console error on battle pages.** React reports that a `<div>` is nested inside a `<p>` (same file, line 50).
4. **A slow send can be submitted twice.** Closing and reopening the panel while it's sending re-enables Send with the same text, and both requests return 204.
5. **Send sits above the message box (minor).** It comes before the textarea on screen and in the page order, so tabbing forward from the message doesn't reach it.

**Smaller observations**
- The extra icon squeezes the name field on a battle page at 390px, from about 132px to 80px. At 360px it is about 50px and reads "Your n".
- The Feedback and Settings panels can be open together and overlap.

**Side effect of my checks:** running `pnpm check` in the code folder also made pnpm install dependencies there first. `git status` showed no changes afterwards.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Seen on the tutorial, home, run and battle pages; the panel opens." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "POST /api/feedback returned 204, and the battle-page request body carried the path and battleId. I could not query the database to see the stored row." },
    { "claim": "pnpm check: lint and typecheck pass, server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "works", "evidence": "pnpm check passed lint and typecheck; 200 tests passed and 1 skipped (81 + 119). Run once as a single suite, without --maxWorkers=1." },
    { "claim": "Sent from the tutorial: confirmation shows, Send disables until you type again", "verdict": "works", "evidence": "204, 'Thanks, your general reads every message.' shown, textbox cleared, Send disabled." },
    { "claim": "Sent from a battle page after buying Spearmen and fighting round 1: panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "Note shown, 204, confirmation shown, battleId in the request. The same note also appears wrongly on non-battle pages." },
    { "claim": "Works at desktop and 390px wide", "verdict": "broken", "evidence": "Desktop sends work. At 390px the panel's left edge is at -34px, cutting off the label, Send text and message box. I did not send a message at 390px." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "React error on the battle page: <div> cannot be a descendant of <p>." },
    { "claim": "pnpm test:postgres skipped; migration is plain CREATE TABLE plus two foreign keys, applied by PGlite", "verdict": "not checked", "evidence": "The SQL matches the description and the running game accepted inserts. Postgres was not run." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "On Slow 3G, a second draft typed during the send was still there after it finished. No confirmation was shown for the first message." },
    { "claim": "The panel fits at 360px (left edge 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 360px the left edge is -64px on a battle page and -12px in the tutorial." },
    { "claim": "Web tests 119 passed after the fix", "verdict": "works", "evidence": "Covered by the full run: 200 passed, 1 skipped, no failures." }
  ],
  "bugs": [
    { "title": "Feedback panel runs off the left edge on narrow screens", "steps": "Set a 360px or 390px viewport and open Feedback on a battle, Friends or tutorial page.", "expected": "The whole panel is on screen.", "actual": "Left edge at -64px (battle, 360px), -34px (battle and Friends, 390px), -12px (tutorial, 360px)." },
    { "title": "'This battle is sent along' shown where there is no battle", "steps": "Open Feedback on / or /friends.", "expected": "No battle note.", "actual": "'This battle is sent along with your message.' is shown." },
    { "title": "Console error: <div> inside <p> in the feedback panel", "steps": "Open any /battles/<id> page in the dev build and check the console.", "expected": "No errors.", "actual": "React reports invalid nesting that will cause a hydration error." },
    { "title": "Reopening the panel during a send allows a duplicate", "steps": "On Slow 3G, type a message, click Send, close and reopen the panel, click Send again.", "expected": "Send stays disabled while the request is pending.", "actual": "Send is enabled with the same text, and a second POST returns 204." },
    { "title": "Send button is above the message box", "steps": "Open Feedback, type a message and look for Send below it or press Tab.", "expected": "Send follows the message box.", "actual": "Send is above the box on screen and before it in the page order." }
  ],
  "verdict": "request changes"
}
```
