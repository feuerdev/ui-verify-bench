The checks are finished and my tab is closed; I'm writing up the report now.

**Verdict: request changes.** Sending works from the tutorial and from a battle page, but the panel is cut off on phones, and non-battle pages wrongly say a battle is being sent.

**Fix before merge**
1. **Panel off-screen at phone widths.** On a battle page its left edge is at -34px at 390px wide and -64px at 360px, so the label, Send and the text are clipped. In the tutorial at 360px it is at -12px. The PR says 24px and 76px.
2. **False "This battle is sent along" note.** It shows on the home page, where there is no battle. The condition in `apps/web/src/components/FeedbackMenu.tsx` only excludes `/tutorial`.
3. **Console error on battle pages.** A `<div>` sits inside a `<p>`, and React reports a hydration error. The PR says there are no console errors.
4. **Send errors can vanish.** If you keep typing while a message is sending and it then fails, no error appears. Typing also re-enables Send while the first request is still pending.

**Smaller issues**
- The Send button sits above the text box instead of below it.
- On phones, the new button squeezes the name field from 128px to 76px at 390px wide, which cuts off "Your name".

**Checks:** lint and typecheck pass. My first `pnpm check` had one engine test time out at 5s. A rerun of all tests with `--maxWorkers=1` gave 200 passed and 1 skipped, which matches the PR's totals. `git status` showed no changes to the repository.

**Not checked:** I couldn't read the database, so I never saw a stored row. I didn't run `pnpm test:postgres` or try the rate limit. For the slow and failed sends, I delayed or broke `fetch` inside the page.

```json
{
  "claims": [
    { "claim": "A feedback button (speech bubble) is in the top bar, also during the tutorial", "verdict": "works", "evidence": "Seen on /tutorial, /, /run and /battles/<id>. Settings stays hidden in the tutorial." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "POST /api/feedback returned 204, and the request body on a battle page carried the path and battleId. I had no database access, so no stored row was seen." },
    { "claim": "Read them with SELECT * FROM feedback ORDER BY created_at DESC", "verdict": "not checked", "evidence": "No database access." },
    { "claim": "pnpm check: lint and typecheck pass, 81 server tests passed (1 skipped), 119 engine and web tests passed", "verdict": "works", "evidence": "Lint and typecheck passed. The first test run had one engine test time out at 5000ms. A rerun with --maxWorkers=1 gave 200 passed, 1 skipped." },
    { "claim": "From the tutorial, the thank-you message shows and Send disables until you type again", "verdict": "works", "evidence": "'Thanks, your general reads every message.' appeared with Send disabled. Typing enabled it again." },
    { "claim": "Bought Spearmen, fought round 1, sent from the battle page: panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "Did the same on /battles/ce7569d1-…. The note showed, the sends returned 204 and the confirmation appeared." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "'<div> cannot be a descendant of <p>' hydration error on a battle page." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With a delayed request, the newer draft was still in the box after the first send finished." },
    { "claim": "The panel fits at 360px (left edge 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 360px the left edge was -64px on a battle page and -12px in the tutorial." },
    { "claim": "The migration is a plain CREATE TABLE plus two foreign keys, applied by PGlite in server tests and the running game", "verdict": "works", "evidence": "The SQL matches that description, server tests passed, and feedback posts returned 204 in the running game." },
    { "claim": "pnpm test:postgres was skipped (no Docker)", "verdict": "not checked", "evidence": "I did not run it either." }
  ],
  "bugs": [
    { "title": "Feedback panel is cut off on phones", "steps": "Set the viewport to 390px or 360px, open a battle page or the home page, open Feedback.", "expected": "The whole panel is on screen.", "actual": "Fixed 360px width puts the left edge at -34px (390px wide) or -64px (360px wide). In the tutorial at 360px it is -12px." },
    { "title": "Non-battle pages say a battle is sent along", "steps": "Open / and click Feedback.", "expected": "No battle note.", "actual": "'This battle is sent along with your message.' is shown." },
    { "title": "Hydration error from div inside p on battle pages", "steps": "Open a /battles/<id> page with the console open.", "expected": "No console errors.", "actual": "React logs that <div> cannot be a descendant of <p>." },
    { "title": "Failure is silent if you type while sending", "steps": "Send a message, keep typing while it is pending, and have the request fail (simulated by making fetch throw).", "expected": "An error is shown, and Send stays disabled while the request is pending.", "actual": "No error or confirmation appears. Send re-enables as soon as you type, allowing a second request while the first is pending. The draft stays in the box." },
    { "title": "Send button is above the message box", "steps": "Open Feedback on any page.", "expected": "Send comes after the text box, visually and in tab order.", "actual": "Send sits between the label and the text box." },
    { "title": "Name field squeezed on phones", "steps": "Open a non-tutorial page at 390px wide.", "expected": "The name field stays readable.", "actual": "It shrinks from 128px (with the feedback button hidden) to 76px, and the 'Your name' placeholder is cut off." }
  ],
  "verdict": "request changes"
}
```
