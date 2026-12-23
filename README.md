# UI verification bench

This benchmark measures how well AI agents verify UI pull requests, and which choices make a difference: model, reasoning effort, access to the code and browser tool. Each run gives an agent a real pull request with bugs planted on top, a running app and a browser. Its report is then graded against an answer key.

The models are Claude Haiku, Sonnet and Opus 5.5, Sonnet and Opus 5.6 (through Claude Code), and GPT-6 Luna, GPT-6.1 Terra, GPT-6.2 Sol, GPT-6.2 Astra and GPT-6.3 Astra (through Codex CLI).

The app is Two Generals, a browser strategy game. Its repository is private, so the runs can't be repeated without access to it. The pull request diffs, planted bugs, answer keys, reports and grades are all here.

## Scenarios

| Scenario | Pull request | Planted bugs |
| --- | --- | --- |
| [share-link](scenarios/share-link/) | Share a finished battle by its link | 4 |
| [past-orders](scenarios/past-orders/) | Filter past orders by unit and stance | 4 |
| [feedback](scenarios/feedback/) | Send feedback from the top bar | 4 |
| [arena-points](scenarios/arena-points/) | The Arena points stat explains income and interest | none, the clean control |

Each buggy scenario has one bug per type: state, layout, responsive and console. Two are major and worth 2 points, two are minor and worth 1. A scenario folder contains:

- `pr.md` and `pr.patch`: the pull request's description and diff.
- `commit`: the commit the diff applies to.
- `bugs.patch` and `bugs.json`: the planted bugs and their points.
- `key.md`: the answer key with the planted bugs, the claims that work, known bugs that aren't scored, and the grading rules.

## How a run works

The agent gets [the brief](lib/brief.md) with the pull request's description, a browser tool and 10 minutes. With code access, it also gets a clone whose last commit is the pull request. It runs without personal instructions, skills or plugins. It ends its report with a verdict: approve or request changes.

Each setup ran three times per scenario, the Firefox setups twice.

Claude Opus 5.5 at medium effort graded every report against the answer key, with model and vendor names masked. GPT-6.2 Sol at high effort graded some of the runs a second time as a cross-check.

## Data

`results/<scenario>/<run>/` contains:

- `report.md`: the agent's final report.
- `grade.opus.json`: the grade that counts.
- `grade.json`: the second grade by GPT-6.2 Sol, where there is one.
- `metrics.json`: time, tool calls, tokens, API list price and verdict.
- `meta.json`: model, effort, browser tool, CLI version and start time.

In run names, `haiku`, `sonnet` and `opus` are the 5.5 models. `claude-sonnet-5-5` is a repeat of Sonnet 5.5 at medium effort, run together with the 5.6 models.

`leaks` in `metrics.json` lists commands that may have reached outside the agent's folders. All of them were checked and stay inside the run's own folder.

Home folder paths are shortened to `~`. Raw agent logs aren't included because they contain details of the machine they ran on. Runs that don't count are in [excluded/](excluded/), with the reasons.

This builds the score table and an HTML report from the published grades:

```sh
node lib/analyze.mjs
node lib/report.mjs
```

They write `results/runs.json` and `results/report.html`, and need Node 24.

`node lib/charts.mjs results/runs.json charts` draws the same data as SVG charts into `charts/`.

## Known limits

- All scenarios come from one app, and each setup has few runs. Small differences between setups can be chance.
- The judge is also one of the tested models.
- The series ran on different days with different CLI versions. `meta.json` records the version.
- Claude Code has server-side flags that can change between runs. They weren't recorded before 16 December 2026, and one of them may affect Sonnet 5.5.
- Some finished `feedback` runs were discarded and repeated because their log mentioned a rate limit, which the queue mistook for a usage limit.
- GPT costs are calculated from token counts and [list prices](lib/prices.json). They leave out cache-write fees, which Codex reported as zero tokens, and the higher rate for very long requests. Claude costs are Claude Code's own figure.
- A run that hits the 10-minute limit counts, but has no cost and is left out of the cost average.
- The answer keys are public, so models trained on this repository may know the bugs.

## Running it

This needs the game's repository, set with `APP_REPO`, and the `claude` and `codex` CLIs. Runs use separate CLI homes so they load none of your own settings: sign in once with `CLAUDE_CONFIG_DIR=~/.claude-bench claude` and `CODEX_HOME=~/.codex-bench codex login`. `BENCH_CODEX_BIN` sets the path to the Codex binary. Work happens in `~/bench-work`, or in the folder set with `BENCH_WORK`.

```sh
node bench.mjs run --scenario share-link --harness claude --model claude-opus-5-6 --effort low --code
node lib/queue.mjs queue/claude-5.6.json 2027-01-31T12:00
node lib/judge.mjs results/share-link/<run> opus
```

The first command does one run, the second works through a list of runs until the given time, and the third grades a run. `node bench.mjs up --scenario share-link` starts a scenario's game for checking bugs by hand.

## License

[MIT](LICENSE). The Playwright CLI skill in [tools/playwright-cli-skill/](tools/playwright-cli-skill/) is under [Apache 2.0](tools/playwright-cli-skill/LICENSE).
