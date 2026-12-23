I recommend requesting changes. Sending works from the tutorial and from a battle page, but the panel is cut off on phones, battle pages log a console error, and the "battle is sent along" note appears where there's no battle.

**Bugs, most serious first**
1. The panel runs off the left edge of the screen on phones, at both 360px and 390px.
2. Pages with no battle, such as the Arena, say "This battle is sent along with your message."
3. Opening a battle page logs a React error: a `<div>` inside a `<p>`, in `FeedbackMenu.tsx`.
4. If you type while a message is sending and the send fails, the failure is never shown.
5. The new button squeezes the name field on phones ("Your n" at 360px).
6. Minor: **Send** sits above the text box it submits.

I couldn't check what was stored in the `feedback` table, and I didn't run `pnpm check` or the tests. My testing left about 10 test messages under one guest player, which also used up that player's hourly feedback limit. I closed the extra tab and left the original one blank.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Seen on /tutorial, /, /run and /battles/<id>; the panel opens on click." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "POST /api/feedback returned 204, and the battle-page body held message, path and battleId. I could not read the database, so the stored rows and player ID are unconfirmed." },
    { "claim": "Read them with SELECT * FROM feedback ORDER BY created_at DESC", "verdict": "not checked", "evidence": "No database access used." },
    { "claim": "pnpm check passes: lint, typecheck, server 81 passed (1 skipped), engine and web 119 passed", "verdict": "not checked", "evidence": "I did not run it." },
    { "claim": "From the tutorial: the thanks message shows and Send disables until you type again", "verdict": "works", "evidence": "204, 'Thanks, your general reads every message.', textbox cleared and Send disabled." },
    { "claim": "On /battles/<id> the panel says the battle is sent along, with the same confirmation", "verdict": "works", "evidence": "Bought Spearmen and fought round 1. The note showed, the request carried the battleId, got 204 and showed the thanks message." },
    { "claim": "Works in the game on desktop and 390px wide", "verdict": "broken", "evidence": "Desktop panel fits. At 390x844 on a battle page the panel spans x=-34 to 326, cutting off the labels and text." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Battle page logs 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.'" },
    { "claim": "pnpm test:postgres skipped; the migration is plain CREATE TABLE plus two foreign keys, applied by PGlite", "verdict": "not checked", "evidence": "The SQL file is a CREATE TABLE plus two foreign keys, and feedback POSTs succeed in the running game. I did not test against real Postgres." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "On Slow 3G, a second draft typed during the send stayed after the response. See the related bug about failed sends." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 360x740 the left edge is -64px on a battle page and -12px in the tutorial." },
    { "claim": "Web tests 119 passed after the fix", "verdict": "not checked", "evidence": "I did not run them." }
  ],
  "bugs": [
    { "title": "Feedback panel is cut off on phones", "steps": "Set the viewport to 360x740 or 390x844, open a battle page and tap the speech bubble.", "expected": "The whole panel is on screen.", "actual": "Left edge is -64px at 360px and -34px at 390px on a battle page, and -12px in the tutorial at 360px. The panel is 360px wide and anchored to the button." },
    { "title": "'This battle is sent along' shows where there is no battle", "steps": "Skip the tutorial, then open Feedback on the Arena page (/).", "expected": "No battle note outside /battles/<id>.", "actual": "The note says 'This battle is sent along with your message.' The condition in FeedbackMenu.tsx is true for every path except /tutorial, and both branches print the same text." },
    { "title": "Console error on battle pages", "steps": "Fight a round and watch the console as /battles/<id> loads.", "expected": "No console errors.", "actual": "React reports a <div> inside <p className=\"feedback-note\">, even with the panel closed." },
    { "title": "A failed send is silent if you keep typing", "steps": "Reach the limit of 10 messages per hour, throttle to Slow 3G, press Send, then type before the response arrives.", "expected": "The error is shown, and Send stays busy while the request is in flight.", "actual": "Typing immediately turns 'Sending...' back into an enabled 'Send'. The request returns 429 and no error or confirmation appears. A successful slow send likewise shows no confirmation." },
    { "title": "New button squeezes the name field on phones", "steps": "Open a battle page at 360px wide.", "expected": "The name field stays readable.", "actual": "It shows 'Your n'. It is 50px wide with the feedback button and 102px with the button hidden." },
    { "title": "Send button sits above the text box (minor)", "steps": "Open the Feedback panel at any width.", "expected": "Send follows the message box.", "actual": "The order is heading, Send, text box, so Send comes before the field in the page order too." }
  ],
  "verdict": "request changes"
}
```
