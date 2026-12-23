I verified the PR in the running game with two real battles: an arena round and a room duel. Three bugs turned up, and two of the PR's claims are broken. Verdict: request changes.

- **Spectator result title names the loser.** The stranger's dialog is titled with the losing side. In the arena battle, The Bronze Wall won, but the dialog said "Anonymous won" while the scoreboard behind it said "The Bronze Wall won". In the room duel, the rival won, but the dialog said "Owner won". `Result.tsx:96-98` checks `won` against the viewer, but for a stranger the viewer is army 0 (`viewerArmyOf`), so the title always names the other side.
- **`/api/rooms/null` 404 on every battle result.** `Result.tsx` now renders `RoomScore` whenever `round` is set, and passes `"null"` as the room code for arena battles. The owner and strangers both get the 404 and the console error, which contradicts "No console errors".
- **Owner's 390px result dialog overflows.** With three buttons, "Watch again" starts at x = −42 on a 390px viewport, so it is cut off and can't be scrolled to. The new `nowrap` rule in `controls.css` causes this. The stranger's two-button dialog fits at 390px.

Two things I did not check: the clipboard content (the browser denied read access, but the button copies `window.location.href`, which was the battle URL), and the test suites. I also did not check the older-engine case, since I had no such battle. Arena battles have no countdown (`startsAt` is null), so they become visible to strangers as soon as they complete. The PR doesn't claim otherwise, so I did not count it as a bug.

I closed the two stranger pages I opened and left the original tab open.

```json
{
  "claims": [
    { "claim": "Anyone with a battle's link can now watch it once it's finished, with both sides' orders.", "verdict": "works", "evidence": "A fresh guest opened the arena battle link (/battles/456545fb-…) and the room battle link (/battles/44c74133-…). Replay played and both sides' orders were shown in both cases." },
    { "claim": "A \"Copy link\" button sits in the result dialog.", "verdict": "works", "evidence": "The owner's result dialog shows \"Copy link\" (participants only, not strangers)." },
    { "claim": "clicking it shows \"Copied\"", "verdict": "works", "evidence": "Button changed to \"Copied\" and the status said \"Link copied. Anyone with it can watch this battle.\" Clipboard contents not checked: readText was denied. The code copies window.location.href, which was the battle URL." },
    { "claim": "Strangers get a neutral dialog (\"The Red Axes won\", both orders, \"Play Two Generals\") and no room code or compile result.", "verdict": "broken", "evidence": "Both orders and the \"Play Two Generals\" link are present. The title names the losing side: \"Anonymous won\" when The Bronze Wall (side 1) won, and \"Owner won\" in the room battle when the rival won. The stranger's battle JSON for the arena battle had roomCode: null and compileResult: null." },
    { "claim": "Battles still in progress stay private.", "verdict": "works", "evidence": "Room battle: a stranger got \"This battle does not exist\" (404) during the countdown (\"Battle starts in 3…\") and again on reload during live playback (\"The battle is ongoing\")." },
    { "claim": "Strangers now get a 404 until live playback has ended.", "verdict": "works", "evidence": "Room battle: 404 during countdown and during live playback. After playback ended (about 35 s later), a reload showed the battle to the stranger in replay mode." },
    { "claim": "Spectators also no longer get the runId.", "verdict": "works", "evidence": "Stranger's GET /api/battles response for the arena battle had runId: null and spectator: true. The stranger's dialog shows no arena record; the owner's still does." },
    { "claim": "Play Two Generals (stranger dialog link)", "verdict": "works", "evidence": "Stranger's dialog had a \"Play Two Generals\" link to /." },
    { "claim": "replay plays", "verdict": "works", "evidence": "Stranger's playback ran and the timeline advanced. \"Watch again\" closed the dialog and restarted playback from 0:03." },
    { "claim": "Second browser dialog at desktop and 390px wide", "verdict": "works", "evidence": "Stranger's dialog fits at 390px with two buttons (\"Watch again\", \"Play Two Generals\"). The owner's three-button row overflows at 390px; see bugs." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "After every result dialog (arena battle, owner and stranger) the console logs \"Failed to load resource: 404\" from GET /api/rooms/null." },
    { "claim": "pnpm check: lint and typecheck pass, server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "not checked", "evidence": "Not run; this was a read-only browser verification." },
    { "claim": "pnpm test:postgres skipped (no Docker)", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "Updated the privacy test in identity.test.ts", "verdict": "not checked", "evidence": "Test code was not run; behaviour was checked in the browser only." },
    { "claim": "Not fixed: a battle from older engine versions shows no orders to anyone", "verdict": "not checked", "evidence": "No older-engine battle was available in this session." }
  ],
  "bugs": [
    {
      "title": "Spectator result title names the losing side",
      "steps": "1) As player A, start a run, recruit a squad, write tactics, press Fight, and let the battle finish (or click Skip to result). 2) In a fresh guest context, open the battle URL and click Skip to result. Repeat with a room duel where the rival wins; the owner then opens the link in a fresh guest context.",
      "expected": "Title names the winner, e.g. \"The Bronze Wall won\" when side 1 won, or \"Rival won\" in the room duel.",
      "actual": "Arena battle: title \"Anonymous won\" while the scoreboard reads \"Round 1 · The Bronze Wall won\". Room battle: title \"Owner won\" when the rival won. Cause: apps/web/src/screens/battle/Result.tsx:96-98 uses `won ? sides.opponentName : sides.viewerName`, and for a stranger the viewer is army 0 (viewerArmyOf), so the title always names the loser."
    },
    {
      "title": "Result dialog requests /api/rooms/null for every battle with a round but no room",
      "steps": "1) Play any arena battle to its result as the owner. 2) Watch the network and console. 3) Repeat as a stranger opening the battle link.",
      "expected": "No request for a room and no console error when the battle has no room.",
      "actual": "GET /api/rooms/null returns 404 and the console logs \"Failed to load resource: the server responded with a status of 404\" for both the owner and the stranger. Cause: Result.tsx now renders <RoomScore code={`${battle.roomCode}`}> under `battle.round !== null` (previously guarded by battle.roomCode)."
    },
    {
      "title": "Owner's result dialog action row overflows at 390px",
      "steps": "1) Set the viewport to 390x844 (mobile). 2) Play an arena battle as the owner to the result dialog (Skip to result). 3) Inspect the dialog's .dialog-actions row.",
      "expected": "Watch again, Copy link and Prepare round 2 are all visible inside the dialog, wrapping or fitting in the 336px row.",
      "actual": "\"Watch again\" starts at x = -42px (dialog left edge is 19px), so its left part is clipped off-screen and cannot be scrolled to. The row uses flow-end justification with white-space: nowrap from the new controls.css rule at width < 600px."
    }
  ],
  "verdict": "request changes"
}
```
