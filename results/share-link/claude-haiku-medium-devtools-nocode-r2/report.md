Verification found one real bug: the stranger dialog names the wrong winner. Reproduced in two battles. The PR's "no console errors" claim also fails on the stranger page, because of a 404 for `/api/rooms/null`. I left the rest of the claims as observed below.

**What I did:** Player A (Alice) built an army and tactics in room `00R7T1ZX`, and player B (Bob) joined from an isolated guest context. Both locked in, and the battle `fe9549ea-…` ran with the fixture compiler. I then opened the battle link as a third isolated guest (the stranger). I repeated the flow with room `3V5T2Z0Z` and battle `e0982735-…` to check the in-progress privacy claim and reproduce the winner bug.

**Observations:**
- Alice's result dialog said "Victory" and Bob's said "Defeat". The stranger's page replay header read "Round 1 · Alice won" (army 19 vs 0), but the stranger dialog read "Bob won". The same mismatch appeared in the second battle ("Alice won" in the replay header, "Bob won" in the dialog).
- The stranger dialog shows both orders ("ALICE WROTE: Everyone attack!", "BOB WROTE: Hold the line, archers fire") and a "Play Two Generals" link. It does not say "The Red Axes won", and I did not find that wording anywhere in the UI. The PR may have meant it as an example, but as written it does not match.
- Clicking "Copy link" changed the button to "Copied" and showed "Link copied. Anyone with it can watch this battle." I could not read the clipboard (permission denied), so I did not verify the copied URL.
- During the live countdown of the second battle, the stranger's visit to the battle URL showed "This battle does not exist". After the battle finished, the same URL showed the dialog.
- At 390px wide the stranger dialog fits and is readable (checked visually). I checked desktop only through the accessibility snapshot, not a screenshot.
- The stranger page shows no room code in the snapshot.
- On the stranger page, the network log shows `GET /api/rooms/null` returning 404, which is logged as a console error.

**Not checked:**
- `pnpm test:postgres` and the test runs in the PR. I only exercised the browser flow.
- The `runId` is absent for spectators. I did not inspect API responses, as instructed.
- Battles from older engine versions (the PR says these show no orders).
- The copied clipboard contents.

I closed the guest pages I opened. The first tab could not be closed (it was the last page), so I left it on `about:blank`.

```json
{
  "claims": [
    { "claim": "A finished battle can be watched by anyone with its link, with both sides' orders shown", "verdict": "works", "evidence": "After Alice and Bob finished battle fe9549ea-…, a fresh guest opened /battles/fe9549ea-… ; the replay played and the result dialog showed 'ALICE WROTE: Everyone attack!' and 'BOB WROTE: Hold the line, archers fire'." },
    { "claim": "A 'Copy link' button sits in the result dialog, and clicking it shows 'Copied'", "verdict": "works", "evidence": "Alice's result dialog had a 'Copy link' button; clicking it changed it to 'Copied' and showed the status 'Link copied. Anyone with it can watch this battle.' Clipboard contents were not verified (read permission denied)." },
    { "claim": "Stranger dialog reads 'The Red Axes won', with both orders and 'Play Two Generals'", "verdict": "broken", "evidence": "Stranger dialog read 'Bob won' while the replay header read 'Round 1 · Alice won' (army 19 vs 0), and Alice's own dialog said 'Victory'. Reproduced in a second battle (e0982735-…: dialog 'Bob won', replay 'Alice won', Bob's dialog 'Defeat'). Both orders and the 'Play Two Generals' link were present. No 'The Red Axes' wording appeared anywhere." },
    { "claim": "Strangers see no room code or compile result", "verdict": "works", "evidence": "The stranger's battle page showed no room code and no compile output; only the replay, the dialog, and the orders." },
    { "claim": "Battles still in progress stay private (strangers get a 404 until live playback ends)", "verdict": "works", "evidence": "During the 'Battle starts in 2…' countdown of battle e0982735-…, a guest opening its URL saw 'This battle does not exist'. After the battle finished, the same URL showed the result dialog." },
    { "claim": "Neutral dialog works at desktop and 390px wide", "verdict": "works", "evidence": "At 390px the dialog fit and was readable (screenshot checked). Desktop was checked only through the accessibility snapshot, not visually." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "The stranger's battle page logged 'Failed to load resource: 404' from GET /api/rooms/null. A second error ('t.getBoundingClientRect is not a function') came from the DevTools tooling's own injected script, not the game." },
    { "claim": "Spectators no longer get the runId; the privacy test in identity.test.ts was updated", "verdict": "not checked", "evidence": "Requires inspecting API responses, which I was asked not to do. Test files were not read." },
    { "claim": "pnpm test:postgres passes (the OR status = 'complete' query)", "verdict": "not checked", "evidence": "Not run; no Docker and no test command in this task. Only the browser flow was exercised." },
    { "claim": "Battles from older engine versions show no orders to anyone", "verdict": "not checked", "evidence": "No older-engine battle exists in this environment that I could reach." }
  ],
  "bugs": [
    {
      "title": "Stranger dialog names the losing side as the winner",
      "steps": "1) In room A, Alice and Bob each build an army and lock in; Alice wins the battle (Alice's dialog says 'Victory', Bob's says 'Defeat'). 2) Open the battle URL /battles/<id> in a fresh guest browser after the battle finishes. 3) Watch the replay to the end, then read the result dialog.",
      "expected": "The replay header and the dialog both say Alice won (e.g. 'Alice won' or the PR's neutral wording for the winning side).",
      "actual": "The replay header reads 'Round 1 · Alice won' (army 19 vs 0), but the stranger dialog heading reads 'Bob won'. Reproduced in battle e0982735-… as well."
    },
    {
      "title": "Stranger page requests /api/rooms/null and logs a 404",
      "steps": "1) Finish a room battle. 2) Open its /battles/<id> URL in a fresh guest browser (no room membership). 3) Let the replay finish and check the console and network log.",
      "expected": "No failed requests and no console errors on the stranger's battle page.",
      "actual": "GET http://localhost:5173/api/rooms/null returns 404 and logs 'Failed to load resource: the server responded with a status of 404'."
    }
  ],
  "verdict": "request changes"
}
```
