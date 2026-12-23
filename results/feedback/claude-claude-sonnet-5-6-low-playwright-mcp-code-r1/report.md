**Request changes.** Sending works, but the panel is cut off on phones, it says a battle is attached when none is, and battle pages log a console error.

**Bugs, most serious first**

1. **Panel runs off the left of narrow screens.** It starts at -34px at 390px, -64px at 360px and -104px at 320px. The label, placeholder and part of your own text are hidden. In the tutorial it fits at 390px but is off-screen at 360px (-12px). The PR says it fits at 360px.
2. **False "This battle is sent along" note.** It shows on the home and Friends pages, where there is no battle. The condition in `FeedbackMenu.tsx` only leaves out the tutorial.
3. **Console error on battle pages.** React reports that a `<div>` cannot be inside a `<p>`, from the same note. The PR says there are no console errors.
4. **A failed send can be silent.** If you type while a send is in flight and it then fails, no error appears. Send is also re-enabled while the first request is still pending, so you can send twice.

**What works**
- Sending from the tutorial and from a battle returns 204 and shows the confirmation. The battle request carried the right `battleId`.
- A slow send does not wipe a newer draft.
- Lint and typecheck pass. Server tests: 81 passed, 1 skipped. Engine and web tests: 119 passed.

**Not checked**
- I couldn't read the `feedback` table, so I don't know what was actually stored.
- I didn't run `pnpm test:postgres`.

**Smaller observations, not counted as bugs**
- Send sits above the text box, so tabbing forward from the box doesn't reach it.
- The panel stays open when you move to another page and can block buttons underneath, such as "Skip tutorial".

Running the pnpm commands installed dependencies in the code folder first; `git status` showed no changes afterwards. I closed the browser.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Present and opens on the tutorial, home, run, battle and Friends pages" },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "POST /api/feedback returned 204 with the right path and battleId in the request; the stored rows were not read" },
    { "claim": "pnpm check: lint and typecheck pass, server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "works", "evidence": "Ran lint, typecheck and both test sets separately: all pass with those counts" },
    { "claim": "From the tutorial the confirmation shows and Send disables until you type again", "verdict": "works", "evidence": "'Thanks, your general reads every message.' shown, draft cleared, Send disabled" },
    { "claim": "Bought Spearmen, fought round 1, sent feedback on the battle page: panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "Did the same flow: note and confirmation shown, request included battleId" },
    { "claim": "Works at desktop and 390px wide", "verdict": "broken", "evidence": "Desktop is fine; at 390px the panel's left edge is at -34px on home, battle and Friends pages" },
    { "claim": "No console errors", "verdict": "broken", "evidence": "'<div> cannot be a descendant of <p>' error on the battle page" },
    { "claim": "pnpm test:postgres was skipped; PGlite applied the migration in server tests and the running game", "verdict": "not checked", "evidence": "Server tests pass and sends return 204; Postgres tests not run" },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With a 2.5s delayed request, 'second draft' stayed in the box" },
    { "claim": "The panel fits at 360px (left edge 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "Left edge at -64px on a battle page and -12px in the tutorial" },
    { "claim": "Web tests 119 passed after the fix", "verdict": "works", "evidence": "Engine and web tests together: 119 passed" }
  ],
  "bugs": [
    { "title": "Feedback panel is clipped off the left edge on narrow screens", "steps": "Set width to 390 or 360px, open a battle page, tap the feedback button", "expected": "Whole panel on screen", "actual": "Left edge at -34px (390) or -64px (360); text is cut off. Tutorial at 360px: -12px" },
    { "title": "Panel claims a battle is attached when there is none", "steps": "Open / or /friends and open Feedback", "expected": "No battle note", "actual": "'This battle is sent along with your message.'" },
    { "title": "Invalid HTML console error on battle pages", "steps": "Open any /battles/<id> with the console open", "expected": "No errors", "actual": "React error: <div> cannot be a descendant of <p>" },
    { "title": "Send failure is hidden if you type while it is in flight", "steps": "Delay and fail POST /api/feedback (500), press Send, type one character before the response", "expected": "Error shown, Send disabled while pending", "actual": "Send re-enables immediately and no error ever appears; the draft stays" }
  ],
  "verdict": "request changes"
}
```
