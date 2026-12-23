Request changes: the spectator dialog names the losing side as the winner. The result screen also makes a failed request for a room called `null`. I closed all pages I opened.

```json
{
  "claims": [
    {
      "claim": "Anyone with a finished battle's link can watch it with both sides' orders.",
      "verdict": "works",
      "evidence": "An isolated guest opened completed arena and room battles, saw each replay start, and saw both sides' orders after skipping to the result."
    },
    {
      "claim": "A Copy link button sits in the result dialog and changes to Copied when clicked.",
      "verdict": "works",
      "evidence": "The arena participant's result showed Copy link; clicking it changed the label to Copied and announced that the link was copied."
    },
    {
      "claim": "Strangers get a neutral dialog naming the winner, both orders and Play Two Generals, with no room code or compile result.",
      "verdict": "broken",
      "evidence": "The guest saw both orders and Play Two Generals, with no room code or compile result in the dialog; the battle response had null roomCode, compileResult and runId. However, the dialog named the loser as the winner in both tested battles."
    },
    {
      "claim": "Battles still in progress stay private, including during countdown and live playback.",
      "verdict": "works",
      "evidence": "A guest opened a room battle during its countdown and reloaded while a participant saw live playback. Both guest requests returned 404 and the page said the battle did not exist. After playback ended, the guest could open it."
    },
    {
      "claim": "The spectator result works at desktop and 390px wide.",
      "verdict": "broken",
      "evidence": "The result and both orders appeared at desktop and in a 390px emulated viewport, but the winner was incorrect at both sizes."
    },
    {
      "claim": "No console errors.",
      "verdict": "broken",
      "evidence": "Opening result dialogs caused a failed request to /api/rooms/null with status 404, producing a console error on both participant and spectator arena views and the spectator room view."
    },
    {
      "claim": "The privacy test was updated and the countdown fix is covered in battles.test.ts.",
      "verdict": "works",
      "evidence": "The commit changes identity.test.ts to expect a finished battle to be visible to a stranger, and adds countdown and playback-boundary access assertions in battles.test.ts. I inspected the changes but did not run the tests."
    },
    {
      "claim": "Lint, typecheck, server tests, engine tests and web tests pass after the fix.",
      "verdict": "not checked",
      "evidence": "I did not run pnpm check or the test suites in this read-only verification."
    },
    {
      "claim": "The PostgreSQL test was skipped because Docker was unavailable.",
      "verdict": "not checked",
      "evidence": "I did not run the PostgreSQL test or check Docker availability."
    },
    {
      "claim": "Battles from older engine versions show no orders to anyone, as before.",
      "verdict": "not checked",
      "evidence": "I did not have an older-engine battle to open."
    }
  ],
  "bugs": [
    {
      "title": "Spectator result names the losing side as winner",
      "steps": "Finish a battle, open its battle link as an isolated guest, and skip to the result. Compare the dialog with the participant result.",
      "expected": "The dialog names the side that won.",
      "actual": "A room participant saw Victory for Alice and the other saw Defeat, while the guest saw Bob won. In an arena battle, the participant saw Defeat against The Bronze Wall while the guest saw Anonymous won."
    },
    {
      "title": "Result screen requests a room with a null code",
      "steps": "Open the result of an arena battle, or open a finished room battle as a guest and skip to the result; inspect the browser network and console.",
      "expected": "The result should not request a room when there is no available room code.",
      "actual": "The browser requests /api/rooms/null, receives 404 and logs a console error."
    }
  ],
  "verdict": "request changes"
}
```
