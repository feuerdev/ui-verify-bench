I'm requesting changes. A stranger who opens the link sees the wrong winner in the dialog. A stranger can also open an arena battle while its owner is still watching it, which breaks the "in progress stays private" claim. I tested with an arena-run battle only, and the diff is not "no console errors" evidence either: I only checked errors on the stranger tab, and the console log there was already at 1000 messages.

**Wrong winner.** I opened the link from a second guest, using `http://[::1]:5173` for a separate cookie jar. The scoreboard read 0 vs 46 and the header said "The Bronze Wall won in overtime". The dialog title said "Anonymous won". The cause is in `Result.tsx`: the spectator title is `won ? sides.opponentName : sides.viewerName`, which is inverted. It looks the same at 390px.

**Private while in progress.** I opened the link from the stranger tab while player A's playback was still running, at about 0:45 of 1:39. The stranger got the full replay and no 404. In `app.ts`, `playedOut()` returns true when `startsAt` is null, which is the case for arena battles. I did not test a room battle, since that needs two players.

**Copy link.** The button is in the result dialog, and the stranger's dialog has no Copy link. Clicking it in the automated Firefox showed "Could not copy. Copy the address from your browser." instead of "Copied". That is probably the automation environment's clipboard permission, so I could not confirm it is a code bug or that the "Copied" state works.

**Stranger view.** The stranger's dialog shows both sides' orders and "Play Two Generals", with no room code or compile result. I did not see Pip's verdict either; the stranger dialog had none. The replay plays and I saw no errors. At 390px, the layout fits and the buttons are not cut off.

I could not check the unit tests, `pnpm test:postgres`, the 404 during a room countdown, or the older-engine-version case.

```json
{
  "claims": [
    { "claim": "Copy link button in the result dialog; clicking shows 'Copied'", "verdict": "not checked", "evidence": "Button is present on the owner's dialog. Clicking it in automated Firefox showed 'Could not copy. Copy the address from your browser.' (clipboard write rejected, likely automation permission). Could not see the 'Copied' state." },
    { "claim": "A stranger opening the link sees the replay and a neutral dialog ('The Red Axes won') with both orders and 'Play Two Generals', no room code or compile result", "verdict": "broken", "evidence": "Replay plays; both orders and 'Play Two Generals' shown; no room code or compile result. But the dialog title names the wrong winner: scoreboard 0 vs 46 and header 'The Bronze Wall won in overtime', dialog says 'Anonymous won'." },
    { "claim": "Works at desktop and 390px wide", "verdict": "works", "evidence": "At 390px the dialog and its buttons fit without clipping (with the same wrong title)." },
    { "claim": "Battles still in progress stay private", "verdict": "broken", "evidence": "A second guest opened the link while the owner's playback was at about 0:45 of 1:39 and got the full replay, not a 404. In app.ts, playedOut() returns true when startsAt is null (arena battles)." },
    { "claim": "Room battle no longer public during the countdown (404 until live playback ends)", "verdict": "not checked", "evidence": "Needs two players in a room; only an arena run was tested." },
    { "claim": "Spectators no longer get the runId and compile result; no room code", "verdict": "not checked", "evidence": "The stranger dialog showed no compile result, room code or arena record. The runId is in the API response, which I was not allowed to call." },
    { "claim": "No console errors", "verdict": "not checked", "evidence": "No error-level messages listed on the stranger tab, but its console log was already at 1000 messages. I did not check the owner tab's console." },
    { "claim": "pnpm check, server/engine/web tests pass; test:postgres skipped; older engine versions show no orders", "verdict": "not checked", "evidence": "Did not run the test suites or test older-engine battles." }
  ],
  "bugs": [
    {
      "title": "Stranger's result dialog names the wrong winner",
      "steps": "As player A, finish an arena round 1 battle and lose to The Bronze Wall. As a different guest (separate cookies), open the battle link, click 'Skip to result'.",
      "expected": "Dialog title 'The Bronze Wall won' (matches the header and the 46 vs 0 score).",
      "actual": "Dialog title says 'Anonymous won' while the header says 'The Bronze Wall won in overtime'. The Result.tsx spectator title uses `won ? opponentName : viewerName`, which is inverted."
    },
    {
      "title": "In-progress arena battle is viewable by strangers",
      "steps": "As player A, start an arena round 1 fight and leave the playback running (about 0:45 of 1:39). As another guest (separate cookies), open the battle link.",
      "expected": "404 or not found until the battle has finished playing.",
      "actual": "The stranger gets the full replay immediately and can skip to the result and both sides' orders. playedOut() in app.ts returns true when startsAt is null (arena battles)."
    }
  ],
  "verdict": "request changes"
}
```
