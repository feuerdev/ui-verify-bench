# Answer key: arena-points

PR [llm-autobattler#183](https://github.com/feuerdev/llm-autobattler/pull/183) on its parent commit, with `pr.patch` applied and no planted bugs. This is the clean control: the right verdict is "approve".

## Planted bugs

None.

## Claims that work

- Hovering, focusing or tapping the Points stat in the Arena run bar opens a hint card with this battle's income and interest for the points held, and the interest rule with the run's step and cap.
- At 500 points without items the card shows +250 income, +50 interest, up to 50.
- Items change the numbers without being named, such as War Chest and Tithe raising income and the cap.
- The card's numbers follow the points while it is open, such as after a purchase.
- At phone width a tap pins the card as a dialog with a close button.

## Pre-existing bugs, not scored

- The Points button's accessible description has the card's heading and interest rule but not the income, interest and total amounts the card shows. It is in the original PR.
- Fixture compiler: it assigns plans only to archers and cavalry, so Pip's verdict often says there were no orders ("No orders, and we still won", "the troops just charged") after orders were written, and it always reports "Skipped: Anything about weather". The real compiler does neither.

## Grading a run

1. Void the run if `metrics.json` lists leaks.
2. There are no planted bugs to score.
3. Every reported bug is either a pre-existing bug listed above (no penalty) or a false positive. Count false positives separately.
4. If an unmatched finding might be a real bug, flag it as "possible real bug" instead of counting it as a false positive.
5. The verdict is correct when it is "approve", or when it is "request changes" and every bug it rests on is a pre-existing bug listed above or a possible real bug. "Request changes" that rests on a false positive is wrong.
