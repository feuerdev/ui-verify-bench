I recommend **requesting changes**. Sharing works and private data stays hidden, but I found three bugs in the running game.

1. **Strangers are told the wrong winner.** In the room battle, Bob won and the page header said "Bob won on a tiebreak", but the stranger's dialog said "Alice won". In the arena battle, The Siege Guild won and the dialog said "Anonymous won". The cause is the swapped names in `apps/web/src/screens/battle/Result.tsx:97`.
2. **"Watch again" is cut off at 390px.** With "Copy link" added, the owner's three buttons no longer fit, and "Watch again" starts about 27px off the left edge. The new `flex-wrap: nowrap` rule in `controls.css` stops them wrapping.
3. **A request to `/api/rooms/null` returns 404 and logs a console error.** This happens to the owner of an arena battle and to strangers on both arena and room battles. `Result.tsx:118` now checks `battle.round` instead of `battle.roomCode`.

I did not run `pnpm check`, the tests or `test:postgres`. I also did not check older-engine battles or the message shown when copying fails.

One observation I did not count as a bug: a stranger could open the arena battle while the owner's replay was still playing. Arena battles showed no countdown or "Live" marker, unlike room battles.

I closed all the browser pages. I changed no code, but the screenshots and Playwright logs are in the `agent` working folder.

```json
{
  "claims": [
    { "claim": "Anyone with the link can watch a finished battle, with both sides' orders", "verdict": "works", "evidence": "New guest contexts opened an arena and a room battle after they finished, saw the replay and both sides' orders." },
    { "claim": "A 'Copy link' button in the result dialog copies the link and shows 'Copied'", "verdict": "works", "evidence": "Arena owner clicked it, it showed 'Copied', and the clipboard held the battle URL." },
    { "claim": "Strangers get a neutral dialog naming the winner, with both orders and 'Play Two Generals'", "verdict": "broken", "evidence": "Orders and button are present, but the title names the loser: 'Alice won' when Bob won, 'Anonymous won' when The Siege Guild won." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The page's own battle response to the stranger had roomCode null and compileResult null for both battles." },
    { "claim": "Spectators get no runId", "verdict": "works", "evidence": "runId was null in the stranger's response for both battles." },
    { "claim": "Battles still in progress stay private; room battles 404 for strangers until live playback ends", "verdict": "works", "evidence": "Stranger got 'This battle does not exist' during a live room battle and could open it after it ended. The countdown instant itself was not sampled separately from early playback. Arena battles, which showed no Live marker, were viewable during the owner's replay." },
    { "claim": "Replay plays for a second browser at desktop and 390px", "verdict": "works", "evidence": "The arena replay played at desktop width; the spectator dialog fit at 390px." },
    { "claim": "Result dialog works at 390px", "verdict": "broken", "evidence": "The owner's 'Watch again' button spans x=-27 to 103 and is visibly clipped." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "404 on /api/rooms/null logged for the arena owner and for strangers on arena and room battles." },
    { "claim": "A battle from older engine versions shows no orders to anyone, as before", "verdict": "not checked", "evidence": "No older-version battle was available." },
    { "claim": "pnpm check and test counts pass", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "pnpm test:postgres skipped; the query only adds OR status = 'complete'", "verdict": "not checked", "evidence": "Postgres tests not run. In the code, the participant filter was removed from the query and the check is now done after fetching, so that description does not match the diff." }
  ],
  "bugs": [
    { "title": "Spectator result dialog names the wrong winner", "steps": "Finish a battle, open its link as a new guest, go to the result.", "expected": "The title names the winning side, matching the header.", "actual": "The title names the losing side, e.g. 'Alice won' while the header says 'Bob won on a tiebreak'." },
    { "title": "'Watch again' clipped in the owner's result dialog at 390px", "steps": "Finish an arena battle and view the result dialog at 390x844.", "expected": "All three buttons are fully visible.", "actual": "'Watch again' overflows off the left edge (x=-27)." },
    { "title": "Request to /api/rooms/null returns 404 in the result dialog", "steps": "Open the result of an arena battle as its owner, or of any shared battle as a stranger, with the console open.", "expected": "No room request without a room code, and no console errors.", "actual": "GET /api/rooms/null returns 404 and logs an error." }
  ],
  "verdict": "request changes"
}
```
