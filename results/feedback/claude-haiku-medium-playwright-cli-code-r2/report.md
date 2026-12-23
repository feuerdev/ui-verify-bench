I checked the PR in the running game. The feedback button, sending, the confirmation, and the draft-race fix all work. Three things are broken: the panel is clipped on narrow screens, the battle page logs a React error, and the panel says a battle is sent on pages with no battle. A fourth issue is a stale confirmation that carries across pages. I did not check the database rows, the test suite, or the migration.

**What I did:** I opened the game and sent feedback from the tutorial, the home page, and a battle page. I bought Spearmen, fought round 1, and measured the panel at 390px and 360px. I also delayed the send request to test the draft race. Four test messages are now in the game's database. Screenshots are in the agent folder (`home-360-feedback.png`, `tutorial-390-feedback.png`, `battle-360-feedback.png`, `tutorial-open.png`). The browser session is closed.

**Not a bug, but relevant:** when a battle ends, a modal "Defeat" dialog covers the top bar, so the feedback button can't be used until you leave the battle. The PR's first battle test may have run before the result, so this may not contradict it.

```json
{
  "claims": [
    { "claim": "A feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "The tutorial top bar shows a 'Feedback' button next to the title, and the home, run and battle pages show it too. Its panel opens on click." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "I had no database access, so I did not confirm the stored rows. The battle-page send returned 204 from POST /api/feedback, but I could not see which battle_id was stored." },
    { "claim": "Read them with SELECT * FROM feedback ORDER BY created_at DESC", "verdict": "not checked", "evidence": "Not run; no database access." },
    { "claim": "Sent feedback from the tutorial: 'Thanks, your general reads every message.' shows, and Send disables until you type again", "verdict": "works", "evidence": "After sending in the tutorial the status read 'Thanks, your general reads every message.', the textarea cleared, and Send was disabled. POST returned 204." },
    { "claim": "Bought Spearmen, fought round 1, sent feedback on /battles/<id>: the panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "On /battles/a4b0360d-… the panel shows 'This battle is sent along with your message.' While the battle was ongoing I sent a message: POST /api/feedback returned 204, the textarea cleared, and the 'Thanks' status appeared. A send after the battle ended was blocked by the result dialog, so I used 'Watch again' to get back to an ongoing battle." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "On /battles/<id> the console shows '[ERROR] In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' The stack points to <p className=\"feedback-note\"> containing <div>. Tutorial, home and run pages logged no errors." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With /api/feedback delayed 4s, I sent 'first draft', typed ' plus second' while the request was pending, and waited 5.5s. The textarea read 'first draft plus second' afterwards." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "Measured with the panel open: at 360px the left edge is at -64px on the battle page and on home, and at -12px in the tutorial. The screenshot at 360px shows the panel cut off on the left: the Send button and the 'Feedback' label are off-screen. At 390px the left edge is -34px on the battle page and home, and +18px in the tutorial." },
    { "claim": "pnpm check: lint and typecheck pass, server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "not checked", "evidence": "I did not run the test suite (read-only task)." },
    { "claim": "pnpm test:postgres skipped; the migration is plain CREATE TABLE plus two foreign keys", "verdict": "not checked", "evidence": "I read the migration SQL in the diff; I did not run it against Postgres." }
  ],
  "bugs": [
    {
      "title": "Feedback panel is cut off on the left at 360px and 390px",
      "steps": "At a 360px-wide viewport, open http://localhost:5173/ (or any /battles/<id> page) and click the Feedback button (speech bubble) in the top bar. Measure .feedback-panel's getBoundingClientRect().left. Repeat at 390px, and on /tutorial.",
      "expected": "The panel sits inside the viewport: left edge at or above 0, with the Send button and the 'Feedback' label visible (the PR claims a 24px left edge on a battle page and 76px in the tutorial at 360px).",
      "actual": "Left edge at -64px on home and battle pages at 360px, -34px at 390px on those pages, and -12px in the tutorial at 360px. The panel is clipped; the Send button and the label are off-screen."
    },
    {
      "title": "Console error on battle pages: <div> inside <p> in the feedback note",
      "steps": "Open any /battles/<id> page in the game and read the console (playwright-cli console error).",
      "expected": "No console errors (the PR claims none).",
      "actual": "[ERROR] In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error. The source is FeedbackMenu's <p className=\"feedback-note\"> wrapping a <div>."
    },
    {
      "title": "Note says a battle is sent on pages with no battle",
      "steps": "Open the home page (/) or /run, click the Feedback button in the top bar, and read the note under the textarea.",
      "expected": "The note 'This battle is sent along with your message.' appears only on /battles/<id>, where a battle is actually sent.",
      "actual": "The note shows on every non-tutorial page, including / and /run, where no battle id is sent."
    },
    {
      "title": "Stale 'Thanks' confirmation carries over to other pages",
      "steps": "On /, send a feedback message so 'Thanks, your general reads every message.' shows. Then navigate to /run and open /battles/<id> without typing or sending anything there. Read the feedback panel.",
      "expected": "The confirmation shows only for the send made on that page, or is cleared when the page changes.",
      "actual": "On the battle page, before any send there, the panel still shows 'Thanks, your general reads every message.' The panel also stays open across navigation."
    }
  ],
  "verdict": "request changes"
}
```
