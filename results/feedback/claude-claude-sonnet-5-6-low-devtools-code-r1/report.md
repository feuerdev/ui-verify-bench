**Request changes.** Sending works, but the panel is cut off on phones, pages with no battle say one is being sent, and battle pages log a console error.

**Bugs, most serious first**
1. **The panel runs off the left edge on phones.** Its left edge was at -34px at 390px, -64px on a battle page at 360px, and -12px in the tutorial at 360px. The labels and start of the text are cut off. The PR says 24px and 76px.
2. **"This battle is sent along with your message." shows where there's no battle.** I saw it on `/`, `/run` and `/friends`. The condition in `FeedbackMenu.tsx` is true on every page except the tutorial.
3. **Battle pages log a console error:** `<div> cannot be a descendant of <p>`. It comes from the same note.
4. **Typing during a slow send re-enables Send and drops the confirmation.** The new draft is kept, but nothing says the first message went, and a second send is possible while the first is in flight. The cause is `send.reset()` in `onChange`.
5. **Send sits above the message box** (cosmetic), because the button comes before the textarea in the form.

**Other notes**
- My first click on Send on the battle page, while the replay was ending, sent no request. The second click worked. I didn't reproduce it, so I haven't counted it as a bug.
- With the network offline, the button stayed on "Sending..." and the draft was kept. I didn't check what happens after reconnecting, or the message for a server error.
- I couldn't read the `feedback` table, so stored rows, player and battle link are unconfirmed.
- I ran lint, typecheck and tests in the code folder. pnpm did a quick dependency install first, and `git status` was clean afterwards. I edited no files and closed the page I opened.

```json
{
  "claims": [
    { "claim": "Feedback button in the top bar, also during the tutorial", "verdict": "works", "evidence": "Speech bubble button present on /tutorial, /, /run, /friends and a battle page." },
    { "claim": "Messages go into the feedback table with player, path and battle", "verdict": "not checked", "evidence": "POST /api/feedback returned 204, and the battle request body had path and battleId. The table itself could not be read." },
    { "claim": "pnpm check: lint and typecheck pass, server 81 passed (1 skipped), engine and web 119 passed", "verdict": "works", "evidence": "Lint and typecheck passed. vitest with --maxWorkers=1: 200 passed, 1 skipped, which matches 81 + 119." },
    { "claim": "Tutorial send shows the thanks message and Send disables until you type again", "verdict": "works", "evidence": "204, 'Thanks, your general reads every message.', textbox cleared, Send disabled." },
    { "claim": "Battle page says the battle is sent along, with the same confirmation", "verdict": "works", "evidence": "After buying Spearmen and fighting round 1, the note and thanks message showed and battleId was in the request. The same note also wrongly shows on non-battle pages." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "'<div> cannot be a descendant of <p>' hydration error on the battle page." },
    { "claim": "pnpm test:postgres skipped; migration applies in PGlite", "verdict": "not checked", "evidence": "Postgres tests were not run. PGlite server tests passed and the running game accepted feedback." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "On Slow 3G, 'second draft' stayed in the box after the first send returned 204." },
    { "claim": "Panel fits at 360px (left edge 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 360px the left edge was -64px on a battle page and -12px in the tutorial." }
  ],
  "bugs": [
    { "title": "Feedback panel clipped off the left edge on phones", "steps": "Set a 360px or 390px viewport and open Feedback on a battle page, /friends or the tutorial.", "expected": "The whole panel is on screen.", "actual": "Left edge at -34px (390px), -64px (360px battle) and -12px (360px tutorial); text is cut off." },
    { "title": "'This battle is sent along' shown where there is no battle", "steps": "Open Feedback on /, /run or /friends.", "expected": "No battle note.", "actual": "The panel says this battle is sent along with your message." },
    { "title": "Console error from <div> inside <p>", "steps": "Open a /battles/<id> page with the console open.", "expected": "No errors.", "actual": "React error: <div> cannot be a descendant of <p>, will cause a hydration error." },
    { "title": "Typing during a slow send re-enables Send and loses the confirmation", "steps": "On Slow 3G, send a message, then type a new one before it returns.", "expected": "Send stays disabled while the request is in flight, and the first send is confirmed.", "actual": "Button returns to an enabled 'Send' and no thanks message appears after the 204." },
    { "title": "Send button sits above the message box", "steps": "Open Feedback on any page.", "expected": "Send below the textarea.", "actual": "Send is between the 'Feedback' label and the textarea." }
  ],
  "verdict": "request changes"
}
```
