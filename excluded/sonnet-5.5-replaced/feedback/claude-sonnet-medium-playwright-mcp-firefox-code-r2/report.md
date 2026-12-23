Verdict: request changes. Feedback sending works in the tutorial and on a battle page, but I found two bugs: a wrong note on non-battle pages and a clipped panel at 390px on a battle page.

I could not check what the database stores. Nothing was inspected directly, so the `feedback` rows (player, path, battle) are not checked. I also did not run `pnpm check` or the tests, test a delayed send, or try 360px.

**What I saw:**
- **Tutorial:** the speech-bubble button is in the top bar. I sent a message and got "Thanks, your general reads every message." The textarea cleared and Send stayed disabled. The panel at 390px fit (left 18, right 378).
- **Battle page:** I skipped the tutorial, took Iron Discipline, bought Spearmen and fought round 1 (`/battles/a1af1e1d-…`). The placeholder read "What happened in this battle?" and the note said the battle is sent along. Sending showed the same confirmation.
- **Console:** 0 errors throughout (warnings only).

**Bugs:**
- **Wrong note on the home page:** `FeedbackMenu.tsx` shows "This battle is sent along with your message." on every page except `/tutorial`, including `/` and `/run`. On `/` I saw that text even though no battle is attached. The code also puts a `<div>` inside a `<p>`, which is invalid HTML.
- **Panel clipped at 390px on a battle page:** the panel's left edge was at −34px, so "Feedback", "Send" and the confirmation text are cut off. The PR says the panel fits at 360px, with its left edge at 24px on a battle page. At 390px the clipping contradicts that.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Button visible in the top bar on /tutorial, /, /run and /battles/<id>." },
    { "claim": "Sent feedback from the tutorial: confirmation shows, Send disables until you type again", "verdict": "works", "evidence": "Typed 'Test one' on /tutorial and sent. 'Thanks, your general reads every message.' appeared, the textarea cleared and Send was disabled." },
    { "claim": "On /battles/<id> the panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "On /battles/a1af1e1d-… the placeholder read 'What happened in this battle?' and the note said the battle is sent along. Sending showed the same confirmation." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on a battle page, the battle", "verdict": "not checked", "evidence": "I did not read the database and may not call the API directly. I only saw the UI confirmation." },
    { "claim": "No console errors", "verdict": "works", "evidence": "0 errors in the console on the tutorial, home, run and battle pages. Only warnings appeared." },
    { "claim": "Panel fits on narrow screens (390px wide; 360px stated in the PR)", "verdict": "broken", "evidence": "At 390px on a battle page the panel's left edge was at -34px and its text was clipped. On the tutorial at 390px it fit (left 18, right 378). I did not test 360px." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "not checked", "evidence": "I did not test a delayed request." },
    { "claim": "pnpm check: lint, typecheck and tests pass", "verdict": "not checked", "evidence": "I did not run it, as the task was to verify in the running game." }
  ],
  "bugs": [
    {
      "title": "Feedback panel says a battle is sent along on non-battle pages",
      "steps": "Skip the tutorial so you land on /. Click the speech-bubble feedback button in the top bar. Do the same on /run.",
      "expected": "No battle note, as in the tutorial, or a note that only a page is sent. Only /battles/<id> should say a battle is sent along.",
      "actual": "The panel says 'This battle is sent along with your message.' on / and /run, where no battle is attached. The code renders this for any path other than /tutorial, and nests a <div> inside a <p>."
    },
    {
      "title": "Feedback panel clipped off the left edge at 390px on a battle page",
      "steps": "Open a battle page (/battles/<id>), resize the viewport to 390px wide, open the feedback panel.",
      "expected": "The whole panel is visible within the viewport. The PR says its left edge is at 24px at 360px.",
      "actual": "The panel's left edge is at -34px, so the 'Feedback' label, the Send button and the confirmation text are cut off. The panel is anchored to the top-bar button and is 360px wide."
    }
  ],
  "verdict": "request changes"
}
```
