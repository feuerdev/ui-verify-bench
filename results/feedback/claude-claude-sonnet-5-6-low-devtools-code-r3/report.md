**Request changes.** Sending works, but the panel is cut off on phones, the "battle is sent along" note is wrong, and battle pages log a React error.

- **Panel off screen:** on a battle page the panel's left edge is at -34px at 390px wide and -64px at 360px, so the text and most of the Send label are cut off. In the tutorial at 360px it is at -12px. The PR says 24px and 76px.
- **Wrong note:** the home page says "This battle is sent along with your message." although there is no battle. The condition at `FeedbackMenu.tsx:47-55` shows that text on every page except the tutorial.
- **Console error:** on battle pages React logs "`<div>` cannot be a descendant of `<p>`", from the same block.
- **Minor, layout:** Send sits above the message box, because the button comes before the textarea in the markup.

`pnpm check` passed, with 200 tests passed and 1 skipped, which matches 81 + 119. pnpm appeared to install dependencies on that run, and `git status` was clean afterwards. I did not run `pnpm test:postgres`, and I could not read the `feedback` table to confirm what was stored.

My testing left a few feedback messages and one arena run in the local game. I closed the pages I opened.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Present and opens on /tutorial, / and a battle page; present in the top bar on /run." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "POSTs returned 204, and on the battle page the body carried path and battleId. I could not read the table, so the stored row and player are unconfirmed." },
    { "claim": "pnpm check: lint and typecheck pass, server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "works", "evidence": "Lint and typecheck passed; vitest: 200 passed, 1 skipped (equals 81 + 119). I ran it as a single run, without --maxWorkers=1." },
    { "claim": "Tutorial feedback shows the thanks message and Send disables until you type again", "verdict": "works", "evidence": "204, 'Thanks, your general reads every message.' shown, Send disabled." },
    { "claim": "On a battle page the panel says the battle is sent along, with the same confirmation", "verdict": "works", "evidence": "After buying Spearmen and fighting round 1, the note showed, battleId was sent, 204 and the thanks message appeared. The same note also wrongly shows on the home page (see bugs)." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "React error on the battle page: <div> cannot be a descendant of <p>, inside FeedbackMenu." },
    { "claim": "Works at desktop and 390px wide", "verdict": "broken", "evidence": "Sending works on desktop, but at 390px on a battle page the panel starts at x=-34 and is cut off." },
    { "claim": "pnpm test:postgres skipped (no Docker)", "verdict": "not checked", "evidence": "I did not run it." },
    { "claim": "Migration is a plain CREATE TABLE plus two foreign keys and applies in PGlite", "verdict": "works", "evidence": "The SQL matches that description, server tests passed, and the running game accepted feedback with 204." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With the request delayed 1.5s, 'second newer draft' typed during the send stayed; sending it then cleared the box." },
    { "claim": "Panel fits at 360px (left edge 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "Left edge measured at -64px on a battle page and -12px in the tutorial at 360px." },
    { "claim": "Web tests 119 passed after the fix", "verdict": "works", "evidence": "The full run on HEAD passed (200 passed, 1 skipped); I did not count web tests separately." }
  ],
  "bugs": [
    { "title": "Feedback panel is cut off on narrow screens", "steps": "Set the viewport to 390px or 360px, open a battle page (or the tutorial at 360px) and open Feedback.", "expected": "The whole panel is on screen.", "actual": "Left edge at -34px (390px) and -64px (360px) on a battle page, -12px in the tutorial at 360px." },
    { "title": "'This battle is sent along' shows where there is no battle", "steps": "Open / and click Feedback.", "expected": "No battle note outside /battles/<id>.", "actual": "The note says this battle is sent along with your message." },
    { "title": "React invalid-nesting error on battle pages", "steps": "Open a /battles/<id> page with the console open.", "expected": "No console errors.", "actual": "'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.'" },
    { "title": "Send button sits above the message box (minor)", "steps": "Open Feedback on any page.", "expected": "Send below the textarea.", "actual": "Send is a full-width row between the 'Feedback' label and the textarea." }
  ],
  "verdict": "request changes"
}
```
