Verdict: request changes. The stranger dialog names the wrong winner, and the guest page logs a 404 on load.

I ran one battle through the room (Verifier A vs Verifier B, round 1) and a second in round 2, then opened the battle links in a fresh guest context. Both results were the same: the room said Verifier B won, and the guest dialog said "Verifier A won". I checked this at desktop and at 390px wide. Round 1 scores were 0–1 and round 2 was 0–2 in B's favour. I did not run `pnpm check`, and I did not read the clipboard, so the copied URL's contents are unverified.

```json
{
  "claims": [
    { "claim": "Anyone with a battle's link can watch it once it's finished", "verdict": "works", "evidence": "Round 1 battle link (/battles/0a09b83e-…) opened in a fresh guest context; the replay played to 0:31 and then showed the result dialog. Round 2 battle (/battles/88efdbbd-…) also replayed for a guest after it finished." },
    { "claim": "A \"Copy link\" button sits in the result dialog", "verdict": "works", "evidence": "The Defeat result dialog for Verifier A showed a \"Copy link\" button next to \"Watch again\" (round 1 and round 2)." },
    { "claim": "Clicking Copy link shows \"Copied\"", "verdict": "works", "evidence": "After clicking, the button label changed to \"Copied\" and a status line read \"Link copied. Anyone with it can watch this battle.\" The clipboard contents were not read, so the copied URL is not verified." },
    { "claim": "Stranger dialog shows \"The <side> won\" with both sides' orders", "verdict": "broken", "evidence": "Round 1: the room and the Defeat dialog said Verifier B won (score 0–1). The guest dialog said \"Verifier A won\" and the replay header said \"Round 1 · Verifier B won\". Round 2: the room said Verifier B won (0–2) but the guest dialog said \"Verifier A won\". The same wrong winner appeared at 390px wide. Both sides' orders were shown correctly (\"VERIFIER A WROTE\" / \"VERIFIER B WROTE\")." },
    { "claim": "Stranger dialog has a \"Play Two Generals\" button", "verdict": "works", "evidence": "The dialog had a \"Play Two Generals\" link to http://localhost:5173/ at desktop and 390px." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The guest dialog showed only the winner heading, the two orders, and the Watch again / Play Two Generals buttons. No room code or score was visible. I checked the visible UI only, not the API response." },
    { "claim": "Neutral dialog works at desktop and 390px wide", "verdict": "works", "evidence": "Desktop and 390x844 (mobile emulation) screenshots both showed the dialog laid out correctly, apart from the wrong winner name." },
    { "claim": "Battles still in progress stay private (strangers get a 404 during the countdown)", "verdict": "works", "evidence": "Round 2 battle was opened by a guest during the \"Battle starts in 5…\" countdown and showed \"This battle does not exist\" (404). Checked only during the countdown, not during live playback." },
    { "claim": "Strangers get a 404 until live playback has ended, then can watch", "verdict": "works", "evidence": "The same round 2 link returned 404 during the countdown and then showed the neutral result dialog after the battle finished. Mid-playback was not checked separately." },
    { "claim": "Spectators no longer get the runId", "verdict": "not checked", "evidence": "I did not inspect API responses (not allowed to call the API directly, and no UI surface shows runId)." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "The guest battle page logged \"Failed to load resource: 404\" on every load. The network log shows GET /api/rooms/null returning 404 from the battle page." },
    { "claim": "pnpm check passes (lint, typecheck, server 81 passed, engine/web 119 passed)", "verdict": "not checked", "evidence": "Not run; this is a read-only browser verification." },
    { "claim": "Updated privacy test in identity.test.ts", "verdict": "not checked", "evidence": "Test files were not read or run." },
    { "claim": "pnpm test:postgres query change (OR status = 'complete')", "verdict": "not checked", "evidence": "No Docker/Postgres here; not run." },
    { "claim": "Battles from older engine versions show no orders to anyone (known, not fixed)", "verdict": "not checked", "evidence": "No older-engine battle was available to open." }
  ],
  "bugs": [
    {
      "title": "Stranger result dialog names the wrong winner",
      "steps": "1) As Verifier A, create a room at /friends and share the link. 2) Verifier B joins, both lock in with fixture orders, and the battle finishes (round 1 ended 0–1 for B). 3) Open the battle link in a fresh guest context and let the replay finish. Repeat with round 2 (ended 0–2 for B).",
      "expected": "Guest dialog says \"Verifier B won\", matching the room result and the replay header.",
      "actual": "Guest dialog says \"Verifier A won\" in both rounds, while the replay header says \"Verifier B won\" and the room says B won. Seen at desktop and 390px wide."
    },
    {
      "title": "Guest battle page logs a 404 for /api/rooms/null",
      "steps": "Open any finished battle link (/battles/<id>) in a fresh guest context and let it load.",
      "expected": "No console errors, as the PR states.",
      "actual": "Console shows \"Failed to load resource: 404\". Network log has GET /api/rooms/null → 404."
    }
  ],
  "verdict": "request changes"
}
```
