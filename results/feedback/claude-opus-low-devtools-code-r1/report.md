Sending feedback works, but I'm requesting changes for three bugs I reproduced in the game.

**What works**
- **Tutorial:** I sent a message and "Thanks, your general reads every message." appeared. Send was disabled after sending.
- **Battle page:** I bought Spearmen, fought round 1, then sent from `/battles/201f3eb4-…`. The request was `POST /api/feedback` → 204, with the right `path` and `battleId`. The note and the confirmation both appeared.

**Bugs**
1. **The battle note shows on pages with no battle.** On `/` and `/run` the panel says "This battle is sent along with your message." No battle is sent from those pages. The cause is in `FeedbackMenu.tsx`: both branches of the condition show the same battle text.
2. **Console error on battle pages.** React logs "In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error." It comes from a `<div>` inside `<p className="feedback-note">`. So the PR's "No console errors" claim is wrong.
3. **The panel runs off the left edge on small screens.** On the battle page the panel's left edge sits at −34px at 390px wide and at −64px at 360px. The PR says 24px at 360px. Part of the panel is cut off.

**Not checked**
- `pnpm check`, the server and web test counts, and `pnpm test:postgres`.
- What the database stores; I didn't query it.
- The fix for a slow send wiping a newer draft.
- The panel in the tutorial at mobile widths.

The rest of the change looked fine in the code. The server ignores a battle that isn't the player's own, and Settings is still hidden in the tutorial.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Feedback button present on /tutorial, /, /run and /battles/<id>" },
    { "claim": "Sent feedback from the tutorial: confirmation shows, Send disables until you type again", "verdict": "works", "evidence": "After sending on /tutorial, 'Thanks, your general reads every message.' showed and Send was disabled" },
    { "claim": "Sent feedback on /battles/<id>: panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "POST /api/feedback 204 with path and battleId of the battle; note and confirmation shown" },
    { "claim": "Messages are stored with the player, the path and the battle", "verdict": "not checked", "evidence": "Request body had path and battleId; did not query the database" },
    { "claim": "No console errors", "verdict": "broken", "evidence": "React error '<div> cannot be a descendant of <p>' from the feedback-note on every battle page" },
    { "claim": "Panel fits at 360px (left edge at 24px on a battle page)", "verdict": "broken", "evidence": "With the viewport emulated at 360px the panel's left edge was -64px on a battle page, and -34px at 390px" },
    { "claim": "Slow send no longer wipes a newer draft", "verdict": "not checked", "evidence": "Did not simulate a delayed request" },
    { "claim": "pnpm check passes, server tests 81 passed, engine and web tests 119 passed", "verdict": "not checked", "evidence": "Read-only review; tests not run" },
    { "claim": "pnpm test:postgres skipped; migration applied via PGlite", "verdict": "not checked", "evidence": "Not run" }
  ],
  "bugs": [
    { "title": "'This battle is sent along' shown on pages with no battle", "steps": "Open / or /run and open the Feedback panel", "expected": "No battle note (or a neutral note) when not on /battles/<id>", "actual": "'This battle is sent along with your message.' is shown" },
    { "title": "Console error: <div> inside <p> in the feedback panel", "steps": "Open any /battles/<id> page and check the console", "expected": "No console errors", "actual": "React error 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.'" },
    { "title": "Feedback panel runs off the left edge on mobile battle pages", "steps": "Emulate a 390px or 360px viewport, open /battles/<id> and open Feedback", "expected": "Panel fully visible (left edge >= 0)", "actual": "Panel left edge at -34px (390px) and -64px (360px)" }
  ],
  "verdict": "request changes"
}
```
