The sharing itself works, but I'm requesting changes. A stranger who opens the link is told the wrong side won, and I found two smaller regressions.

**What works**
- **Copy link:** in an arena battle and a room battle, "Copy link" changes to "Copied" and announces "Link copied. Anyone with it can watch this battle."
- **Stranger view:** a new guest opening an arena battle link sees the replay, both sides' orders and a "Play Two Generals" link to `/`. I checked this at desktop size and at 390px. The response had `spectator: true` with `runId`, `roomCode` and `compileResult` all null.
- **Countdown privacy:** I opened a room battle as a stranger right after the second player locked in. It showed "This battle does not exist". After playback ended, the same link opened the spectator view.

**Bugs**
1. **The stranger's dialog names the loser as the winner.** In `Result.tsx` the title is `won ? sides.opponentName : sides.viewerName`, which is the wrong way round. In the arena battle The Bronze Wall won: the page header said "The Bronze Wall won" and Alice's own dialog said "Defeat", but the stranger's dialog said "Alice won". In the room battle The Red Axes won (their dialog said "Victory", the header said "The Red Axes won"), and the stranger's dialog again said "Alice won". The PR's example "The Red Axes won" can only come out right when the losing side is army 0.
2. **New 404 console error, `GET /api/rooms/null`.** `RoomScore` now renders whenever `battle.round !== null`, with the code built as `` `${battle.roomCode}` ``. Arena battles also have a round number, so participants of arena battles and all strangers request `/api/rooms/null` and get a 404 console error. That contradicts "No console errors".
3. **At 390px the player's "Watch again" button is cut off.** The new `flex-wrap: nowrap` rule plus the extra "Copy link" button pushes "Watch again" 42px past the left edge of the dialog, so it shows as "h again". The stranger's dialog has only two buttons and fits.

Some of my own orders were saved but Pip still said "Without orders the troops just charged". The fixture compiler returned a baseline-only plan for my orders. That is the fixture's behaviour, not this PR's.

I did not run `pnpm check` or `pnpm test:postgres` (read-only task), and did not test battles from older engine versions.

```json
{
  "claims": [
    { "claim": "A \"Copy link\" button sits in the result dialog; clicking it shows \"Copied\"", "verdict": "works", "evidence": "Arena round 1 and room round 1: the dialog had a 'Copy link' button; clicking it changed it to 'Copied' and the status read 'Link copied. Anyone with it can watch this battle.'" },
    { "claim": "Anyone with a finished battle's link can watch it, with both sides' orders", "verdict": "works", "evidence": "A new guest in an isolated context opened the arena battle and the room battle links: the replay played and the dialog showed 'ALICE WROTE' and 'THE BRONZE WALL WROTE' / 'THE RED AXES WROTE' with the right orders." },
    { "claim": "Strangers get a neutral dialog (\"The Red Axes won\", both orders, \"Play Two Generals\")", "verdict": "broken", "evidence": "The title names the losing side. Arena battle: the header said 'The Bronze Wall won' and Alice saw 'Defeat', but the stranger dialog said 'Alice won'. Room battle: the header said 'The Red Axes won' and The Red Axes saw 'Victory', but the stranger dialog said 'Alice won'. Both orders and the 'Play Two Generals' link to / were shown correctly." },
    { "claim": "Strangers get no room code or compile result (and no runId)", "verdict": "works", "evidence": "The stranger's GET /api/battles/:id response had spectator:true, runId:null, roomCode:null, compileResult:null. The dialog showed no room score, arena record or 'Back to room'." },
    { "claim": "Battles still in progress stay private; a room battle returns 404 to strangers until live playback has ended", "verdict": "works", "evidence": "A stranger opening the room battle right after both players locked in got 'This battle does not exist'. After the participants' playback ended, a reload showed the spectator view." },
    { "claim": "Works at desktop and 390px wide", "verdict": "broken", "evidence": "At 390px the stranger dialog fits, but in the participant dialog the 'Watch again' button sits at left=-42px and is cut off ('h again') because of the new nowrap rule and the extra Copy link button." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "GET /api/rooms/null returned 404 and logged a console error in the participant's arena battle and in every stranger view, because RoomScore now renders when round !== null with code `${battle.roomCode}`." },
    { "claim": "pnpm check: lint, typecheck, server tests 81 passed, engine and web 119 passed", "verdict": "not checked", "evidence": "Read-only task, tests not run." },
    { "claim": "Privacy test in identity.test.ts and battles.test.ts updated", "verdict": "not checked", "evidence": "Read the diff only, did not run the tests." },
    { "claim": "pnpm test:postgres skipped", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "Battles from older engine versions show no orders to anyone, as before", "verdict": "not checked", "evidence": "No older-version battle available." }
  ],
  "bugs": [
    { "title": "Spectator result dialog names the loser as the winner", "steps": "As player A, fight an arena round and lose (or play a room duel where army 1 wins). Copy the battle link and open it in a fresh browser context as a new guest. Let the replay finish.", "expected": "The dialog title names the winner, matching the header (e.g. 'The Bronze Wall won' / 'The Red Axes won').", "actual": "The dialog title says 'Alice won' (the loser) while the header says 'Round 1 · The Bronze Wall won' / 'The Red Axes won'. Result.tsx uses `won ? sides.opponentName : sides.viewerName`, which is inverted." },
    { "title": "Result dialog requests /api/rooms/null, 404 console error", "steps": "Finish any arena battle as a participant, or open any shared battle as a stranger. Check the network panel and console.", "expected": "No room request for battles without a visible room code, no console errors.", "actual": "GET /api/rooms/null returns 404 and logs 'Failed to load resource: 404'. RoomScore now renders for any battle with a round, using code `${battle.roomCode}`." },
    { "title": "'Watch again' clipped in the participant result dialog at 390px", "steps": "As a participant, open a finished battle's result dialog at a 390px-wide viewport.", "expected": "All three actions (Watch again, Copy link, Prepare round 2 / Back to room) are fully visible.", "actual": "The actions don't wrap (new flex-wrap: nowrap). 'Watch again' starts at x=-42px and shows as 'h again'." }
  ],
  "verdict": "request changes"
}
```
