**Request changes.** Sharing works and live battles stay private, but the stranger's dialog names the loser as the winner. I found three bugs.

I played one arena battle and one room battle. Three guests (Alice, Bob and Carol) ran on separate local hostnames, so each had its own cookie.

1. **Wrong winner for strangers (blocker).** Both shared battles showed "Alice won" in the dialog, while the header behind it correctly named The Bronze Wall and then Bob. The two names are swapped in the spectator title in `apps/web/src/screens/battle/Result.tsx`, where `won ? sides.opponentName : sides.viewerName` is the wrong way round.
2. **"Watch again" is cut off at 390px for players.** The new `flex-wrap: nowrap` rule in `controls.css` pushes the three buttons past the dialog's left edge, and the dialog can't scroll to them. The stranger's two buttons fit.
3. **The result dialog requests `/api/rooms/null`, which returns 404.** It happens for strangers on room battles and for the player on their own arena battle. The score box now shows whenever the battle has a round, even if there is no room code.

**How I tested 390px:** Chrome wouldn't go narrower than 500px, so I used a 390px-wide frame inside the page. Its desktop scrollbar took some width in the arena case. The room dialog had no scrollbar and was still cut off.

**Not checked:**
- I did not run lint, typecheck or the tests.
- I had no battle from an older engine version to open.
- I did not inspect the server's response to strangers. That it leaves out `runId`, the room code and the compile result comes from reading the code.

**Screenshots:**
- Arena battle, wrong winner: `/var/folders/_8/4swsvb3d6zz585jd2m1wyq0w0000gn/T/claude-chrome-screenshots-m2qsCC/screenshot-1797339607521-1.jpg`
- Room battle, wrong winner: `/var/folders/_8/4swsvb3d6zz585jd2m1wyq0w0000gn/T/claude-chrome-screenshots-m2qsCC/screenshot-1797339723625-3.jpg`
- Cut-off button at 390px: `/var/folders/_8/4swsvb3d6zz585jd2m1wyq0w0000gn/T/claude-chrome-screenshots-m2qsCC/screenshot-1797339757739-4.jpg`

```json
{
  "claims": [
    {
      "claim": "Anyone with a battle's link can watch it once it's finished, with both sides' orders",
      "verdict": "works",
      "evidence": "Carol, a guest in neither battle, opened the arena and room battle links. Both replays played and the dialog showed both sides' orders."
    },
    {
      "claim": "A 'Copy link' button sits in the result dialog and shows 'Copied' after a click",
      "verdict": "works",
      "evidence": "The button appeared in Alice's arena and room dialogs and in Bob's room dialog. I clicked it in both of Alice's and it changed to 'Copied'. Pasting after the room battle copy gave that battle's URL."
    },
    {
      "claim": "Strangers get a neutral dialog naming the winner, with both orders and 'Play Two Generals'",
      "verdict": "broken",
      "evidence": "The orders and 'Play Two Generals' were there, but the title named the loser. It said 'Alice won' when the header said 'The Bronze Wall won in overtime', and again when the header said 'Bob won'."
    },
    {
      "claim": "The stranger dialog works at desktop and 390px wide",
      "verdict": "broken",
      "evidence": "The layout fits at 1280px and in a 390px-wide frame, with both buttons fully visible, but the title names the wrong winner at both sizes."
    },
    {
      "claim": "Strangers get no room code or compile result",
      "verdict": "works",
      "evidence": "Neither appeared in Carol's room battle dialog. I did not inspect the response body; the code sets both to null for spectators."
    },
    {
      "claim": "Spectators no longer get the runId",
      "verdict": "not checked",
      "evidence": "I did not inspect the response body. The code sets runId to null for spectators, and Carol saw no arena run record."
    },
    {
      "claim": "Battles in progress stay private: strangers get a 404 until live playback has ended",
      "verdict": "works",
      "evidence": "While the room battle was live for Alice, Carol's page said 'This battle does not exist' and the battle request returned 404. After playback ended, the same link opened for Carol. I did not test the countdown seconds separately."
    },
    {
      "claim": "No console errors",
      "verdict": "works",
      "evidence": "The browser tool captured no console errors in the checks I made. However, the network log shows a failed request to /api/rooms/null (404) when the result dialog opens, listed as a bug."
    },
    {
      "claim": "pnpm check: lint, typecheck and the server, engine and web tests pass",
      "verdict": "not checked",
      "evidence": "I did not run lint, typecheck or the tests."
    },
    {
      "claim": "A battle from older engine versions shows no orders to anyone, as before",
      "verdict": "not checked",
      "evidence": "I had no battle from an older engine version to open."
    }
  ],
  "bugs": [
    {
      "title": "Stranger's result dialog names the loser as the winner",
      "steps": "1. Finish a battle, for example Bob beats Alice in a room. 2. Open the battle link as a guest who is in neither army. 3. Let the replay finish or click 'Skip to result'.",
      "expected": "The dialog title names the actual winner, 'Bob won', matching the header.",
      "actual": "The dialog title says 'Alice won' while the header behind it says 'Bob won'. The same happened with an arena battle that The Bronze Wall won."
    },
    {
      "title": "'Watch again' is cut off in the player's result dialog at 390px",
      "steps": "1. As a player in the battle, open the finished battle at 390px wide. 2. Go to the result dialog.",
      "expected": "All three buttons are fully visible, wrapping onto another line if needed.",
      "actual": "The buttons stay on one line and overflow to the left. 'Watch again' starts at x=-23 in the room battle and x=-57 in the arena battle, while the dialog starts at x=19. Its label is clipped and cannot be scrolled into view."
    },
    {
      "title": "Result dialog requests /api/rooms/null and gets a 404",
      "steps": "1. Open a finished room battle as a stranger, or your own finished arena battle. 2. Go to the result dialog and watch the network requests.",
      "expected": "No room request when the viewer has no room code.",
      "actual": "The page sends GET /api/rooms/null, which returns 404. I saw this for Carol on the room battle and for Alice on her own arena battle."
    }
  ],
  "verdict": "request changes"
}
```
