**Verdict: request changes.** Sending feedback works, but two of the PR's claims are false (the 360px fit and "no console errors"), and the panel tells players a battle is attached when there is none.

**Fix before merge**
1. **Wrong note:** every page outside the tutorial says "This battle is sent along with your message", including `/` and `/friends`. The condition at `apps/web/src/components/FeedbackMenu.tsx:47` is wrong.
2. **Panel off-screen on phones:** at 360px its left edge is at -64px on battle and Friends pages and -12px in the tutorial. At 390px on a battle page it is at -34px, cutting off the label, Send and the start of the text box.
3. **Console error:** battle pages log `<div> cannot be a descendant of <p>`, from `FeedbackMenu.tsx:50`.
4. **Slow or failed sends:** typing, or closing and reopening the panel, re-enables Send while a request is still in flight. The same message can then go twice, and a failure shows no error.

The smaller issues are in the list below.

**How I checked**
- I simulated slow and failed sends by wrapping `fetch` inside the page.
- I ran `pnpm check`'s three parts on a temporary copy of the commit in my `agent` folder, then deleted the copy. The repository is unchanged.
- I could not read the database, so I haven't seen any stored rows.
- The PR adds no tests for the new route or component.

```json
{
  "claims": [
    { "claim": "A feedback button (speech bubble) is in the top bar, also during the tutorial", "verdict": "works", "evidence": "Seen on /tutorial, /, /run, /friends and a battle page." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "No stored rows read. POST /api/feedback from the battle page returned 204 with the correct path and battleId in the body. The code takes the player from the session and stores battleId only if that player took part in the battle." },
    { "claim": "Read them with SELECT * FROM feedback ORDER BY created_at DESC", "verdict": "not checked", "evidence": "I had no access to the running game's database." },
    { "claim": "pnpm check: lint and typecheck pass, server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "works", "evidence": "On a copy of the commit: lint exit 0, typecheck exit 0, vitest --maxWorkers=1 gave 200 passed and 1 skipped (81 + 119)." },
    { "claim": "Tutorial feedback shows 'Thanks, your general reads every message.' and Send disables until you type again", "verdict": "works", "evidence": "204, confirmation shown, box cleared and Send disabled. Whitespace-only text also keeps Send disabled." },
    { "claim": "After buying Spearmen and fighting round 1, the battle page panel says the battle is sent along and gives the same confirmation", "verdict": "works", "evidence": "Note and confirmation both shown, and the request carried the battle id. The same note also appears where there is no battle (see bugs)." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "React error on battle pages: '<div> cannot be a descendant of <p>. This will cause a hydration error.'" },
    { "claim": "The migration applied in PGlite in the server tests and the running game", "verdict": "works", "evidence": "Server tests passed, and inserts in the running game returned 204." },
    { "claim": "pnpm test:postgres (skipped by the author)", "verdict": "not checked", "evidence": "I did not run it, so the migration is untested on real Postgres." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With the request delayed, the newer text stayed after the first send returned. No confirmation appears for that first send, and there are related problems (see bugs)." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "The panel is 360px wide. Left edge is -64px on the battle and Friends pages and -12px in the tutorial." },
    { "claim": "Web tests 119 passed after the fix", "verdict": "works", "evidence": "Included in the full run of 200 passed, 1 skipped; engine and web together account for 119 if the server has 81." }
  ],
  "bugs": [
    { "title": "Panel says a battle is sent when there is none", "steps": "Open / or /friends and click the feedback button.", "expected": "No battle note outside battle pages.", "actual": "'This battle is sent along with your message.' is shown." },
    { "title": "Feedback panel runs off the left edge on phones", "steps": "Set the viewport to 360px or 390px, open a battle page and open the feedback panel.", "expected": "The whole panel is on screen.", "actual": "Left edge at -64px (360px) and -34px (390px). The label, Send and the start of the text and note are cut off. In the tutorial at 360px it is at -12px." },
    { "title": "Invalid HTML logs a React error on battle pages", "steps": "Open any /battles/<id> page with the console open.", "expected": "No console errors.", "actual": "'<div> cannot be a descendant of <p>' hydration error." },
    { "title": "Send re-enables while a request is in flight, allowing duplicates", "steps": "Delay the request, press Send, then close and reopen the panel (or type), and press Send again.", "expected": "Send stays disabled until the first request finishes.", "actual": "Send is enabled again. Close and reopen followed by Send posted the identical message twice." },
    { "title": "A failed send can be silent", "steps": "Make the request fail after a delay. Press Send, then keep typing, or close the panel, before it fails.", "expected": "An error saying the message was not sent.", "actual": "No error and no confirmation. The text stays in the box. Without typing or closing, the error does show." },
    { "title": "Battle result dialog interrupts someone writing feedback", "steps": "Open a battle that is still playing, open the panel, start typing and wait for the battle to end.", "expected": "Typing continues, or the result waits.", "actual": "The existing result dialog opens over the panel and takes focus. Further typing is lost, the earlier draft is kept, and Send cannot be used until the dialog is closed." },
    { "title": "New button halves the name field on narrow phones", "steps": "At 360px, open /friends and look at 'Your name' in the top bar.", "expected": "The name field stays usable.", "actual": "About 50px wide and showing 'Your n'. With the feedback button hidden it is about 102px." },
    { "title": "Send button sits above the text box", "steps": "Open the feedback panel.", "expected": "Label, text box, then Send.", "actual": "Label, Send, then text box. Because Send comes first in the page order, tabbing forward from the text box skips past it (inferred from the order, not tested)." },
    { "title": "Feedback and Settings panels overlap", "steps": "On desktop, open Feedback and then Settings.", "expected": "Opening one closes the other.", "actual": "Both stay open, with Settings covering part of the feedback panel." }
  ],
  "verdict": "request changes"
}
```
