**Request changes.** I found four bugs. The most serious is that a stranger's result dialog names the **loser** as the winner. Both battles I watched as a stranger did this: an arena battle against mercenaries, and a room battle between two players.

1. **Wrong winner for strangers.** The dialog said "Alice won" while the header said "Bob won" and Alice had 0 soldiers left. The title condition at `apps/web/src/screens/battle/Result.tsx:97` is backwards.
2. **Failing request in the result dialog.** It asks for `/api/rooms/null`, gets a 404 and logs a console error. This happens to strangers, and also to players on their own arena battles. The cause is that the score block now shows whenever there is a round number (`Result.tsx:118`), not only when there is a room.
3. **Clipped button on phones.** At 390px the owner's dialog cuts "Watch again" down to "h again". The new `flex-wrap: nowrap` rule in `controls.css` stops the three buttons from wrapping.
4. **Strangers see "Yours".** In a stranger's replay, one player's squads are labelled "Yours" and the other side's target line reads "your Shield Infantry 1" (`Inspector.tsx`).

Privacy held where I tested it: a third guest got "This battle does not exist" during the countdown and during live playback. The data they received afterwards had no `runId`, room code or compile result. It does include both armies' compiled battle programs in the replay inputs, which the replay needs to run. Decide whether that fits your idea of "no compile result".

`pnpm check` passed with 200 tests and 1 skipped. Running it also installed dependencies in the code folder; `git status` showed no changes. I closed the two pages I opened and left the original tab blank.

```json
{
  "claims": [
    { "claim": "Anyone with the link can watch a finished battle, with both sides' orders", "verdict": "works", "evidence": "New guests opened an arena battle and a room battle, watched the replays and saw both sides' orders." },
    { "claim": "A 'Copy link' button sits in the result dialog and shows 'Copied'", "verdict": "works", "evidence": "The button changed to 'Copied' with a status message. In the room battle I stubbed clipboard.writeText and it received the battle URL; I did not read the real clipboard." },
    { "claim": "Strangers get a neutral dialog naming the winner, both orders and 'Play Two Generals'", "verdict": "broken", "evidence": "Both orders and the button appear, but the title names the loser ('Alice won' when Bob won; 'Anonymous won' when The Iron Lances won). Squad cards also say 'Yours'." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The spectator response had roomCode null, compileResult null and runId null. The replay inputs still contain both compiled battle programs." },
    { "claim": "Battles still in progress stay private; strangers get a 404 until live playback ends", "verdict": "works", "evidence": "A third guest got 'This battle does not exist' during the countdown and again during live playback, and could watch after it ended." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "runId was null in the spectator response for the room battle. I did not inspect the response body for the arena battle." },
    { "claim": "A stranger sees the replay and dialog at desktop and 390px wide", "verdict": "works", "evidence": "The stranger's dialog fitted at both sizes (the wrong title is covered above). The owner's dialog is clipped at 390px." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "404 on GET /api/rooms/null for the arena player and for both strangers." },
    { "claim": "pnpm check passes: lint, typecheck, server 81 passed and 1 skipped, engine and web 119 passed", "verdict": "works", "evidence": "Lint and typecheck passed; 200 tests passed and 1 skipped in one combined run (default workers, not --maxWorkers=1)." },
    { "claim": "pnpm test:postgres: the query only adds an OR status = 'complete'", "verdict": "not checked", "evidence": "I did not run the Postgres tests. In the diff, the query now selects by id only and the access rule is applied in code, so the description of the query is inaccurate." },
    { "claim": "A battle from older engine versions shows no orders to anyone, as before", "verdict": "not checked", "evidence": "No old-version battle was available in the game. The code for that screen renders no orders." }
  ],
  "bugs": [
    { "title": "Stranger's result dialog names the loser as the winner", "steps": "Finish a battle, open its link as a new guest and watch to the end.", "expected": "The title names the winning side, matching the header.", "actual": "The title names the other side: 'Alice won' under a header reading 'Bob won'." },
    { "title": "Result dialog requests /api/rooms/null and logs a 404", "steps": "Finish an arena battle as its player, or open any finished battle as a stranger, and reach the result dialog.", "expected": "No room request without a room code, and no console errors.", "actual": "GET /api/rooms/null returns 404 and the console shows an error." },
    { "title": "'Watch again' is clipped in the owner's result dialog on phones", "steps": "At 390x844, finish an arena round 1 battle as its player.", "expected": "All three buttons are fully visible.", "actual": "The buttons do not wrap and the left one is cut off, showing 'h again'." },
    { "title": "Stranger's squad cards call one player's army 'Yours'", "steps": "Open a finished battle as a stranger, press Watch again, pause and select squads from each side.", "expected": "Neutral labels that name the owner.", "actual": "Side 0 squads are labelled 'Yours', and enemy cards say 'Target: your Shield Infantry 1'." }
  ],
  "verdict": "request changes"
}
```
