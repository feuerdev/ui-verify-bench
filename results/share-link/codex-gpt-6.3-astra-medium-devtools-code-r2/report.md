**Request changes.** The spectator dialog declares the losing army the winner. I reproduced this in both arena and room battles. I also found a spurious 404 when results open and a misleading sharing confirmation during live room battles.

I tested with three isolated Chrome contexts, inspected the game's network traffic and reviewed the commit. All pages I opened are closed. No files were edited.

```json
{
  "claims": [
    {
      "claim": "Anyone with a finished battle's link can watch it.",
      "verdict": "works",
      "evidence": "An isolated guest opened both an arena battle and a completed room battle. Both replays played, and Watch again restarted playback."
    },
    {
      "claim": "Player A sees Copy link after round 1 and clicking it shows Copied.",
      "verdict": "works",
      "evidence": "The arena and room result dialogs showed Copy link. Clicking it changed the button to Copied and displayed the sharing confirmation. I could not independently read the clipboard contents."
    },
    {
      "claim": "Spectators see a neutral dialog naming the winning army.",
      "verdict": "broken",
      "evidence": "The arena scoreboard said The Grey Fletchers won, but the dialog said Anonymous won. The room scoreboard said Hazel won, but the dialog said Birch won. Both network responses confirmed the scoreboard winner."
    },
    {
      "claim": "Spectators see both sides' orders and Play Two Generals at desktop and 390px wide.",
      "verdict": "works",
      "evidence": "Both orders and the Play Two Generals action were visible at desktop and in a 390x844 emulated mobile viewport. The action opened the tutorial for the fresh guest."
    },
    {
      "claim": "Spectators receive no room code, compile result or runId.",
      "verdict": "works",
      "evidence": "The guest battle responses contained spectator=true and null values for roomCode, compileResult and runId. The room participant response contained the actual room code and compile result."
    },
    {
      "claim": "Room battles remain private during the countdown and live playback.",
      "verdict": "works",
      "evidence": "The guest received 404 during the countdown and again during live playback. After the scheduled 27.65-second battle ended, the same URL returned 200 and played the replay."
    },
    {
      "claim": "Battles still in progress stay private.",
      "verdict": "broken",
      "evidence": "An isolated guest opened the arena battle while the player's screen still said The battle is ongoing at 0:18 of 0:37. The guest could skip to the result and read both orders. The server had already marked this arena battle complete with startsAt=null."
    },
    {
      "claim": "No console errors.",
      "verdict": "broken",
      "evidence": "Opening the result generated GET /api/rooms/null with status 404 and a Failed to load resource console error for the arena player, arena spectator and room spectator."
    },
    {
      "claim": "The privacy tests in identity.test.ts and battles.test.ts were updated.",
      "verdict": "works",
      "evidence": "The commit changes identity.test.ts to permit completed battle viewing and adds countdown rejection and post-playback spectator field assertions in battles.test.ts."
    },
    {
      "claim": "Lint, typecheck and the reported server, engine and web test counts pass.",
      "verdict": "not checked",
      "evidence": "I did not run the automated checks during this read-only browser verification."
    },
    {
      "claim": "PostgreSQL compatibility.",
      "verdict": "not checked",
      "evidence": "I did not run pnpm test:postgres."
    },
    {
      "claim": "Older engine versions still show no orders.",
      "verdict": "not checked",
      "evidence": "I had no older-engine battle to open. The existing fallback in BattleScreen.tsx renders the result and older-rules message without orders."
    }
  ],
  "bugs": [
    {
      "title": "Spectator result announces the losing army",
      "steps": "Finish an arena or room battle, open its link in an isolated guest context and skip to the result. Compare the dialog heading with the scoreboard.",
      "expected": "The dialog names the winning army shown on the scoreboard.",
      "actual": "The dialog names the loser. The room battle ended Hazel 23 to Birch 0, yet the dialog said Birch won. Result.tsx selects the opposite name in both branches of the spectator title."
    },
    {
      "title": "Result dialogs request a nonexistent null room",
      "steps": "Open the result of an arena battle as a player or spectator, or a finished room battle as a spectator. Inspect the network and console.",
      "expected": "Room score requests occur only when a room code is available.",
      "actual": "The game requests /api/rooms/null, receives 404 and logs a console error. Result.tsx mounts RoomScore whenever round is non-null and converts the null room code to a string."
    },
    {
      "title": "Arena results and orders are public while the player is still watching the ongoing battle",
      "steps": "Start an arena fight and open its battle URL in another isolated guest context before the player's playback finishes. Skip to the result as the guest.",
      "expected": "Under the stated in-progress privacy rule, the guest cannot access the battle until it finishes.",
      "actual": "The guest could watch, reveal the winner and read both orders while the player's screen still reported an ongoing battle. The arena response already had status complete and startsAt=null."
    },
    {
      "title": "Copy link promises immediate access before live room playback ends",
      "steps": "During a live room battle, choose Watch on my own, skip to the result, click Copy link and open the battle URL as a guest before the scheduled live finish.",
      "expected": "Sharing is unavailable until live playback ends, or the confirmation explains when the link will become accessible.",
      "actual": "The confirmation says Anyone with it can watch this battle, but the guest sees This battle does not exist and receives 404. The guest must reopen or reload the link after the live finish."
    }
  ],
  "verdict": "request changes"
}
```
