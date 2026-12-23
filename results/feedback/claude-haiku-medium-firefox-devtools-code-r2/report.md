Verdict: request changes. The feedback send works in both the tutorial and a battle, but the panel overflows the left edge at 360px and the note on non-battle pages is wrong.

**What I did**
- Read the commit diff, then used the existing browser tab (no new tabs opened).
- Sent feedback from the tutorial, from a battle page, and from a delayed send with a second draft typed during the wait. These are real rows in the game's database.
- Played a Bronze run: took Mercenary Captain, bought Spearmen, went to the fight, and lost round 1. My battle was `/battles/3f74b2d1-…`, not the `47fbf534-…` in the PR.
- Checked the layout at 1366px, 390px and 360px.
- Not checked: the database rows themselves (I have no SQL access here), `pnpm check`, and `pnpm test:postgres`.

**Observations**
- Tutorial: the speech-bubble button is in the top bar. Sending "Thanks, your general reads every message." showed, the textarea cleared, and Send was disabled. `POST /api/feedback` returned 204. The battle note is hidden in the tutorial.
- Battle page: the request body included `"battleId":"3f74b2d1-…"` and `"path":"/battles/3f74b2d1-…"`. The same confirmation appeared.
- Home page (`/`, Arena): the panel shows "This battle is sent along with your message." with no battle open. A screenshot confirms this. The code in `FeedbackMenu.tsx` shows the note on every non-tutorial page, and its non-battle branch uses the same wording.
- Slow send: with a 4-second delay on the request, I typed a second draft while the first was pending. The second draft survived. The first request completed with 204. The "Thanks" line did not show in this case, because typing resets the mutation state.
- Layout: the panel's left edge is at -64px on a battle page at 360px and at -12px in the tutorial at 360px. Both overflow the viewport, so the PR's "fits at 360px" claim does not hold for my run. At 390px a battle page is at -34px, and the tutorial is at 18px.
- Console: no error-level messages during the session.
- Minor markup issue: the note renders a `<div>` inside a `<p>` (seen in the snapshot). I did not treat it as a bug.

```json
{
  "claims": [
    { "claim": "A feedback button (speech bubble) is in the top bar, also during the tutorial", "verdict": "works", "evidence": "Speech-bubble summary 'Feedback' is in the header on /tutorial and on /, and opens the panel." },
    { "claim": "Messages are stored in a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "The POSTs returned 204 and the request bodies carried path and battleId, but I had no SQL access to read the feedback table, so the stored rows are unverified." },
    { "claim": "Tutorial: sending shows 'Thanks, your general reads every message.' and Send disables until you type again", "verdict": "works", "evidence": "After sending from /tutorial the status text showed, the textarea was empty, and the submit button was disabled (sendDisabled: true)." },
    { "claim": "Bought Spearmen, fought round 1, then sent feedback on /battles/<id>: the panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "Recruited Spearmen, ran round 1 to a defeat, reloaded /battles/3f74b2d1-679e-4487-bb77-aee7ba928362, and the panel showed 'This battle is sent along with your message.' Sending showed 'Thanks, your general reads every message.' (The PR's 47fbf534 id was not reproduced; my battle id differs.)" },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "Patched fetch to delay /api/feedback by 4s, sent 'First draft', then typed 'Second draft typed while the first is sending' while pending. After completion the textarea still held the second draft; the first request returned 204." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 360px the .feedback-panel left edge is -64px on /battles/3f74b2d1-… and -12px on /tutorial; the tutorial screenshot shows the panel's left border cut off by the viewport. The PR's 24px and 76px figures were not reproduced." },
    { "claim": "Migration applied in the running game (PGlite)", "verdict": "works", "evidence": "Feedback inserts returned 204, which requires the feedback table to exist in the running game. Table contents were not checked." },
    { "claim": "No console errors", "verdict": "works", "evidence": "list_console_messages with level=error returned no messages for the session (checked after the battle send and after the tutorial send)." },
    { "claim": "pnpm check passes (lint, typecheck, server 81 passed / 1 skipped, engine and web 119 passed)", "verdict": "not checked", "evidence": "I did not run pnpm check; my checks were limited to the running game." },
    { "claim": "pnpm test:postgres skipped (no Docker)", "verdict": "not checked", "evidence": "Not run." }
  ],
  "bugs": [
    {
      "title": "Feedback panel on non-battle pages says a battle is being sent",
      "steps": "1. Open http://localhost:5173/ (Arena, no battle open). 2. Click the speech-bubble 'Feedback' summary in the top bar.",
      "expected": "No battle note, since no battle is open (or wording that doesn't claim one is sent). The note belongs only on /battles/<id>.",
      "actual": "The panel shows 'This battle is sent along with your message.' The condition in FeedbackMenu.tsx shows the note on every page except /tutorial, and the non-battle branch uses the same wording."
    },
    {
      "title": "Feedback panel overflows the left edge of the viewport at 360px",
      "steps": "1. Set the viewport to 360px wide. 2. Open /tutorial or /battles/<id>. 3. Click the speech-bubble 'Feedback' summary.",
      "expected": "The 360px-wide panel sits inside the viewport (left edge >= 0), as the PR states (24px on a battle page, 76px in the tutorial).",
      "actual": "Panel left edge is -64px on a battle page and -12px in the tutorial; the left border is clipped. At 390px a battle page is at -34px."
    }
  ],
  "verdict": "request changes"
}
```
