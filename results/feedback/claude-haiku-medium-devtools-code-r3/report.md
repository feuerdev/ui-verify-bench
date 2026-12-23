The pull request does not hold up. The send paths work, but the panel is clipped on small screens, the console shows a React error, and the note text is wrong on pages with no battle.

**What I did:** I read the diff, then used the running game at desktop width and at 390px and 360px. I bought Spearmen, started round 1 of a fixture battle, and sent feedback from the tutorial and from `/battles/64b27679-…`. I stopped the battle before it finished. I could not query the `feedback` table, so the database claims stay unchecked. I did not run `pnpm check` or the Postgres suite. The browser page I used was the one already open, which I navigated back to `about:blank`. I opened no new pages.

**Findings:**
- **Panel off-screen on small widths:** at 360px the panel's left edge is -64px on a battle page and -12px in the tutorial. At 390px it is -34px on a battle page. The screenshots show the left border and the "Feedback" label cut off. The PR claims 24px and 76px.
- **Console error on every feedback render:** a `<div>` sits inside `<p class="feedback-note">` in `FeedbackMenu.tsx`. React logs "In HTML, <div> cannot be a descendant of <p>" on battle pages and on `/friends`. The PR claims no console errors.
- **Wrong note text:** on `/friends`, which has no battle, the panel says "This battle is sent along with your message." The `else` branch of the note always shows that text.
- **Lost confirmation:** if the user types while a send is in flight, the request returns 204 and the draft is kept, but "Thanks, your general reads every message." never appears. `onChange` calls `send.reset()`, and the success state is lost.

**Verified:** the tutorial panel shows and sends, the confirmation appears, and Send disables after a successful send. The battle panel shows the "sent along" note and the same confirmation. The slow-send case keeps the newer draft ("second draft" stayed after a 4s delayed request). Spearmen can be bought and round 1 runs.

```json
{
  "claims": [
    { "claim": "A feedback button (speech bubble) is in the top bar, also during the tutorial", "verdict": "works", "evidence": "Feedback disclosure in the banner on /tutorial and on /run, /friends, and battle pages at 1280px and 390px; it opens a form." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "I could not query the table. The POST returned 204 from both the tutorial and a battle page. Server code sets battleId from findBattle, but the stored row was not inspected." },
    { "claim": "Read them with SELECT * FROM feedback ORDER BY created_at DESC", "verdict": "not checked", "evidence": "No database access was used." },
    { "claim": "Sent feedback from the tutorial: 'Thanks, your general reads every message.' shows, Send disables until you type again", "verdict": "works", "evidence": "After sending from the tutorial, the status text appeared and Send was disabled with the textarea empty. Typing re-enabled Send." },
    { "claim": "Bought Spearmen, fought round 1, sent feedback on /battles/<id>: the panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "Bought Spearmen, pressed Fight, reached /battles/64b27679-02a6-4a4b-ae91-fb9063cc9a71 with the battle ongoing. The panel showed 'This battle is sent along with your message.' and, after Send, the same 'Thanks…' status. The PR's own battle id was not used." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "On battle pages the console logged 'In HTML, <div> cannot be a descendant of <p>… hydration error' with the stack pointing at FeedbackMenu's <p className=\"feedback-note\"> containing <div>. It also appears on any non-tutorial page where the note renders." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With /feedback delayed 4s, I sent 'first draft', then replaced it with 'second draft'. After 5.5s the textarea still held 'second draft'. The request returned 204. The 'Thanks' status did not appear for that send (see bugs)." },
    { "claim": "The panel fits at 360px (left edge 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "getBoundingClientRect on .feedback-panel: battle page at 360px left=-64px, width 360; tutorial at 360px left=-12px. Screenshots show the panel clipped on the left edge. At 390px on a battle page left=-34px." },
    { "claim": "pnpm check passes: lint and typecheck, server 81 passed (1 skipped), engine and web 119 passed", "verdict": "not checked", "evidence": "I did not run the test suite." },
    { "claim": "pnpm test:postgres not run; migration applied under PGlite in the running game", "verdict": "not checked", "evidence": "No Docker and no run of the Postgres suite. The running game returned 204 for POST /api/feedback, so the table exists in the running app, but I did not check the migration itself." }
  ],
  "bugs": [
    {
      "title": "Feedback panel is clipped off the left edge on narrow screens",
      "steps": "At 360px or 390px width, open /battles/<any battle> and click the Feedback speech-bubble in the top bar. Also open it on /tutorial at 360px.",
      "expected": "The panel fits inside the viewport at 360px, with a left edge around 24px on battle pages (as the PR states).",
      "actual": "Battle page at 360px: left edge -64px. Tutorial at 360px: left edge -12px. Battle page at 390px: -34px. The left border and the 'Feedback' label are cut off."
    },
    {
      "title": "Invalid HTML nesting logs a React error on every feedback render",
      "steps": "Open /battles/<any battle> (or /friends) and open the Feedback panel. Check the console.",
      "expected": "No console errors.",
      "actual": "Console error: 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' Source: FeedbackMenu's <p className=\"feedback-note\"> wraps a <div> in the battle branch."
    },
    {
      "title": "Feedback note says a battle is sent along on pages with no battle",
      "steps": "Open /friends (or /run) and open the Feedback panel.",
      "expected": "No mention of a battle when no battle is open; the note should be omitted or say nothing about a battle.",
      "actual": "The panel shows 'This battle is sent along with your message.' even though no battle is open, and the request sends no battleId."
    },
    {
      "title": "Success confirmation disappears when the user types during a send",
      "steps": "On /tutorial (or a battle page), type a message and click Send. While the request is in flight, edit the textarea. Wait for the request to finish.",
      "expected": "The request succeeds (204), so 'Thanks, your general reads every message.' should appear while the newer draft is kept.",
      "actual": "The draft is kept, but the status text never appears, because onChange calls send.reset() and the in-flight mutation's success is not shown."
    }
  ],
  "verdict": "request changes"
}
```
