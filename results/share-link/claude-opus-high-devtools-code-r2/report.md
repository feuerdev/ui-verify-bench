I'm requesting changes. Sharing mostly works, but people who open a shared link are told the wrong side won, and the PR adds a console error and a cut-off button on phones.

**What works**
- **Copy link:** after an Arena round 1 against the mercenary army "The Red Axes", the result dialog shows "Copy link". Clicking it changes the button to "Copied" and announces "Link copied. Anyone with it can watch this battle." The browser wouldn't let me read the clipboard, so I couldn't confirm which URL was copied.
- **Stranger's view:** a separate new guest opened the battle link. The replay plays, and the dialog shows both sides' orders, "Watch again" and "Play Two Generals". It has no room code, no Pip message and no Arena record. The battle data that browser received had `spectator: true` and `runId`, `roomCode` and `compileResult` all `null`.
- **Room battle privacy:** I set up a room with two guests (Alda and Bren). During the "Battle starts in 5…" countdown, the stranger got "This battle does not exist". After the live playback ended, the stranger could watch it.
- **Participants are unchanged:** Alda saw "Victory" and Bren saw "Defeat". Both got the room score, "Copy link" and "Back to room".

**Bugs**
1. **The stranger's dialog names the loser as the winner.** In `Result.tsx` the spectator title is `won ? opponentName : viewerName`, which is backwards. In the Arena battle the header said "Round 1 · The Red Axes won" but the dialog said "Anonymous won". In the room battle Alda won, yet the dialog said "Bren won" under a header saying "Alda won". So the PR's "The Red Axes won" result doesn't happen with this code.
2. **A console error on every Arena or shared battle result.** The dialog now shows the room score whenever `round !== null`, using `` `${battle.roomCode}` ``. When there is no room code, that becomes the text "null", so the page requests `GET /api/rooms/null` and gets a 404. I saw it for Arena players and for strangers on both battles. This contradicts "No console errors".
3. **"Watch again" is cut off on phones.** At 390px, the new `flex-wrap: nowrap` rule squeezes "Watch again", "Copy link" and "Prepare round 2" into one row. "Watch again" starts at x = −42, so it shows as "h again". The stranger's two-button dialog fits.

**Not checked**
- `pnpm check` and the tests: I didn't run them because this was read-only.
- `pnpm test:postgres`.
- Battles from older engine versions.
- A battle that is still being simulated (not yet complete).

```json
{
  "claims": [
    { "claim": "A \"Copy link\" button sits in the result dialog; clicking it shows \"Copied\"", "verdict": "works", "evidence": "Arena round 1 Defeat dialog showed 'Copy link'; clicking changed it to 'Copied' with status 'Link copied. Anyone with it can watch this battle.' Clipboard contents could not be read (permission denied)." },
    { "claim": "Anyone with a battle's link can watch it once it's finished, with both sides' orders (replay plays for a new guest)", "verdict": "works", "evidence": "New isolated guest opened /battles/<id> for both an Arena battle and a room battle; replay played, 'Watch again' replays, dialog lists both sides' orders." },
    { "claim": "Strangers get a neutral dialog: \"The Red Axes won\", both orders, \"Play Two Generals\"", "verdict": "broken", "evidence": "Neutral layout and 'Play Two Generals' are present, but the title names the loser: Arena battle header 'The Red Axes won', dialog 'Anonymous won'; room battle header 'Alda won' (Alda saw Victory), dialog 'Bren won'." },
    { "claim": "Strangers get no room code or compile result (and no runId)", "verdict": "works", "evidence": "Stranger's GET /api/battles/<id> response, as captured in the browser: spectator true, runId null, roomCode null, compileResult null. No room score, Arena record or Pip text in the dialog." },
    { "claim": "Battles still in progress stay private; room battle returns 404 to strangers until live playback has ended", "verdict": "works", "evidence": "During the 'Battle starts in 5…' countdown the stranger saw 'This battle does not exist'; after playback ended the stranger could watch it. A battle that is still being simulated was not tested." },
    { "claim": "Works at desktop and 390px wide", "verdict": "broken", "evidence": "Stranger dialog fits at 390px. Player dialog at 390px: 'Watch again' button is at x=-42..88 and shows only 'h again' because the new nowrap rule keeps three buttons on one row." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Every Arena/spectator result dialog logs 'Failed to load resource: 404' for GET /api/rooms/null." },
    { "claim": "Participants' views unchanged (room)", "verdict": "works", "evidence": "Alda: 'Victory', room score 'You 1 · Bren 0', Copy link, Back to room. Bren: 'Defeat', 'You 0 · Alda 1'." },
    { "claim": "pnpm check: lint, typecheck, server 81 passed, engine/web 119 passed", "verdict": "not checked", "evidence": "Not run; the task was read-only." },
    { "claim": "pnpm test:postgres skipped", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "Battles from older engine versions show no orders to anyone, as before", "verdict": "not checked", "evidence": "No old-engine battle available." }
  ],
  "bugs": [
    { "title": "Spectator result dialog names the losing side as the winner", "steps": "Fight an Arena round and lose to The Red Axes (or win a room battle as Alda against Bren). Open the battle link in a new guest browser, click 'Skip to result'.", "expected": "Dialog title 'The Red Axes won' / 'Alda won', matching the header.", "actual": "Dialog title 'Anonymous won' / 'Bren won', while the header on the same screen says 'The Red Axes won' / 'Alda won'. Result.tsx uses `won ? sides.opponentName : sides.viewerName`, which is inverted." },
    { "title": "Result dialog requests /api/rooms/null and logs a 404 for Arena and spectator battles", "steps": "Finish any Arena battle (or open any shared battle as a stranger) and let the result dialog open; check the console and network.", "expected": "No room request when there is no room code; no console errors.", "actual": "GET /api/rooms/null 404 and console error 'Failed to load resource: 404'. RoomScore now renders whenever round !== null, with code `${battle.roomCode}` = 'null'." },
    { "title": "'Watch again' is cut off in the player result dialog on narrow screens", "steps": "At a 390px-wide viewport, finish an Arena round as a player so the dialog shows Watch again, Copy link and Prepare round 2.", "expected": "All three actions fully visible (wrapping or stacking as needed).", "actual": "The new `flex-wrap: nowrap` rule for widths under 600px pushes 'Watch again' off the left edge (x = -42 to 88); only 'h again' is visible." }
  ],
  "verdict": "request changes"
}
```
