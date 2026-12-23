I tested the feedback button in the running game and found three bugs. The send paths work, but the note text is wrong on most pages, the console logs a hydration error on every page, and the panel overflows phone-width screens. I did not check the database rows, the `pnpm check` results, or the Postgres migration.

**What I did**
- Read the diff (`git show HEAD`). It has a note under the textarea that shows "This battle is sent along with your message." whenever the page is not the tutorial, whether or not a battle is open.
- Sent feedback from the tutorial, the home page and a battle page (`/battles/6afbd8e0-7a96-4e11-96bf-35a4f2a84aea`, a round-1 Defeat). Each send returned 204, and the request bodies carried the right `path` and `battleId`.
- Checked the note text, the console, and the panel's position at 390px and 360px.
- Checked the draft race with a 3-second delayed request, using a scripted sequence on the home page and the battle page. Draft B survived in both.
- Reset the viewport emulation afterwards. I opened no new pages; the one tab I used was the existing one, so it is still open.

**Unexplained observation:** in one tool-driven run on the battle page, the second draft ended up empty and the "Thanks" message stayed. The request log showed only "First draft" sent. The scripted re-run did not reproduce it, so I have not counted it as a bug.

**Other observations, not counted as bugs:** the "Thanks" message stays visible after navigating to another page while the textarea is empty.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "The 'Feedback' disclosure is in the banner on /tutorial, /, /run and battle pages. It opens a form with a textarea and a Send button." },
    { "claim": "Sent feedback from the tutorial: 'Thanks, your general reads every message.' shows, Send disables until you type again", "verdict": "works", "evidence": "Tutorial send showed the status line, the textarea was empty and Send was disabled. Typing again re-enabled Send (scripted run: 'Draft B' kept Send enabled)." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "The POSTs returned 204 and the request bodies had the right path and battleId (reqids 342, 347). I did not query the table, so the stored rows are unverified." },
    { "claim": "Bought Spearmen, fought round 1, sent feedback on /battles/<id>: the panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "After Round 1 on /battles/6afbd8e0-…, the note read 'This battle is sent along with your message.' and the send showed 'Thanks, your general reads every message.' The POST body contained battleId 6afbd8e0-…." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Every page load that renders the panel logs '[error] In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' The <div> is inside <p className=\"feedback-note\">. Also a one-time '[issue] A form field element should have an id or name attribute' on the home page, not traced to this PR." },
    { "claim": "Slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With a 3s delayed POST, typing 'Draft B' while 'Draft A' was in flight kept 'Draft B' on the home page and on the battle page. Send was re-enabled and the status cleared. One tool-driven run lost the second draft; not reproduced (see above)." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "The panel is a fixed 360px wide. Measured left edges: battle page at 360px viewport -64px; battle page at 390px -34px; tutorial at 360px -12px (tutorial at 390px 18px). None match the claimed 24px/76px. docScrollWidth equals the viewport, so the overflow is clipped, not scrollable." },
    { "claim": "pnpm check: lint and typecheck pass, server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "not checked", "evidence": "I did not run pnpm check; this task was read-only verification in the browser." },
    { "claim": "pnpm test:postgres skipped (no Docker); migration applied in PGlite and the running game", "verdict": "not checked", "evidence": "Not run. The running game accepted inserts (204 responses), which suggests the table exists in the game's database, but I did not verify the schema." }
  ],
  "bugs": [
    {
      "title": "Feedback note says 'This battle is sent along' on pages with no battle",
      "steps": "Open http://localhost:5173/ (or /run). Click the Feedback speech bubble in the top bar.",
      "expected": "The note appears only on /battles/<id>, or not at all when no battle is open.",
      "actual": "The panel shows 'This battle is sent along with your message.' on the home page and on /run, where no battle is involved. The condition `(battleId || pathname !== \"/tutorial\")` plus the else branch shows the text whenever the page is not the tutorial."
    },
    {
      "title": "Hydration error from <div> inside <p> in the feedback note",
      "steps": "Open any page that renders the top bar (e.g. http://localhost:5173/battles/6afbd8e0-7a96-4e11-96bf-35a4f2a84aea). Check the console. The panel is rendered on load, so no need to open it.",
      "expected": "No console errors from the feedback panel.",
      "actual": "'[error] In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' The offending markup is `<p className=\"feedback-note\"><div>…</div></p>` in FeedbackMenu.tsx, with the <div> inside the <p> on battle pages."
    },
    {
      "title": "Feedback panel runs off the left edge on phone-width screens",
      "steps": "Set the viewport to 390x844 (or 360x800), open http://localhost:5173/battles/6afbd8e0-7a96-4e11-96bf-35a4f2a84aea (or /tutorial), open the Feedback disclosure, and read the .feedback-panel bounding rect.",
      "expected": "The panel fits inside the viewport (the PR claims a left edge of 24px on a battle page at 360px and 76px in the tutorial).",
      "actual": "Left edge at -34px (battle page, 390px), -64px (battle page, 360px), -12px (tutorial, 360px). `.feedback-panel { width: 360px }` has no max-width, so the panel is wider than the viewport at 360px and clipped on the left."
    }
  ],
  "verdict": "request changes"
}
```
