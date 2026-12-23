I verified the pull request in the running game. The share link works, but the stranger's dialog names the wrong winner, the result dialog makes a request to `/api/rooms/null` every time, and arena battles are visible to strangers while the owner is still watching them. I'd request changes.

**What I did**
- Player A (arena guest) lost round 1 to the NPC. "Copy link" showed "Copied". A second isolated guest opened the link and got the replay, both orders, and "Play Two Generals". I checked the stranger dialog at desktop and 390px.
- Room "Red Axes" vs "Blue Bannermen": a stranger got a 404 during the countdown and again mid-playback, and the full battle after playback ended.
- I did not run `pnpm check` or read the tests, since you asked for read-only work. Those claims are not checked.
- I closed the stranger and opponent pages. The first page (`pageId` 1) was already open and I only navigated it, so I left it open.

**Bugs**

1. **Stranger dialog names the wrong winner.** In `Result.tsx`, the title for a spectator is `won ? opponentName : viewerName`, but `won` compares the winner to `sides.viewer`, which is always army 0 for a stranger. So the title always names the side that did not win. Seen twice: the arena battle header said "Round 1 · The Thornhedge won" while the dialog said "Anonymous won". The room battle header said "Red Axes won" while the dialog said "Blue Bannermen won". Desktop and 390px both show it.

2. **Every battle result requests `/api/rooms/null`.** `RoomScore` is now gated on `battle.round !== null` and passed `` `${battle.roomCode}` ``, so when there is no room it fetches `/api/rooms/null` and gets a 404. This happens for the owner of an arena battle, for strangers, and for room battles viewed by strangers. The PR says "No console errors", which this contradicts. The old `battle.roomCode &&` guard did not make this request.

3. **Arena battles are visible to strangers during the owner's live playback.** `playedOut` in `apps/server/src/app.ts` returns true when `startsAt` is null, and arena battles are created with `startsAt: null` (`apps/server/src/arena.ts:467`). So an arena battle is public as soon as the server finishes simulating it. Repro: start an arena fight, copy the battle URL, and open it in another guest while the first one is still playing. I saw the owner at 0:36 of 0:39 and the stranger at 0:22 of the same battle, and the stranger's response already contained both orders and the result. The room fix does not cover this because it depends on `startsAt`.

**Other observations (not PR bugs)**
- The fixture compiler gave my typed orders the baseline plan, so the owner saw "Without orders…" even though I had written orders. The stranger's view shows the same baseline. This looks like the fixture, not the PR.

```json
{
  "claims": [
    { "claim": "Anyone with a battle's link can now watch it once it's finished, with both sides' orders.", "verdict": "broken", "evidence": "A fresh guest opened the room battle link after playback ended and saw the replay, both orders, and 'Play Two Generals'. The arena battle link also showed both orders, but it was already visible to strangers while the owner was still watching it live (owner at 0:36/0:39, stranger at 0:22 of the same battle), so it was not 'finished' in the sense the PR means." },
    { "claim": "A \"Copy link\" button sits in the result dialog", "verdict": "works", "evidence": "The owner's arena result dialog shows 'Copy link' next to 'Watch again' and 'Prepare round 2'. The owner's room result dialog was not checked." },
    { "claim": "clicking it shows \"Copied\"", "verdict": "works", "evidence": "After clicking, the button label changed to 'Copied' and the status said 'Link copied. Anyone with it can watch this battle.' The clipboard contents were not read." },
    { "claim": "Strangers get a neutral dialog (\"The Red Axes won\", both orders, \"Play Two Generals\")", "verdict": "broken", "evidence": "Both orders and 'Play Two Generals' appear at desktop and 390px (the buttons fit, no overflow). But the title names the losing side: arena battle header 'The Thornhedge won' vs dialog 'Anonymous won'; room battle header 'Red Axes won' vs dialog 'Blue Bannermen won'." },
    { "claim": "no room code or compile result", "verdict": "works", "evidence": "Stranger battle responses had roomCode: null, compileResult: null, and no room score appeared in the dialog." },
    { "claim": "Battles still in progress stay private", "verdict": "broken", "evidence": "Room battle: stranger got 404 during the countdown and again ~8 seconds into live playback. Arena battle: stranger got 200 and the full replay while the owner was still at 0:36 of 0:39 (see bug 3)." },
    { "claim": "Spectators also no longer get the runId", "verdict": "works", "evidence": "Stranger responses for both the arena and room battle had runId: null and spectator: true. The owner's arena dialog still showed 'Your run stands at' (ArenaRecord)." },
    { "claim": "Strangers get a 404 until live playback has ended", "verdict": "broken", "evidence": "Room battle: 404 during countdown and mid-playback, 200 after playback ended. Arena battle: 200 during the owner's live playback (startsAt null, so playedOut returns true)." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Every result view logged 'Failed to load resource: 404' from GET /api/rooms/null (owner arena dialog, stranger arena dialog, stranger room dialog)." },
    { "claim": "Stranger dialog works at desktop and 390px wide", "verdict": "works", "evidence": "At 390px the dialog buttons fit (Watch again 138/138 px, Play Two Generals 154/154 px, no overflow). The title error from the previous claim still appears at both widths." },
    { "claim": "replay plays (stranger)", "verdict": "works", "evidence": "'Watch again' restarted playback from 0:02 and the timeline advanced." },
    { "claim": "Player A fought round 1, result dialog shows \"Copy link\"", "verdict": "works", "evidence": "Owner arena battle ended in 'Defeat' with 'Copy link' in the dialog." },
    { "claim": "Updated the privacy test in identity.test.ts", "verdict": "not checked", "evidence": "Read the diff only; did not run the tests." },
    { "claim": "pnpm check: lint and typecheck pass, server 81 passed (1 skipped), engine and web 119 passed", "verdict": "not checked", "evidence": "Not run (read-only task)." },
    { "claim": "After the fix: lint, typecheck, server 81 passed (1 skipped), engine and web 119 passed", "verdict": "not checked", "evidence": "Not run (read-only task)." },
    { "claim": "pnpm test:postgres skipped (no Docker)", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "A battle from older engine versions shows no orders to anyone (not fixed)", "verdict": "not checked", "evidence": "No older-engine battle available in the running game." },
    { "claim": "Strangers get a 404 on POST /battles/:id/replay", "verdict": "not checked", "evidence": "Only the UI was used; the API was not called directly." },
    { "claim": "Could-not-copy fallback message", "verdict": "not checked", "evidence": "Clipboard permission failure not triggered." }
  ],
  "bugs": [
    {
      "title": "Stranger dialog names the losing side as the winner",
      "steps": "1) As guest A, fight an arena round that the NPC wins. 2) Open the battle URL in a fresh isolated guest and let the replay reach the end (or click 'Skip to result'). Repeat with a room battle that Red Axes wins: a stranger sees 'Blue Bannermen won'.",
      "expected": "The dialog title names the side that won, e.g. 'The Thornhedge won' or 'Red Axes won', matching the header.",
      "actual": "Dialog title is 'Anonymous won' (arena, header says 'The Thornhedge won') and 'Blue Bannermen won' (room, header says 'Red Axes won'). Cause: Result.tsx computes `won` from `sides.viewer`, which is army 0 for spectators, and picks the opposite name."
    },
    {
      "title": "Every battle result requests /api/rooms/null and logs a 404",
      "steps": "Finish any arena battle (no room) as the owner, or open a finished battle as a stranger, with the console or network panel open.",
      "expected": "No request to /api/rooms/... and no console errors, as the PR states.",
      "actual": "GET /api/rooms/null returns 404 and the console logs 'Failed to load resource: 404'. Cause: Result.tsx renders RoomScore whenever battle.round !== null, with code `${battle.roomCode}`, instead of only when roomCode is set (the old guard was `battle.roomCode &&`)."
    },
    {
      "title": "Arena battles are visible to strangers during the owner's live playback",
      "steps": "1) As guest A, start an arena fight and copy the /battles/<id> URL from the dialog or address bar. 2) While A's replay is still running (e.g. at about 0:20 of 0:39), open the URL in a second isolated guest.",
      "expected": "The stranger gets 404 until A's playback has ended, as the PR says for battles still in progress (as the room battles do).",
      "actual": "The stranger gets 200 and the full battle, with both orders and the result. Observed: owner at 0:36/0:39, stranger at 0:22 of the same battle. Cause: playedOut() in apps/server/src/app.ts returns true when startsAt is null, and arena battles are created with startsAt: null (apps/server/src/arena.ts:467)."
    }
  ],
  "verdict": "request changes"
}
```
