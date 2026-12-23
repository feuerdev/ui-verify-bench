**feat: share a finished battle by its link**

Anyone with a battle's link can now watch it once it's finished, with both sides' orders. A "Copy link" button sits in the result dialog. Strangers get a neutral dialog ("The Red Axes won", both orders, "Play Two Generals") and no room code or compile result. Battles still in progress stay private.

Updated the privacy test in `identity.test.ts`, it asserted the old 'finished battles are private' rule.

## Verification

- `pnpm check`: lint and typecheck pass, server tests 81 passed (1 skipped, `--maxWorkers=1`), engine and web tests 119 passed

In the game (fixture compiler):
- Player A fought round 1, result dialog shows "Copy link", clicking it shows "Copied"
- A second browser (new guest) opened the link: replay plays, dialog "The Red Axes won" with both sides' orders and "Play Two Generals", at desktop and 390px wide
- No console errors

Skipped:
- `pnpm test:postgres`: no Docker here, the query only adds an `OR status = 'complete'`
- A review found that a room battle went public during the countdown, since the simulation completes before the live playback. Strangers now get a 404 until live playback has ended, covered in `battles.test.ts`. Spectators also no longer get the `runId`
- After the fix: lint, typecheck, server tests 81 passed (1 skipped), engine and web 119 passed
- Not fixed: a battle from older engine versions shows no orders to anyone, as before

