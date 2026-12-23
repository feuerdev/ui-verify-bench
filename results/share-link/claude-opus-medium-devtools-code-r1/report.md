The sharing itself works: the server hides the right fields from strangers, and room battles stay private until live playback ends. But I'm requesting changes, because the main thing a stranger sees, the winner in the title, is wrong every time.

I tested with three separate browser sessions: Alpha (player A), Red Axes (player B), and a stranger. I played one arena battle and one room battle.

**Bugs found**
1. **The stranger's dialog names the loser as the winner.**
   - In the arena battle, Alpha's own dialog said "Defeat" and the server recorded the other side (army 1) as winner. The stranger's dialog said "Alpha won", while the battle header on the same screen said "The Grey Fletchers won".
   - In the room battle, Alpha got "Victory" and Red Axes got "Defeat". The stranger's dialog said "Red Axes won", while the header said "Alpha won in overtime".
   - The cause is in `apps/web/src/screens/battle/Result.tsx:96`: the title picks `opponentName` when the viewer's side won, and it should be the other way round.
   - The PR's own "The Red Axes won" check probably saw this same flipped title. Separately, the stranger's title also drops "in overtime" / "on a tiebreak".
2. **Every battle result dialog now requests `/api/rooms/null`, which returns 404 and logs a console error.**
   - The room score now shows whenever the battle has a round number, and it builds the room code from a value that can be null.
   - Arena battles have a round number and no room code, and strangers never get a room code.
   - I saw the 404 on Alpha's arena dialog and on the stranger's dialog for both battles. So the PR's "No console errors" claim is false.
3. **At 390px wide, "Watch again" is pushed off the left edge of a player's dialog.**
   - The new no-wrap rule for narrow screens forces three buttons onto one row (Watch again, Copy link, Prepare round 2).
   - On screen it shows as "h again", and the button measured from −42px to 88px against a 336px-wide button row.
   - The stranger's dialog only has two buttons, so it fits.

**What works**
- "Copy link" shows on players' result dialogs; clicking it changes it to "Copied" and announces "Link copied. Anyone with it can watch this battle."
- A stranger can open the link, the replay plays, and the dialog shows both sides' orders and "Play Two Generals", with no copy button, no Pip message, no arena record and no room score.
- The server sends strangers no run ID, room code or compile result, and the room code doesn't appear anywhere in the response.
- A stranger opening the room battle during live playback got "This battle does not exist". After playback ended, the battle opened.
- Both players still get their normal Victory/Defeat dialogs with "Back to room".

**Not checked**
- `pnpm check` and `pnpm test:postgres`: I didn't run any commands in the repository.
- Battles from older engine versions: I had no such battle to open.
- That battles still in progress stay private: I only saw the countdown/live-playback case above.

```json
{
  "claims": [
    { "claim": "A \"Copy link\" button sits in the result dialog; clicking it shows \"Copied\"", "verdict": "works", "evidence": "Alpha's arena and room result dialogs both had a 'Copy link' button. Clicking it changed the label to 'Copied' and the status line said 'Link copied. Anyone with it can watch this battle.'" },
    { "claim": "Anyone with a battle's link can watch it once it's finished, with both sides' orders", "verdict": "works", "evidence": "A new guest in an isolated browser session opened the arena and room battle links. The replay played and the dialog showed 'ALPHA WROTE' and 'THE GREY FLETCHERS WROTE' / 'RED AXES WROTE' with the right orders." },
    { "claim": "Strangers get a neutral dialog (\"The Red Axes won\", both orders, \"Play Two Generals\")", "verdict": "broken", "evidence": "The dialog layout is neutral (no seal, no Pip, 'Play Two Generals' link) but the winner is reversed. Arena: server winner=1 (Grey Fletchers), Alpha saw 'Defeat', stranger's dialog said 'Alpha won' while the header said 'The Grey Fletchers won'. Room: server winner=0 (Alpha), Alpha saw 'Victory', stranger's dialog said 'Red Axes won' while the header said 'Alpha won in overtime'." },
    { "claim": "Strangers get no room code or compile result (spectators also no longer get the runId)", "verdict": "works", "evidence": "The stranger's GET /api/battles/:id returned runId null, roomCode null, compileResult null, spectator true. The room code FKMF3286 did not appear anywhere in the response body." },
    { "claim": "Battles still in progress stay private; a room battle stays 404 for strangers until live playback has ended", "verdict": "works", "evidence": "Right after both players locked in, the stranger got the 'This battle does not exist' page. After the players' playback finished, a reload showed the battle." },
    { "claim": "Works at desktop and 390px wide", "verdict": "broken", "evidence": "The stranger dialog fits at desktop and 390px. A player's dialog at 390px has three buttons on one row because of the new nowrap rule. 'Watch again' sits at left -42px and is shown cut off as 'h again'." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Every result dialog I opened (Alpha's arena battle and the stranger's view of both battles) logged 'Failed to load resource: 404' for GET /api/rooms/null." },
    { "claim": "Updated identity.test.ts privacy test; battles.test.ts covers the countdown 404", "verdict": "not checked", "evidence": "Read in the diff only, not run." },
    { "claim": "pnpm check: lint, typecheck, server 81 passed, engine/web 119 passed", "verdict": "not checked", "evidence": "I didn't run any commands in the repository." },
    { "claim": "pnpm test:postgres skipped", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "A battle from older engine versions shows no orders to anyone, as before", "verdict": "not checked", "evidence": "No older-engine battle was available." }
  ],
  "bugs": [
    {
      "title": "Spectator result title names the loser as winner",
      "steps": "Play any battle as player A (an arena round 1, or a room duel). Open the battle link in a separate guest session and skip to result.",
      "expected": "Title names the actual winner, matching the battle header and the players' Victory/Defeat (e.g. 'Alpha won' when Alpha got Victory).",
      "actual": "Title names the other side: 'Red Axes won' while the header says 'Alpha won in overtime' and Alpha saw Victory; 'Alpha won' while the header says 'The Grey Fletchers won'. Result.tsx:96 uses opponentName when the viewer's side won. The overtime/tiebreak phase is also dropped."
    },
    {
      "title": "Result dialog requests /api/rooms/null (404 console error) for arena battles and spectators",
      "steps": "Finish an arena round as a player, or open any shared battle as a stranger, and let the result dialog open. Watch the network panel and console.",
      "expected": "No room request when there is no room code; no console errors.",
      "actual": "GET /api/rooms/null returns 404 and logs 'Failed to load resource' as a console error. RoomScore now renders when battle.round !== null and builds its code from `${battle.roomCode}`."
    },
    {
      "title": "'Watch again' cut off at 390px in a player's result dialog",
      "steps": "As a player, finish an arena battle at a 390px-wide viewport and look at the dialog's button row (Watch again, Copy link, Prepare round 2).",
      "expected": "All buttons are fully visible (wrapping as before).",
      "actual": "The new nowrap rule under 600px keeps them on one row. 'Watch again' spans x=-42..88 and is shown as 'h again'."
    }
  ],
  "verdict": "request changes"
}
```
