# Excluded runs

These runs don't count towards the results. The files are the same as in [results/](../results/).

## claude-in-chrome

Claude in Chrome was unreliable when nobody was at the machine. Its resize tool reported success, but the page kept the size it had when the session started, so agents couldn't check the phone layout properly. Attempts to resize also changed the shared window for the next run. The series was stopped early, and two of its runs were never graded.

## sonnet-5.5-replaced

These Sonnet 5.5 runs from 15 December 2026 were much shorter than earlier ones and often stopped after the first bug. The likely cause is a server-side Claude Code flag, `tengu_eager_cupcake`, which was on for the account at the time. The same runs were repeated the next day with the flag off, and the repeats are the ones in `results/`.

The flag wasn't recorded for the runs in this folder. Every Claude run since 16 December 2026 records its flags.
