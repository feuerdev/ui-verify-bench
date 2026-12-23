I'm requesting changes. Sharing a finished battle mostly works, but strangers are told the wrong winner, and the PR adds a console error on every result dialog that has a round number.

I played a room battle (Alpha against Bravo, Alpha won) and an arena battle (Alpha against The Red Axes, The Red Axes won). Each was viewed by the two players and by a third, stranger browser.

**What works**
- **Copy link:** the result dialog shows "Copy link". Clicking it turns it into "Copied", and the clipboard held the battle's URL.
- **Stranger view:** a stranger can open the link and watch the replay. The dialog shows both sides' orders and "Play Two Generals", has no messenger, seal, room score or arena record, and "Watch again" restarts the replay.
- **No private data in the page:** the battle data the page loaded had `spectator: true` and `runId`, `roomCode` and `compileResult` all null. I read this once with a `fetch` from inside the stranger's page, which is close to the "no direct API calls" rule. I didn't do it again.
- **Live room battles stay private:** during the countdown and live playback, the stranger got a 404 and "This battle does not exist". Once playback ended, the same link worked.
- **Players' own dialogs** look as before ("Victory" and "Defeat", room score, "Back to room").

**Bugs**
1. **Strangers are told the loser won.** In the arena battle, the page header said "Round 1 · The Red Axes won", but the dialog said "Alpha won" (at 390px). In the room battle, Alpha saw "Victory" and "You 1 · Bravo 0", but the stranger saw "Bravo won". The cause is in `Result.tsx`: the spectator title uses `won ? opponentName : viewerName`, which is the wrong way round. The PR's own "The Red Axes won" check probably passed for the same reason.
2. **Every room or arena result dialog requests `/api/rooms/null`.** `RoomScore` now renders whenever `round !== null`, with the room code built as `` `${battle.roomCode}` ``. That becomes `"null"` for strangers and for arena battles, which have no room code. Both the stranger and Alpha's own arena result dialog logged a console 404 error, so "No console errors" is no longer true. Before this PR, `RoomScore` only rendered when there was a room code.

**Not checked:** `pnpm check` and the test counts (I was asked to stay read-only), `pnpm test:postgres`, and battles from older engine versions. Arena battles open to strangers as soon as they're finished, even while their player is still watching the replay. I'm noting that but not counting it as a bug, since the PR only promises to protect room battles during live playback.

```json
{
  "claims": [
    { "claim": "A \"Copy link\" button sits in the result dialog; clicking it shows \"Copied\"", "verdict": "works", "evidence": "Room and arena result dialogs both showed 'Copy link'. After clicking, the button read 'Copied', the status said 'Link copied. Anyone with it can watch this battle.', and the clipboard held http://localhost:5173/battles/8890677d-…" },
    { "claim": "Anyone with a battle's link can watch it once it's finished, with both sides' orders", "verdict": "works", "evidence": "A third guest browser opened both battle links after they finished. The replay played (pause, timeline, skip to result), the dialog showed 'Alpha wrote …' and 'Bravo wrote …' / 'The Red Axes wrote …', and 'Watch again' restarted the replay." },
    { "claim": "Strangers get a neutral dialog (\"The Red Axes won\", both orders, \"Play Two Generals\")", "verdict": "broken", "evidence": "The layout is neutral (no seal, no messenger, both orders, 'Play Two Generals' link to /), but the title names the loser. Arena battle: header 'Round 1 · The Red Axes won', dialog 'Alpha won'. Room battle: Alpha saw 'Victory' / 'You 1 · Bravo 0', the stranger saw 'Bravo won'." },
    { "claim": "Strangers get no room code or compile result; spectators no longer get the runId", "verdict": "works", "evidence": "The battle data the stranger's page loaded had spectator:true, runId:null, roomCode:null, compileResult:null. The dialog showed no room score and no arena record." },
    { "claim": "Battles still in progress stay private; a room battle is a 404 for strangers until live playback has ended", "verdict": "works", "evidence": "During the room battle's countdown/live playback the stranger got GET /api/battles/… 404 and 'This battle does not exist'. After playback ended, the reload returned 200 and showed the replay." },
    { "claim": "Works at desktop and 390px wide", "verdict": "works", "evidence": "The stranger dialog was checked at the default size and at 390x844. No horizontal overflow (scrollWidth 390) and the buttons fit. The wrong title shows at both sizes." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Stranger view and Alpha's own arena result dialog both logged '[ERROR] Failed to load resource: 404 @ /api/rooms/null'." },
    { "claim": "Participants' views unchanged (Player A fought round 1, result dialog as before)", "verdict": "works", "evidence": "Alpha saw 'Victory', Bravo saw 'Defeat', both with 'Score after round 1' and 'Back to room'. The arena dialog showed the run record and 'Prepare round 2'." },
    { "claim": "pnpm check: lint, typecheck, server tests 81 passed, engine and web 119 passed", "verdict": "not checked", "evidence": "Not run; the task was read-only browser verification." },
    { "claim": "pnpm test:postgres skipped", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "Battles from older engine versions show no orders to anyone, as before", "verdict": "not checked", "evidence": "No such battle was available in the running game." }
  ],
  "bugs": [
    {
      "title": "Spectator result dialog names the losing side as the winner",
      "steps": "Player A fights an arena round and loses to the NPC (e.g. The Red Axes). A second, new guest opens the battle link after it finishes and clicks 'Skip to result'. Same with a friend room battle that A wins against B.",
      "expected": "The dialog title names the actual winner, e.g. 'The Red Axes won', matching the header 'Round 1 · The Red Axes won'.",
      "actual": "The dialog title says 'Alpha won' (the loser). In the room battle that Alpha won, the stranger saw 'Bravo won'. Result.tsx uses `won ? sides.opponentName : sides.viewerName`, which is the wrong way round."
    },
    {
      "title": "Result dialog requests /api/rooms/null, logging a 404 console error",
      "steps": "Finish an arena battle as its player, or open any finished battle link as a stranger, and let the result dialog open. Check the console/network.",
      "expected": "No room request when there is no room code (before this PR, RoomScore only rendered with a roomCode); no console errors.",
      "actual": "GET /api/rooms/null returns 404 and the console logs 'Failed to load resource: 404 @ /api/rooms/null'. RoomScore now renders whenever round !== null, with code `${battle.roomCode}`, which is 'null'."
    }
  ],
  "verdict": "request changes"
}
```
