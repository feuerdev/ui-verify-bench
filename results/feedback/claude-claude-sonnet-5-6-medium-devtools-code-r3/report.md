**Request changes.** Sending works from the tutorial and from a battle page, but the panel runs off the screen on phones, it shows the wrong battle note, and it logs a console error on battle pages.

**Bugs, most serious first**
1. **Panel is cut off on phones.** At 360px its left edge is at -64px on battle and Friends pages, and -12px in the tutorial. At 390px on a battle page it is -34px. The PR says it fits, at 24px and 76px.
2. **"This battle is sent along" shows where there is no battle.** I saw it on the arena home and Friends pages. The condition is at `apps/web/src/components/FeedbackMenu.tsx:47`.
3. **Console error on battle pages.** A `<div>` is nested inside a `<p>` (`FeedbackMenu.tsx:49-50`), which contradicts "No console errors".
4. **A failed send can be silent.** If you keep typing while it is in flight and it fails, no error appears.
5. **The same message can be sent twice.** Closing and reopening the panel mid-send re-enables Send.
6. **Name field is squeezed at 360px.** The new button shrinks it from about 102px to 50px.

Bugs 4 and 5 come from `send.reset()` running on every keystroke and panel toggle. For the slow and failed sends, I delayed or failed the app's own feedback request inside the page.

**Not checked**
- **Stored rows:** I did not read the `feedback` table. The requests returned 204, and the battle request carried the path and battle ID.
- **Postgres:** I did not run `pnpm test:postgres`.
- **Rate limit:** I did not test the feedback limit.

Lint, typecheck and tests pass (200 passed, 1 skipped, matching 81 + 119). `pnpm` did a quick dependency install before running them, and `git status` was clean afterwards. I edited, committed and posted nothing. My testing did create a player, an arena run, one battle and a few test feedback messages in the local game. I closed the page I opened.

Also worth a look, though I did not count it as a bug: the Send button sits above the text box, not below it.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Button present in the tutorial, on arena home, run, battle and Friends pages; panel opens." },
    { "claim": "Messages go into a new feedback table with the player, the path and the battle on /battles/<id>", "verdict": "not checked", "evidence": "POST /api/feedback returned 204 from the tutorial and a battle page; the battle request body had path and battleId. The table itself was not read." },
    { "claim": "pnpm check: lint and typecheck pass, server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "works", "evidence": "pnpm lint and pnpm typecheck passed; vitest run --maxWorkers=1 gave 200 passed, 1 skipped in one combined run." },
    { "claim": "Feedback from the tutorial shows the thanks message and Send disables until you type again", "verdict": "works", "evidence": "'Thanks, your general reads every message.' appeared, the box cleared and Send was disabled; typing again enabled it." },
    { "claim": "After buying Spearmen and fighting round 1, the battle page says the battle is sent along and shows the same confirmation", "verdict": "works", "evidence": "Note and thanks message both shown on /battles/69d304a1-...; request carried the battleId." },
    { "claim": "Works on desktop and 390px wide", "verdict": "broken", "evidence": "Desktop panel is on screen, but at 390px on a battle page its left edge is at -34px, cutting off the label, Send and the text." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "On battle pages: React error 'In HTML, <div> cannot be a descendant of <p>' from FeedbackMenu." },
    { "claim": "pnpm test:postgres skipped; PGlite applied the migration in server tests and the running game", "verdict": "not checked", "evidence": "Server tests passed and feedback requests returned 204 in the running game; test:postgres was not run." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With the request delayed 3s, 'second draft' stayed after the first response. No confirmation was shown for the first message." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "Left edge measured at -64px on a battle page and -12px in the tutorial." },
    { "claim": "Web tests 119 passed after the fix", "verdict": "works", "evidence": "Full vitest run had no failures (200 passed, 1 skipped); the web subset was not run on its own." }
  ],
  "bugs": [
    { "title": "Feedback panel overflows the left edge on phones", "steps": "Set viewport to 360px or 390px, open a battle page (or Friends at 360px), open Feedback.", "expected": "The whole panel is on screen.", "actual": "Left edge at -64px (360px, battle and Friends), -34px (390px, battle), -12px (360px, tutorial)." },
    { "title": "Battle note shown on pages without a battle", "steps": "Open the arena home or /friends and open Feedback.", "expected": "No note about a battle.", "actual": "'This battle is sent along with your message.'" },
    { "title": "Invalid HTML nesting logs a console error on battle pages", "steps": "Open any /battles/<id> page and check the console.", "expected": "No errors.", "actual": "'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.'" },
    { "title": "Failed send is silent if the user types while it is in flight", "steps": "Delay the feedback request and make it fail, press Send, type more before it returns.", "expected": "An error saying the message was not sent.", "actual": "No error and no confirmation; the draft just stays." },
    { "title": "Same message can be submitted twice while the first is in flight", "steps": "Delay the feedback request, press Send, close and reopen the panel, press Send again.", "expected": "Send stays disabled until the first request finishes.", "actual": "Send is enabled again and two identical requests are made." },
    { "title": "Name field squeezed at 360px", "steps": "At 360px, open any non-tutorial page and look at the top bar.", "expected": "Name field stays about as wide as before.", "actual": "About 50px wide, showing 'Your n'; about 102px with the feedback button hidden." }
  ],
  "verdict": "request changes"
}
```
