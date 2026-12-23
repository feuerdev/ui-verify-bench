**Request changes.** Sending feedback works, but the panel is cut off on phones, it claims a battle is attached on pages that have none, and battle pages log a console error.

**What needs fixing**
1. **Cut off on phones.** The panel's left edge is at −64px at 360px wide and −34px at 390px on battle and Friends pages. In the tutorial at 360px it is at −12px. The PR says it fits at 360px.
2. **Wrong battle note.** Home and Friends say "This battle is sent along with your message." The condition at `apps/web/src/components/FeedbackMenu.tsx:48` is wrong.
3. **Console error on `/battles/<id>`.** A `<div>` sits inside a `<p>` (`FeedbackMenu.tsx:50-54`), which contradicts "No console errors".
4. **Slow sends.** If you type or reopen the panel while a message is sending, `send.reset()` turns Send back on. The first message then gets no confirmation, and if it fails, no error.

I also saw two smaller things. Send sits above the text box, and the name field shrinks from 102px to 50px at 360px.

**Side effects of checking**
- Running the PR's checks made `pnpm` install dependencies into the code folder. `git status` showed no changes.
- The game now holds three test feedback messages and a one-round arena run that ended in a loss.
- I delayed and failed some requests by wrapping `fetch` in the page.
- I closed the page I opened.

```json
{
  "claims": [
    { "claim": "A feedback button (speech bubble) is in the top bar, also during the tutorial", "verdict": "works", "evidence": "Seen on the tutorial, home, run, battle and Friends pages. It opens a panel with a text box and Send." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "POST /api/feedback returned 204, and the battle-page request body carried the message, path and battleId. I did not read the database, so the stored rows and player id are unconfirmed." },
    { "claim": "Read them with SELECT * FROM feedback ORDER BY created_at DESC", "verdict": "not checked", "evidence": "No database access was used. The migration and schema define the table and the created_at column." },
    { "claim": "pnpm check: lint and typecheck pass", "verdict": "works", "evidence": "I ran pnpm lint and pnpm typecheck; both passed." },
    { "claim": "Server tests 81 passed, 1 skipped, with --maxWorkers=1", "verdict": "works", "evidence": "81 passed, 1 skipped." },
    { "claim": "Engine and web tests 119 passed, including after the fix", "verdict": "works", "evidence": "119 passed on the current commit." },
    { "claim": "Sending from the tutorial shows the thanks message and Send disables until you type again", "verdict": "works", "evidence": "204, 'Thanks, your general reads every message.' shown and Send disabled. Typing a new draft later enabled Send again." },
    { "claim": "On /battles/<id> the panel says the battle is sent along, with the same confirmation", "verdict": "works", "evidence": "After buying Spearmen and fighting round 1, the note and confirmation appeared and the request included battleId. The same note also wrongly appears on non-battle pages." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Battle pages log 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.'" },
    { "claim": "pnpm test:postgres skipped: no Docker", "verdict": "not checked", "evidence": "I did not run the Postgres tests." },
    { "claim": "PGlite applied the migration in the server tests and the running game", "verdict": "works", "evidence": "Server tests passed and sends in the running game returned 204." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With a 12s delay, the second draft was still in the box after the first send returned 204." },
    { "claim": "The panel fits at 360px (left edge 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 360px the left edge was -64px on a battle page and -12px in the tutorial. At 390px it was -34px on a battle page and 18px in the tutorial." }
  ],
  "bugs": [
    { "title": "Feedback panel is cut off on phone widths", "steps": "Set the viewport to 360px or 390px, open a battle or Friends page, tap the speech bubble.", "expected": "The whole panel is on screen.", "actual": "The left side is off screen (-64px at 360px, -34px at 390px), cutting off the label, Send text, placeholder and note. The tutorial is also clipped at 360px (-12px)." },
    { "title": "Pages with no battle say a battle is sent along", "steps": "Open / or /friends and open the feedback panel.", "expected": "No battle note.", "actual": "'This battle is sent along with your message.' is shown." },
    { "title": "Console error from a div inside a p on battle pages", "steps": "Open any /battles/<id> page with the console open.", "expected": "No console errors.", "actual": "React reports that <div> cannot be a descendant of <p> and warns of a hydration error." },
    { "title": "Typing or reopening during a send loses its state", "steps": "Delay the feedback request, click Send, then type more or close and reopen the panel before it returns. For the failure case, make the delayed request fail.", "expected": "Send stays disabled while the request is in flight, then a confirmation or error appears.", "actual": "Send is enabled again at once, so a second send is possible (I did not click it twice). No confirmation appears on success, and a failure shows no error." },
    { "title": "Send button sits above the message box (minor)", "steps": "Open the feedback panel.", "expected": "Label, message box, then Send.", "actual": "Label, Send, then message box, in both the visual and DOM order." },
    { "title": "Name field is squeezed on narrow phones (minor)", "steps": "At 360px, open a page outside the tutorial and look at the top bar.", "expected": "'Your name' stays readable.", "actual": "The field is 50px wide and truncated. With the feedback button hidden in the page, it measured 102px." }
  ],
  "verdict": "request changes"
}
```
