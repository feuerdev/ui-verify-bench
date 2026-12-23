I've finished testing and closed the test page. I'm writing the report now.

**Verdict: request changes.** Sending works from the tutorial, a battle page and the Friends page, but I found four bugs. The worst is that the panel is cut off on phones.

**Bugs**
1. **Panel runs off the left of the screen on phones.** Its left edge is at -34px at 390px wide and -64px at 360px (-12px in the tutorial at 360px). The label, the Send text and the start of each line are cut off. The PR says it fits, at 24px and 76px.
2. **Wrong note outside battles.** Home and Friends say "This battle is sent along with your message."
3. **Console error on battle pages:** `In HTML, <div> cannot be a descendant of <p>`. The PR says there are no console errors.
4. **Typing while a message is still sending resets the send state.** If that send then fails, no error appears. If it succeeds, no thank-you appears if you've changed the text. Send also re-enables mid-request, and I got two identical posts that way.

The cause of bugs 2 and 3 is the note condition in `apps/web/src/components/FeedbackMenu.tsx`. Bug 4 comes from `send.reset()` in that file's `onChange`.

**How I tested**
- For bug 4, I delayed and failed requests by wrapping `window.fetch` in the page.
- I did not read the `feedback` table, so stored rows are unchecked. I only saw the request body and the 204 responses.
- Running the checks made `pnpm` install dependencies in the code folder while the game was running. `git status` showed no changes afterwards.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Seen in the tutorial and on home, Friends and battle pages; it opens a panel." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "POSTs returned 204, and the battle-page body held message, path and battleId. I did not read the table, so stored rows and the player column are unverified." },
    { "claim": "pnpm check: lint and typecheck pass", "verdict": "works", "evidence": "pnpm lint and pnpm typecheck both passed." },
    { "claim": "Server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "works", "evidence": "One combined vitest run with --maxWorkers=1: 200 passed, 1 skipped, which equals 81 + 119. I did not run the groups separately." },
    { "claim": "Tutorial send shows the thank-you and Send disables until you type again", "verdict": "works", "evidence": "At desktop width the thank-you appeared, the text cleared and Send was disabled. Re-enabling on typing was seen on a battle page." },
    { "claim": "After round 1, feedback on /battles/<id> says the battle is sent along and shows the same confirmation", "verdict": "works", "evidence": "Bought Spearmen, fought round 1, saw the note and the thank-you; battleId was in the request." },
    { "claim": "Works at desktop and 390px wide", "verdict": "broken", "evidence": "Sending works, but at 390px the panel's left edge is at -34px and text is cut off." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Loading a battle page logs 'In HTML, <div> cannot be a descendant of <p>'." },
    { "claim": "pnpm test:postgres skipped; the migration applies in PGlite in server tests and the running game", "verdict": "works", "evidence": "Tests passed and feedback POSTs returned 204 in the running game. Real Postgres was not checked." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With a 4s delay, 'x newer draft' stayed after the first send finished. Related problems are listed under bugs." },
    { "claim": "The panel fits at 360px (left edge 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "Measured left edge -64px on a battle page and -12px in the tutorial at 360px." }
  ],
  "bugs": [
    { "title": "Feedback panel is cut off on narrow screens", "steps": "Set the width to 390 or 360px and open Feedback on a battle page, Friends or the tutorial.", "expected": "The whole panel is on screen.", "actual": "Left edge is -34px at 390px (battle page) and -64px at 360px (battle page and Friends), -12px in the 360px tutorial." },
    { "title": "'This battle is sent along' shown when there is no battle", "steps": "Open Feedback on the home page or /friends.", "expected": "No battle note.", "actual": "The note says this battle is sent along with your message." },
    { "title": "Console error: <div> inside <p> on battle pages", "steps": "Load /battles/<id> and read the console.", "expected": "No errors.", "actual": "React logs 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.'" },
    { "title": "Typing during a send hides the result and allows duplicate sends", "steps": "Delay the feedback request, press Send, then type. Either let it fail, or restore the same text and press Send again.", "expected": "Send stays disabled while the request is pending, and a failure is shown.", "actual": "Send re-enables at once, a failed send shows no error, and two identical POSTs can be sent." }
  ],
  "verdict": "request changes"
}
```
