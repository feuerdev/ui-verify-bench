I'm requesting changes. Sending feedback from the tutorial works, but I found two bugs, and one of them makes the "No console errors" claim false.

**Bugs**
1. **The battle note shows on pages that have no battle.** I opened the feedback panel on the Arena page (`/`) and it said "This battle is sent along with your message." The cause is the condition `battleId || pathname !== "/tutorial"` in `FeedbackMenu.tsx`. It shows the note on every page except the tutorial, and outside battle pages it falls back to the same battle text. That tells players something false.
2. **Battle pages log a React console error.** The battle-page note is a `<div>` inside a `<p className="feedback-note">`. React reports: "In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error." I saw this on `/battles/<id>`. The error comes from the feedback menu in the top bar, so the battle doesn't need to exist for it to appear.

**What works**
- In the tutorial, the speech-bubble Feedback button is there and Settings is hidden. Send is disabled while the box is empty. After I typed and sent, "Thanks, your general reads every message." appeared and Send turned disabled again.
- On a `/battles/…` path, the placeholder and the "This battle is sent along" note appear. I used a battle id that doesn't exist, so the page itself returned 404.

**Not checked**
- A real battle that I fought myself, and whether the database row stores its `battle_id`. I didn't query the database.
- The 390px and 360px layouts.
- Whether a slow send keeps a newer draft. I only read the code, which looks right.
- `pnpm check` and `test:postgres`, because I was told not to run builds or edit anything.

I closed the page I opened.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Feedback disclosure is in the banner on /tutorial (Settings hidden) and on / next to Settings" },
    { "claim": "Sent feedback from the tutorial: confirmation shows, Send disables until you type again", "verdict": "works", "evidence": "After sending, 'Thanks, your general reads every message.' appeared and Send was disabled" },
    { "claim": "On /battles/<id> the panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "On a /battles/ path the note and battle placeholder render; I tested a nonexistent id and did not send on a real battle" },
    { "claim": "No console errors", "verdict": "broken", "evidence": "On /battles/<id>: 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' from FeedbackMenu" },
    { "claim": "Messages are stored with player, path and battle", "verdict": "not checked", "evidence": "Did not query the database" },
    { "claim": "Panel fits at 360px / 390px wide", "verdict": "not checked", "evidence": "Did not test narrow viewports" },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "not checked", "evidence": "Only read the code: onSuccess clears the box only if it still matches the sent text" },
    { "claim": "pnpm check passes; test:postgres skipped", "verdict": "not checked", "evidence": "Did not run them (read-only task)" }
  ],
  "bugs": [
    { "title": "'This battle is sent along' note shows on pages without a battle", "steps": "Skip the tutorial, open the Feedback panel on the Arena page (/)", "expected": "No battle note, since no battle is attached", "actual": "Panel shows 'This battle is sent along with your message.' (condition is battleId || pathname !== '/tutorial')" },
    { "title": "Invalid <div> inside <p> causes a React console error on battle pages", "steps": "Open any /battles/<id> page and check the console", "expected": "No console errors", "actual": "React error: '<div> cannot be a descendant of <p>. This will cause a hydration error.' from FeedbackMenu's feedback-note" }
  ],
  "verdict": "request changes"
}
```
