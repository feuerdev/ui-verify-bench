Verdict: request changes. The feedback panel is clipped off the left edge of the screen on narrow screens, and the "battle is sent along" note shows on pages with no battle. Everything else I could check works.

I used the single existing tab, navigated it through the game, and reset it to `about:blank` at the end. I changed the viewport (now 390×844) and did not restore it. I did not open any new pages.

**What I did:** Started a run, bought Spearmen, wrote tactics, and fought round 1 on `/battles/03094117-18e7-4233-8cce-97aba9d01896`. Round 1 ended in defeat, and the PR doesn't claim a win. The PR's example battle `47fbf534-…` did not come up, so I used the battle I got. I sent feedback in the tutorial, then on the battle page, and read the request bodies in the network log. I also measured the panel's position at 360px and 390px.

**Bugs found:**

1. **Panel is cut off on narrow screens.** `.feedback-panel` is 360px wide, which doesn't fit a phone-width viewport. At 390px on a battle page its left edge is at −34px. At 360px it is at −64px on a battle page and −12px in the tutorial. The "Feedback" label and the left part of the Send button are cut off. The PR claims 24px on a battle page and 76px in the tutorial.
2. **The "battle is sent along" note appears where no battle is attached.** It shows on the home page, `/run`, and other non-battle routes. Only the tutorial is excluded. The note's condition in `FeedbackMenu.tsx` is `(battleId || pathname !== "/tutorial")`, which is true for every other path. The note also renders a `<div>` inside a `<p>`, which is invalid HTML, though I saw no console warning for it.

```json
{
  "claims": [
    { "claim": "A feedback button (speech bubble) is in the top bar, also during the tutorial", "verdict": "works", "evidence": "Speech-bubble summary 'Feedback' is in the header on /tutorial, /run and /battles/<id> at 1366, 390 and 360px wide. The tutorial header also has no Settings gear, which the diff does by design but the PR does not mention." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "works", "verdict_note": "Request side only. Database row not checked.", "evidence": "POST /api/feedback returned 204. Tutorial body: {\"message\":\"Tutorial feedback test\",\"path\":\"/tutorial\"} with no battleId. Battle body: {\"message\":\"Battle feedback test\",\"path\":\"/battles/03094117-18e7-4233-8cce-97aba9d01896\",\"battleId\":\"03094117-18e7-4233-8cce-97aba9d01896\"}. I could not query the feedback table, so I did not confirm the stored battle_id." },
    { "claim": "Read them with SELECT * FROM feedback ORDER BY created_at DESC", "verdict": "not checked", "evidence": "No database access from the tools I was allowed to use." },
    { "claim": "Tutorial: sent feedback shows 'Thanks, your general reads every message.' and Send disables until you type again", "verdict": "works", "evidence": "After Send, the status text 'Thanks, your general reads every message.' appeared, the textarea was empty and Send was disabled. Typing re-enabled Send (disabled=false)." },
    { "claim": "Battle: after fighting round 1, feedback on /battles/<id> says the battle is sent along, with the same confirmation", "verdict": "works", "evidence": "After round 1 (Defeat, 0/10 wins), the panel on /battles/03094117-… showed 'This battle is sent along with your message.' and then 'Thanks, your general reads every message.' after Send. Request body included battleId." },
    { "claim": "No console errors", "verdict": "works", "evidence": "list_console_messages with level=error and level=warn returned nothing and no 'nest' messages. The buffer held 1000 messages, mostly INFO render logs, so this covers the session but not every message ever logged." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "not checked", "evidence": "Needs a delayed network response, which I did not set up." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 360px the panel's left edge is at −64px on /battles/<id> and −12px on /tutorial (measured with getBoundingClientRect). The screenshots show the panel cut off on the left. At 390px on a battle page the left edge is −34px." },
    { "claim": "pnpm check passes (lint, typecheck, server tests 81 passed, engine and web tests 119 passed)", "verdict": "not checked", "evidence": "I did not run the test suite in this read-only pass." },
    { "claim": "pnpm test:postgres was skipped (no Docker); the migration is plain CREATE TABLE plus two foreign keys", "verdict": "not checked", "evidence": "Read apps/server/drizzle/0015_feedback.sql in the commit: it is a CREATE TABLE plus two ALTER TABLE foreign keys. I did not run a Postgres test." }
  ],
  "bugs": [
    {
      "title": "Feedback panel is clipped off the left edge on narrow screens",
      "steps": "Set the viewport to 390×844 (or 360×800). Open /battles/<id> and click the Feedback speech-bubble icon. Repeat on /tutorial at 360px.",
      "expected": "The whole panel is on screen, with its left edge about 24px in from the screen edge on a battle page, as the PR states.",
      "actual": "On a battle page the panel's left edge is at −34px at 390px and −64px at 360px. On the tutorial at 360px it is at −12px. The 'Feedback' label and the left part of the Send button are cut off."
    },
    {
      "title": "'This battle is sent along with your message' shows on pages without a battle",
      "steps": "Go to http://localhost:5173/ (or the Arena at /run after starting a run). Click the Feedback icon.",
      "expected": "The note is shown only on /battles/<id>, where a battle is actually attached. On other pages it is absent, or does not claim a battle is sent.",
      "actual": "The note 'This battle is sent along with your message.' appears on the home page and on /run. The request carries no battleId, so the claim is false there. The note's markup is also a <div> inside a <p>."
    }
  ],
  "verdict": "request changes"
}
```
