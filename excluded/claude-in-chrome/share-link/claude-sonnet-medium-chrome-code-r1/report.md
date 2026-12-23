I found one bug: the spectator result dialog names the wrong winner. I closed the tab I opened. I didn't edit any files or call the server API directly.

**What I did**
- As Player A, I started a run, recruited one Spearmen squad and fought round 1. I lost 0–42 to The Grey Fletchers. The result dialog showed "Copy link", and clicking it changed the button to "Copied".
- I opened the battle link as a second guest. I used `http://[::1]:5173`, which has its own cookie jar, so the server saw a new guest. The window was about 500px wide, so I didn't test a separate 390px layout.
- The replay played for the guest. The header and scoreboard said "The Grey Fletchers won", 0–42. The dialog title said "Anonymous won".
- Below the title, the dialog showed both sides' orders and a "Play Two Generals" button. It showed no room code, compile result or run record. The word "null" did not appear anywhere on the page.

**The bug**
In `Result.tsx`, the spectator title is `won ? sides.opponentName : sides.viewerName`. That is the wrong way round. `won` means army 0 won, so the title should name army 0. This contradicts the PR's own "The Red Axes won" claim.

**Not checked**
- The in-progress privacy rule, including the room-battle 404 during live playback. I only opened the link after the battle had finished.
- Room battles generally.
- `pnpm check` and the server tests. I only read the diff.
- `pnpm test:postgres`.
- Older-engine battles.
- The 390px width as a separate test.

```json
{
  "claims": [
    { "claim": "A \"Copy link\" button sits in the result dialog; clicking it shows \"Copied\"", "verdict": "works", "evidence": "After round 1, the dialog showed Watch again / Copy link / Prepare round 2. Clicking Copy link changed it to \"Copied\"." },
    { "claim": "Anyone with the link can watch a finished battle, with both sides' orders", "verdict": "works", "evidence": "A new guest opened the link at [::1]:5173. The replay played, and the dialog listed both sides' orders (\"Anonymous wrote: Nothing…\" and \"The Grey Fletchers wrote: …\")." },
    { "claim": "Strangers get a neutral dialog (\"<army> won\", both orders, \"Play Two Generals\")", "verdict": "broken", "evidence": "The dialog showed both orders and \"Play Two Generals\", but the title said \"Anonymous won\". The header and scoreboard said The Grey Fletchers won, 0–42. The spectator title uses the wrong side." },
    { "claim": "Strangers see no room code or compile result", "verdict": "works", "evidence": "The spectator dialog and page text showed no room code, compile result, run record, or \"null\"." },
    { "claim": "Battles still in progress stay private; a room battle is 404 for strangers until live playback ends", "verdict": "not checked", "evidence": "I only opened the link as a stranger after the battle had finished, so I did not test an in-progress battle or a room battle." },
    { "claim": "Works at desktop and 390px wide", "verdict": "not checked", "evidence": "The browser window was about 500px wide. I saw no layout problems there, but I did not test a desktop width or exactly 390px." },
    { "claim": "pnpm check, tests, postgres test, and older-engine battle behaviour", "verdict": "not checked", "evidence": "I did not run any commands. I only read the diff." }
  ],
  "bugs": [
    {
      "title": "Spectator result dialog names the losing side as the winner",
      "steps": "1. As guest A, start a run, recruit a squad and fight round 1 (A lost 0–42). 2. Click Copy link. 3. Open the link as a different guest, for example from another origin such as http://[::1]:5173. 4. Let the replay finish.",
      "expected": "The dialog title says \"The Grey Fletchers won\", matching the page header and scoreboard.",
      "actual": "The dialog title says \"Anonymous won\" while the header says \"The Grey Fletchers won\". `Result.tsx` uses `won ? sides.opponentName : sides.viewerName`, which is inverted."
    }
  ],
  "verdict": "request changes"
}
```
