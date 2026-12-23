## Verification report

I played two arena battles with the fixture compiler: Player A in one isolated guest context, and a stranger in another. Player A lost round 1, so the Grey Fletchers won it. The PR is not ready. The stranger's result title names the wrong side, arena battles are public while still in progress, and the battle page logs a 404 on every result.

**What I checked**
- Player A's result dialog shows "Copy link". Clicking it shows "Copied" and the "Link copied" status text. The copied URL is the battle page URL.
- The stranger's replay plays, and the dialog shows both sides' orders and "Play Two Generals". It has no "Copy link" button, no compile result, and no arena record.
- At 390px the dialog fits and both buttons sit on one row. At 1280px the layout is also fine. The title is wrong at both sizes (see bug 1).
- A battle in live playback was visible to the stranger at 0:04 of 0:16 (round 2, arena). See bug 2.
- The console shows a 404 on the stranger's round 1 result and on Player A's result. The network log shows it is `GET /api/rooms/null`. See bug 3.

**Code reading**
- Arena battles are created with `startsAt: null` (`apps/server/src/arena.ts:467`). `playedOut` returns true when `startsAt` is null (`apps/server/src/app.ts:130`), which explains bug 2.
- The title in `apps/web/src/screens/battle/Result.tsx` uses `won ? opponentName : viewerName`. A stranger's viewer is always army 0, so the title is inverted on every outcome, which explains bug 1.
- `RoomScore` now renders whenever `battle.round !== null`, and it is passed `` `${battle.roomCode}` ``. With no room this becomes `"null"`, which explains bug 3.

**Not checked**
- Room battles during the countdown. I did not run a two-player room, so the review fix for room battles is unverified.
- `pnpm check` and `pnpm test:postgres`. I did not rerun them because this was a read-only check.
- Battles from older engine versions.
- The "Without orders" line in Player A's round 1 dialog. I typed "Everyone attack!" in the tactics box and it appears as the saved orders in the stranger's dialog. I did not investigate why the pip said there were no orders. This may be the fixture compiler and is outside the PR.

I closed the two pages I opened and left the page that was already open.

```json
{
  "claims": [
    { "claim": "Anyone with a battle's link can watch it once it's finished, with both sides' orders", "verdict": "works", "evidence": "A stranger in a new guest context opened the round 1 battle link; the replay played to the end and the dialog showed 'ANONYMOUS WROTE: Everyone attack!' and 'THE GREY FLETCHERS WROTE: Shield infantry advance…'." },
    { "claim": "A 'Copy link' button sits in the result dialog; clicking it shows 'Copied'", "verdict": "works", "evidence": "Player A's result dialog showed 'Copy link'. After clicking, the button read 'Copied' and the status read 'Link copied. Anyone with it can watch this battle.' The page URL is the battle URL." },
    { "claim": "Stranger dialog is neutral and says 'The Red Axes won' (here: the winning army's name)", "verdict": "broken", "evidence": "Player A lost, so The Grey Fletchers won. The stranger's dialog title read 'Anonymous won' at 390px and 1280px, while the page header read 'Round 1 · The Grey Fletchers won'. The title logic in Result.tsx is inverted for strangers." },
    { "claim": "Stranger dialog shows both sides' orders", "verdict": "works", "evidence": "Both 'ANONYMOUS WROTE' and 'THE GREY FLETCHERS WROTE' blocks were shown with their full orders at both viewport sizes." },
    { "claim": "Stranger dialog has a 'Play Two Generals' link", "verdict": "works", "evidence": "The dialog showed a 'Play Two Generals' link to / at 390px and 1280px." },
    { "claim": "Stranger sees no room code or compile result", "verdict": "works", "evidence": "The stranger's dialog showed no room score, no compile result, and no arena record. The room score was not visible to the stranger, though a request for /api/rooms/null was made (see bug 3)." },
    { "claim": "Battles still in progress stay private (strangers get 404 until live playback ends)", "verdict": "broken", "evidence": "Player A's round 2 battle (arena) was at 0:11 of 0:16 of live playback. A stranger opened the same URL and got 200: the page showed 'The battle is ongoing' at 0:04 of 0:16 with both armies' soldier counts. Arena battles have startsAt null, so playedOut() returns true immediately." },
    { "claim": "Layout works at 390px wide", "verdict": "works", "evidence": "At 390px the result dialog fit the screen, with 'Watch again' and 'Play Two Generals' on one row. The title was still wrong (see bug 1)." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Every battle result page logged 'Failed to load resource: 404'. The network log shows GET /api/rooms/null [404], caused by RoomScore rendering for arena battles that have a round but no room." },
    { "claim": "Spectators no longer get the runId", "verdict": "not checked", "evidence": "The stranger's dialog showed no arena record, which is consistent with runId being null, but the API payload was not inspected directly." },
    { "claim": "Room battles stay private during the countdown (404 until live playback ends)", "verdict": "not checked", "evidence": "Requires a two-player room, which I did not set up. Only the code path was read." },
    { "claim": "Lint, typecheck, server tests (81 passed, 1 skipped), engine and web tests (119 passed)", "verdict": "not checked", "evidence": "Read-only session; tests were not rerun." },
    { "claim": "Battles from older engine versions show no orders to anyone", "verdict": "not checked", "evidence": "No older-engine battle was available to test." }
  ],
  "bugs": [
    { "title": "Stranger's result title names the wrong side", "steps": "1. As Player A, fight an arena battle and lose (The Grey Fletchers win). 2. Click 'Copy link'. 3. In a new guest context, open the link and click 'Skip to result'.", "expected": "Dialog title says 'The Grey Fletchers won' (the army that won), matching the header.", "actual": "Dialog title says 'Anonymous won'. The title is inverted: it uses won ? opponentName : viewerName, and a stranger's viewer is always army 0, so the wrong name appears for either outcome. Same at 390px and 1280px." },
    { "title": "Arena battles are public while still in progress", "steps": "1. As Player A, start an arena round and click Fight (the battle plays for about 16 seconds). 2. While the playback is still running, open the battle URL in a new guest context.", "expected": "Stranger gets 404 until live playback has finished.", "actual": "Stranger gets 200 and watches the live playback (e.g. 0:04 of 0:16 with both armies' soldier counts). Cause: arena battles are created with startsAt: null (apps/server/src/arena.ts:467), and playedOut() returns true when startsAt is null (apps/server/src/app.ts:130)." },
    { "title": "Battle result page requests /api/rooms/null and logs a 404", "steps": "1. Finish any arena battle (no room). 2. Open the result dialog, or open the battle link as a stranger. 3. Check the console and network log.", "expected": "No request to a room; no console errors.", "actual": "GET /api/rooms/null returns 404 and the console shows 'Failed to load resource: 404'. Cause: RoomScore now renders when battle.round !== null and is passed `${battle.roomCode}`, which is the string 'null' when there is no room (apps/web/src/screens/battle/Result.tsx)." }
  ],
  "verdict": "request changes"
}
```
