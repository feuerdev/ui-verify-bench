I've finished testing and closed the pages I opened. **My verdict is to request changes.** Sharing works and stays private, but the dialog strangers see names the wrong winner.

I played one Arena battle and one room battle, and opened both links as a separate guest.

**Bugs**
1. **Wrong winner for strangers:** the dialog named the loser in both battles, while the header behind it named the real winner. The cause is a swapped condition in `apps/web/src/screens/battle/Result.tsx:97`.
2. **Console error on result dialogs:** the page requests `/api/rooms/null` and gets a 404. This happens to strangers on any battle and to the player on Arena battles. `RoomScore` now renders whenever `round` is set, even without a room code (`Result.tsx:118`).
3. **"Watch again" cut off at 390px:** in the player's Arena dialog, the button starts 42px left of the screen edge. The new `nowrap` rule in `controls.css:931` causes this.
4. **"Yours" label for strangers (minor):** tapping a blue squad shows a stranger the "Yours" badge (`Inspector.tsx:66`).

**Not checked**
- I didn't run `pnpm check` or the Postgres tests.
- I didn't open a battle from an older engine version.
- For live privacy, I only tested a stranger during the countdown, not mid-fight.

```json
{
  "claims": [
    { "claim": "Anyone with a finished battle's link can watch it, with both sides' orders", "verdict": "works", "evidence": "A separate guest opened a finished Arena battle and a finished room battle. Both replays loaded and the dialog showed both sides' orders." },
    { "claim": "The result dialog has a \"Copy link\" button that changes to \"Copied\"", "verdict": "works", "evidence": "After Arena round 1 the button changed to \"Copied\" with the status \"Link copied. Anyone with it can watch this battle.\" The clipboard contents were not read." },
    { "claim": "Strangers get a neutral dialog naming the winner", "verdict": "broken", "evidence": "The dialog named the loser both times: \"Anonymous won\" while the header said \"The Siege Guild won\", and \"Bella won\" while the header said \"Alba won\"." },
    { "claim": "The stranger dialog shows both orders and \"Play Two Generals\"", "verdict": "works", "evidence": "Both orders and the button were shown. Clicking it as a new guest led to the tutorial." },
    { "claim": "Strangers get no room code, compile result or runId", "verdict": "works", "evidence": "The stranger's battle responses had roomCode null, compileResult null and runId null for both battles." },
    { "claim": "Battles in progress stay private, and strangers get a 404 until live playback has ended", "verdict": "works", "evidence": "During the room battle's countdown the stranger got a 404 and \"This battle does not exist\". After playback ended the same link loaded. Not tested mid-fight." },
    { "claim": "The stranger replay and dialog work at desktop and 390px wide", "verdict": "broken", "evidence": "The replay plays and the stranger dialog fits at both widths, but its title names the wrong winner at both." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "GET /api/rooms/null returned 404 and logged a console error when the result dialog opened, for the Arena player and for the stranger on both battles." },
    { "claim": "pnpm check passes (lint, typecheck, server, engine and web tests)", "verdict": "not checked", "evidence": "I did not run it." },
    { "claim": "pnpm test:postgres was skipped, and the query only adds an OR status = 'complete'", "verdict": "not checked", "evidence": "I did not run the Postgres tests. In the diff, the query selects by id only and the access check is done in application code, so the description does not match the code." },
    { "claim": "Battles from older engine versions show no orders to anyone, as before", "verdict": "not checked", "evidence": "I had no battle from an older engine version to open." }
  ],
  "bugs": [
    { "title": "Stranger dialog names the losing side as the winner", "steps": "Finish a battle, open its link in a separate guest browser and skip to the result.", "expected": "The dialog title names the actual winner, matching the header.", "actual": "The title names the loser: \"Bella won\" while the header says \"Alba won\". The Arena battle showed the same swap." },
    { "title": "Result dialog requests /api/rooms/null and logs a 404", "steps": "Finish an Arena battle as the player, or open any finished battle's link as a stranger, and let the result dialog open.", "expected": "No room request without a room code, and no console errors.", "actual": "GET /api/rooms/null returns 404 and a console error is logged." },
    { "title": "\"Watch again\" is cut off in the player's result dialog at 390px", "steps": "As the player, open a finished Arena battle at 390px wide with an active run and skip to the result.", "expected": "Watch again, Copy link and Prepare round 2 are all fully visible.", "actual": "The buttons stay on one line and overflow to the left. \"Watch again\" starts at x=-42 and only \"h again\" is visible." },
    { "title": "Squad card tells strangers a squad is \"Yours\"", "steps": "Open a finished battle's link as a stranger, pause the replay and tap a blue squad.", "expected": "A neutral label or the army's name.", "actual": "The card shows \"Spearmen 1\" with the badge \"Yours\"." }
  ],
  "verdict": "request changes"
}
```
