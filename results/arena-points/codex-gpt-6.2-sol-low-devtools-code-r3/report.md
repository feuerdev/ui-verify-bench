```json
{
  "claims": [
    {
      "claim": "Hovering over Points at 1280 pixels wide shows the default income and interest.",
      "verdict": "works",
      "evidence": "At 500 points, the tooltip showed +250 income, +50 interest, and +300 total. The rule said 10 per 100 points held, up to 50."
    },
    {
      "claim": "Focusing Points opens the hint.",
      "verdict": "works",
      "evidence": "Tabbing from Replay round 1 focused the Points button and opened the tooltip."
    },
    {
      "claim": "War Chest and Tithe affect the numbers without being named in the hint.",
      "verdict": "works",
      "evidence": "With both items active and 320 points held in round 2, the card showed +270 income, +30 interest, +300 total, and a cap of 75. It listed neither item."
    },
    {
      "claim": "The hint displays the run's own interest step and cap.",
      "verdict": "works",
      "evidence": "The displayed cap rose from 50 to 75 after buying War Chest. The displayed step matched the run's default of 10 per 100 points."
    },
    {
      "claim": "A modified interest step is reflected in the hint.",
      "verdict": "not checked",
      "evidence": "I did not obtain an item that changes the interest step during the test run."
    },
    {
      "claim": "The card pins as a dialog with a Close button at 390 × 844.",
      "verdict": "works",
      "evidence": "Clicking Points in the emulated viewport opened a dialog that fit inside the viewport. Close dismissed it and returned focus to Points."
    },
    {
      "claim": "Tapping Points opens the pinned dialog.",
      "verdict": "not checked",
      "evidence": "With touch emulation enabled, the DevTools click produced a mouse pointer event. This verified click behavior at the mobile size."
    },
    {
      "claim": "A keyboard-pinned card updates when Recruiting Post is purchased.",
      "verdict": "works",
      "evidence": "I pinned the hint with Enter and activated Buy Recruiting Post with Enter. The dialog stayed open as the balance went from 500 to 400 and interest went from +50 to +40."
    },
    {
      "claim": "The hint shows the payout for the upcoming battle.",
      "verdict": "works",
      "evidence": "At 200 points, the Tactics hint predicted +270 income and +20 interest. The battle result awarded the same +290 and round 2 opened at 490 points. The existing Spearmen inspection card also opened in round 2."
    },
    {
      "claim": "pnpm check passed lint, typecheck, and 182 tests with one skipped.",
      "verdict": "not checked",
      "evidence": "I did not run pnpm check in the read-only verification session."
    },
    {
      "claim": "The PR was approved in round 2 after fixing stale values.",
      "verdict": "not checked",
      "evidence": "I reproduced the live update in the running game. I did not verify the review history."
    }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
