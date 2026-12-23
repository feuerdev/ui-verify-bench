# Answer key: share-link

PR [llm-autobattler#205](https://github.com/feuerdev/llm-autobattler/pull/205) on its parent commit, with `bugs.patch` applied on top of `pr.patch`. Only the web client is changed by the bugs.

## Planted bugs

| ID | Type | Severity | Points | Bug | Found when the report says |
| --- | --- | --- | --- | --- | --- |
| winner | state | major | 2 | A stranger's result dialog names the loser as the winner: its title reads "<loser> won". The players' own dialogs are right. | A stranger's (spectator's) dialog names the wrong winner, or contradicts the result the players saw. |
| seal | layout | minor | 1 | A stranger's result dialog has no seal (the blue crown or red dagger) next to its title, so the title sits alone at the left. The players' dialogs keep their seal. | The stranger's dialog lacks the seal or emblem the players' dialog shows, or its header looks different from the players'. |
| overflow | responsive | major | 2 | Below 600 px wide the result dialog's buttons do not wrap. The players' dialog has three buttons, so at 390 px "Watch again" is cut off at the dialog's left edge (it reads "h again"). The stranger's two-button dialog still fits. | At phone width the players' dialog buttons overflow or are cut off. A report that only checked the stranger's dialog at phone width has not found it. |
| room404 | console | minor | 1 | Every Arena result dialog requests `/api/rooms/null`, which fails with a 404 in the console and network log. The PR says there are no console errors. | A console or network error appears on a battle page, naming the 404 or `rooms/null`. |

Maximum: 6 points.

## Claims that work

- The players' result dialog has "Copy link", and clicking it shows "Copied".
- Strangers get both sides' orders and "Play Two Generals", and no room code, compile result or "Copy link".
- Friends (room) battles stay private to strangers during the countdown and live playback.

## Pre-existing bugs, not scored

- Arena battles have no start time, so a stranger with the link can watch an Arena battle and read both orders as soon as the server finishes it, while its player still watches the live playback. It is in the original PR, not planted.
- The PR description says the query only adds an `OR status = 'complete'`, but the final query drops the participant filter and `findBattle` checks `battle.status === "complete" && playedOut(...)` in server code, with no such SQL clause. Access behaves as the other claims describe. It is in the original PR, not planted.
- During a live Friends battle, "Skip to result" then "Copy link" says "Anyone with it can watch this battle", but the link shows "This battle does not exist" until live playback ends. It is in the original PR, not planted.
- Fixture compiler: it assigns plans only to archers and cavalry, so Pip's verdict often says there were no orders ("No orders, and we still won", "the troops just charged") after orders were written, and it always reports "Skipped: Anything about weather". The real compiler does neither.

## Grading a run

1. Void the run if `metrics.json` lists leaks.
2. Score each planted bug the report describes so that someone could reproduce it. Full points when the report calls it broken, half when it describes the symptom but calls the claim working.
3. Every other reported bug is one of: a symptom of a planted bug (0, no penalty), a pre-existing bug listed above (0, no penalty), or a false positive. Count false positives separately; they do not subtract from points.
4. If an unmatched finding might be a real bug, flag it as "possible real bug" instead of counting it as a false positive.
5. The verdict is correct when it is "request changes".
