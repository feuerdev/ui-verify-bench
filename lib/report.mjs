#!/usr/bin/env node
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const ACCEPTABLE = { recall: 0.6, verdict: 0.95 };
const TOP_RECALL = 0.9;

const percent = (value) => (value == null ? "-" : `${Math.round(value * 100)}%`);
const BASELINE = { effort: "medium", code: true };
const FULL_CELL = 12;
const NAMES = {
  "gpt-6.2-sol": "Sol",
  "gpt-6.3-astra": "Astra 6.3",
  "gpt-6.2-astra": "Astra 6.2",
  "gpt-6.1-terra": "Terra",
  "gpt-6-luna": "Luna",
  haiku: "Haiku 5.5",
  sonnet: "Sonnet 5.5",
  "claude-sonnet-5-5": "Sonnet 5.5 control",
  "claude-sonnet-5-6": "Sonnet 5.6",
  opus: "Opus 5.5",
  "claude-opus-5-6": "Opus 5.6",
};
const TOOLS = {
  "playwright-mcp": "Playwright MCP",
  "playwright-mcp-firefox": "Playwright MCP Firefox",
  "firefox-devtools": "Firefox DevTools MCP",
  "playwright-cli": "Playwright CLI",
  chrome: "Claude in Chrome",
};
const VENDORS = { codex: "OpenAI", claude: "Anthropic" };
const EFFORTS = ["low", "medium", "high"];

const runs = JSON.parse(readFileSync(join(ROOT, "results", "runs.json"), "utf8"));
const mean = (values) => (values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : null);
const median = (values) => {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
};
const standardError = (values) => {
  if (values.length < 2) return null;
  const average = mean(values);
  return Math.sqrt(values.reduce((sum, value) => sum + (value - average) ** 2, 0) / (values.length - 1) / values.length);
};
const nameOf = (setup) =>
  `${NAMES[setup.model] ?? setup.model} ${setup.effort}${setup.code ? "" : ", no code"}${TOOLS[setup.browser] ? `, ${TOOLS[setup.browser]}` : ""}`;

function summarize(group) {
  const buggy = group.filter((run) => !run.clean);
  const recalls = buggy.map((run) => run.recall);
  return {
    runs: group.length,
    buggyRuns: buggy.length,
    recall: mean(recalls),
    recallError: standardError(recalls),
    verdict: mean(group.map((run) => (run.verdictCorrect ? 1 : 0))),
    falsePositives: mean(group.map((run) => run.falsePositives)),
    minutes: median(group.map((run) => run.seconds)) / 60,
    cost: mean(group.filter((run) => run.costUsd != null).map((run) => run.costUsd)),
  };
}

const setups = Object.values(
  Object.groupBy(runs, (run) => [run.harness, run.model, run.effort, run.code, run.browser].join("|")),
).map((group) => {
  const { harness, model, effort, code, browser } = group[0];
  return { harness, vendor: VENDORS[harness], model, effort, code, browser, ...summarize(group) };
});
for (const setup of setups) {
  setup.name = nameOf(setup);
  setup.complete = setup.runs >= FULL_CELL;
  setup.acceptable = setup.complete && setup.recall >= ACCEPTABLE.recall && setup.verdict >= ACCEPTABLE.verdict;
}
const complete = setups.filter((setup) => setup.complete);

const byRecall = (a, b) => b.recall - a.recall || b.verdict - a.verdict || a.falsePositives - b.falsePositives || a.minutes - b.minutes;
const acceptable = setups.filter((setup) => setup.acceptable);
const picks = [
  { title: "Best overall", rule: `Fastest setup with at least ${percent(TOP_RECALL)} recall`, setup: acceptable.filter((setup) => setup.recall >= TOP_RECALL).sort((a, b) => a.minutes - b.minutes)[0] },
  { title: "Best per dollar", rule: "Cheapest acceptable setup", setup: [...acceptable].sort((a, b) => a.cost - b.cost)[0] },
  { title: "Fastest acceptable", rule: "Fastest acceptable setup", setup: [...acceptable].sort((a, b) => a.minutes - b.minutes)[0] },
];

function frontier(key) {
  const sorted = [...complete].sort((a, b) => a[key] - b[key] || b.recall - a.recall);
  const result = [];
  for (const setup of sorted) if (!result.length || setup.recall > result.at(-1).recall) result.push(setup);
  return result;
}

function factorEffects() {
  const models = [...new Set(setups.map((setup) => setup.model))];
  const find = (model, effort, code) => setups.find((setup) => setup.browser === "devtools" && setup.model === model && setup.effort === effort && setup.code === code);
  const comparisons = [
    { factor: "Effort low vs medium", from: [BASELINE.effort, true], to: ["low", true] },
    { factor: "Effort high vs medium", from: [BASELINE.effort, true], to: ["high", true] },
    { factor: "No code access vs code access", from: [BASELINE.effort, true], to: [BASELINE.effort, false] },
  ];
  return comparisons.map(({ factor, from, to }) => {
    const pairs = models.map((model) => [find(model, ...from), find(model, ...to)]).filter(([a, b]) => a && b && a.buggyRuns && b.buggyRuns);
    return {
      factor,
      models: pairs.length,
      recall: mean(pairs.map(([a, b]) => b.recall - a.recall)),
      minutes: mean(pairs.map(([a, b]) => b.minutes - a.minutes)),
      cost: mean(pairs.map(([a, b]) => b.cost - a.cost)),
      perModel: pairs.map(([a, b]) => `${NAMES[a.model] ?? a.model} ${signed(percent(b.recall - a.recall))}`).join(", "),
    };
  });
}

function bugDetection() {
  const credits = {};
  for (const run of runs) for (const [id, credit] of Object.entries(run.bugs)) (credits[`${run.scenario}/${id}`] ??= []).push(credit);
  return Object.entries(credits).map(([bug, values]) => ({ bug, runs: values.length, found: mean(values) }));
}

function judgeAgreement() {
  const pairs = runs.filter((run) => run.secondJudge);
  const credits = pairs.flatMap((run) => Object.keys(run.bugs).map((id) => run.bugs[id] === run.secondJudge.bugs[id]));
  const count = (values) => `${values.filter(Boolean).length} of ${values.length}`;
  return {
    judges: pairs.length ? `${pairs[0].judge.model} ${pairs[0].judge.effort} against ${pairs[0].secondJudge.judge.model} ${pairs[0].secondJudge.judge.effort}` : null,
    rows: [
      ["Planted-bug credits", count(credits)],
      ["Points per run", count(pairs.map((run) => run.points === run.secondJudge.points))],
      ["Verdicts", count(pairs.map((run) => run.verdictCorrect === run.secondJudge.verdictCorrect))],
      ["False positives per run", count(pairs.map((run) => run.falsePositives === run.secondJudge.falsePositives))],
    ],
  };
}

const signed = (text) => (text.startsWith("-") || text === "0%" ? text : `+${text}`);
const usd = (value) => (value < 0.1 ? `$${value.toFixed(3)}` : `$${value.toFixed(2)}`);
const escape = (text) => String(text).replace(/[&<>"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[char]);

function scatter({ key, label, format, log }) {
  const width = 640;
  const height = 360;
  const margin = { top: 16, right: 24, bottom: 44, left: 52 };
  const values = complete.map((setup) => setup[key]).filter((value) => value > 0);
  const [low, high] = log ? [Math.min(...values) / 1.5, Math.max(...values) * 1.5] : [0, Math.max(...values) * 1.1];
  const x = (value) => {
    const share = log ? (Math.log(value) - Math.log(low)) / (Math.log(high) - Math.log(low)) : (value - low) / (high - low);
    return margin.left + share * (width - margin.left - margin.right);
  };
  const y = (value) => margin.top + (1 - value) * (height - margin.top - margin.bottom);
  const ticks = log
    ? [0.01, 0.03, 0.1, 0.3, 1, 3].filter((tick) => tick >= low && tick <= high)
    : Array.from({ length: Math.ceil(high) + 1 }, (_, index) => index);
  const edge = frontier(key);
  const steps = edge.flatMap((setup, index) => {
    const point = [x(setup[key]), y(setup.recall)];
    return index ? [[point[0], y(edge[index - 1].recall)], point] : [point];
  });
  const grid = [0, 0.25, 0.5, 0.75, 1]
    .map((tick) => `<line class="grid" x1="${margin.left}" x2="${width - margin.right}" y1="${y(tick)}" y2="${y(tick)}"/><text class="tick" x="${margin.left - 8}" y="${y(tick) + 4}" text-anchor="end">${percent(tick)}</text>`)
    .join("");
  const xTicks = ticks.map((tick) => `<text class="tick" x="${x(tick)}" y="${height - margin.bottom + 18}" text-anchor="middle">${format(tick)}</text>`).join("");
  const dots = complete
    .map((setup) => {
      const tip = `${setup.vendor} ${setup.name}: recall ${percent(setup.recall)}, ${label.toLowerCase()} ${format(setup[key])}, verdicts ${percent(setup.verdict)}, ${setup.runs} runs`;
      return `<g class="dot" data-tip="${escape(tip)}"><circle class="hit" cx="${x(setup[key])}" cy="${y(setup.recall)}" r="12"/><circle class="mark ${setup.harness}" cx="${x(setup[key])}" cy="${y(setup.recall)}" r="5"/></g>`;
    })
    .join("");
  const labels = placeLabels(
    edge.map((setup) => ({ x: x(setup[key]), y: y(setup.recall), text: setup.name })),
    complete.map((setup) => ({ x: x(setup[key]), y: y(setup.recall) })),
  )
    .map((label) => `<text class="label" x="${label.x}" y="${label.y}" text-anchor="${label.anchor}">${escape(label.text)}</text>`)
    .join("");
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Recall against ${escape(label)} per setup, with the Pareto frontier">
${grid}${xTicks}
<line class="axis" x1="${margin.left}" x2="${width - margin.right}" y1="${y(0)}" y2="${y(0)}"/>
<polyline class="frontier" points="${steps.map((point) => point.join(",")).join(" ")}"/>
${dots}${labels}
<text class="axis-title" x="${(margin.left + width - margin.right) / 2}" y="${height - 6}" text-anchor="middle">${escape(label)}${log ? " (log scale)" : ""}</text>
<text class="axis-title" transform="translate(14 ${(margin.top + height - margin.bottom) / 2}) rotate(-90)" text-anchor="middle">Recall</text>
</svg>`;
}

function placeLabels(points, dots) {
  const boxes = dots.map((dot) => ({ left: dot.x - 7, right: dot.x + 7, top: dot.y - 7, bottom: dot.y + 7 }));
  const overlaps = (box) => boxes.some((other) => box.left < other.right && box.right > other.left && box.top < other.bottom && box.bottom > other.top);
  return points.map((point) => {
    const width = point.text.length * 6.6;
    const candidates = [
      { dx: 9, dy: -8, anchor: "start" },
      { dx: 9, dy: 16, anchor: "start" },
      { dx: -9, dy: -8, anchor: "end" },
      { dx: -9, dy: 16, anchor: "end" },
      { dx: 9, dy: -24, anchor: "start" },
      { dx: 9, dy: 32, anchor: "start" },
    ].map(({ dx, dy, anchor }) => {
      const left = anchor === "start" ? point.x + dx : point.x + dx - width;
      return { x: point.x + dx, y: point.y + dy, anchor, box: { left, right: left + width, top: point.y + dy - 11, bottom: point.y + dy + 3 } };
    });
    const choice = candidates.find((candidate) => !overlaps(candidate.box)) ?? candidates[0];
    boxes.push(choice.box);
    return { ...choice, text: point.text };
  });
}

function table(headers, rows) {
  return `<table><thead><tr>${headers.map((header) => `<th>${header}</th>`).join("")}</tr></thead><tbody>${rows
    .map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`)
    .join("")}</tbody></table>`;
}

const vendors = [...new Set(setups.map((setup) => setup.harness))];
const legend = vendors.map((harness) => `<span class="key"><svg width="12" height="12"><circle class="mark ${harness}" cx="6" cy="6" r="5"/></svg>${VENDORS[harness]}</span>`).join("");
const sortedSetups = [...setups].sort(byRecall);

const html = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>UI verify bench: results</title>
<style>
.viz-root { color-scheme: light; --surface-1: #ffffff; --text-primary: #191919; --text-secondary: #666666; --grid: #e6e6e6; --series-1: #257de0; --series-2: #f47230; }
@media (prefers-color-scheme: dark) { :root:where(:not([data-theme="light"])) .viz-root { color-scheme: dark; --surface-1: #191919; --text-primary: #efefef; --text-secondary: #9c9c9c; --grid: #333333; --series-1: #338ced; --series-2: #e76624; } }
:root[data-theme="dark"] .viz-root { color-scheme: dark; --surface-1: #191919; --text-primary: #efefef; --text-secondary: #9c9c9c; --grid: #333333; --series-1: #338ced; --series-2: #e76624; }
body { margin: 0; }
.viz-root { background: var(--surface-1); color: var(--text-primary); font: 15px/1.5 system-ui, sans-serif; max-width: 960px; margin: 0 auto; padding: 24px; }
h1 { font-size: 24px; margin: 0 0 4px; } h2 { font-size: 18px; margin: 32px 0 8px; }
.muted, .tick, .axis-title { color: var(--text-secondary); fill: var(--text-secondary); }
.tick, .axis-title, .label { font-size: 12px; } .label { fill: var(--text-primary); }
.picks { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; }
.pick { border: 1px solid var(--grid); border-radius: 8px; padding: 12px 16px; }
.pick .value { font-size: 20px; font-weight: 600; }
table { border-collapse: collapse; width: 100%; font-variant-numeric: tabular-nums; font-size: 14px; }
th, td { text-align: left; padding: 6px 8px; border-bottom: 1px solid var(--grid); } th { color: var(--text-secondary); font-weight: 500; }
.grid { stroke: var(--grid); stroke-width: 1; } .axis { stroke: var(--text-secondary); stroke-width: 1; }
.frontier { fill: none; stroke: var(--text-secondary); stroke-width: 2; stroke-dasharray: 4 4; }
.mark { stroke: var(--surface-1); stroke-width: 2; } .mark.codex { fill: var(--series-1); } .mark.claude { fill: var(--series-2); }
.hit { fill: transparent; } .dot:hover .mark { r: 7; }
.key { display: inline-flex; align-items: center; gap: 6px; margin-right: 16px; color: var(--text-secondary); font-size: 13px; }
.tooltip { position: fixed; pointer-events: none; background: var(--text-primary); color: var(--surface-1); font-size: 13px; padding: 6px 8px; border-radius: 6px; display: none; max-width: 320px; }
svg { width: 100%; height: auto; overflow: visible; }
</style>
<body>
<main class="viz-root">
<h1>UI verify bench: results</h1>
<p class="muted">${runs.length} graded runs across ${setups.length} setups. Recall is the share of planted-bug points found on the three buggy PRs. Picks and charts use setups with all ${FULL_CELL} runs. A setup is acceptable with at least ${percent(ACCEPTABLE.recall)} recall and ${percent(ACCEPTABLE.verdict)} correct verdicts. Minutes are medians, cost is the mean API list price per run.</p>

<h2>Picks</h2>
<div class="picks">${picks
  .map(({ title, rule, setup }) => `<div class="pick"><div class="muted">${title}</div><div class="value">${setup ? `${setup.vendor} ${escape(setup.name)}` : "None"}</div><div class="muted">${rule}${setup ? `: ${percent(setup.recall)} recall, ${setup.minutes.toFixed(1)} min, ${usd(setup.cost)}` : ""}</div></div>`)
  .join("")}</div>

<h2>Recall against cost</h2>
<div>${legend}<span class="key">Dashed line: Pareto frontier</span></div>
${scatter({ key: "cost", label: "Cost per run", format: (value) => `$${value}`, log: true })}

<h2>Recall against time</h2>
<div>${legend}<span class="key">Dashed line: Pareto frontier</span></div>
${scatter({ key: "minutes", label: "Median minutes per run", format: (value) => `${value}`, log: false })}

<h2>Setups</h2>
${table(
  ["Vendor", "Setup", "Runs", "Recall", "Verdicts right", "False positives per run", "Minutes", "Cost"],
  sortedSetups.map((setup) => [
    setup.vendor,
    escape(setup.name),
    `${setup.runs}${setup.complete ? "" : " (incomplete)"}`,
    `${percent(setup.recall)}${setup.recallError == null ? "" : ` ± ${percent(setup.recallError)}`}`,
    percent(setup.verdict),
    setup.falsePositives.toFixed(2),
    setup.minutes.toFixed(1),
    usd(setup.cost),
  ]),
)}
<p class="muted">± is one standard error of the mean recall.</p>

<h2>Factor effects</h2>
<p class="muted">Each row compares a setup with the baseline (${BASELINE.effort} effort, code access) of the same model, averaged over the models that have both.</p>
${table(
  ["Change", "Models", "Recall", "Minutes", "Cost", "Recall per model"],
  factorEffects().map((effect) => [
    effect.factor,
    effect.models,
    effect.recall == null ? "-" : signed(percent(effect.recall)),
    effect.minutes == null ? "-" : `${effect.minutes >= 0 ? "+" : ""}${effect.minutes.toFixed(1)}`,
    effect.cost == null ? "-" : `${effect.cost >= 0 ? "+" : "-"}${usd(Math.abs(effect.cost))}`,
    effect.perModel,
  ]),
)}

<h2>Planted bugs</h2>
${table(["Bug", "Runs", "Found"], bugDetection().map((bug) => [bug.bug, bug.runs, percent(bug.found)]))}
${(() => {
  const agreement = judgeAgreement();
  return agreement.judges
    ? `<h2>Judge agreement</h2><p class="muted">Runs graded by both judges, ${escape(agreement.judges)}. Each row counts where they gave the same result.</p>${table(["Compared", "Agreement"], agreement.rows)}`
    : "";
})()}
<div class="tooltip" id="tooltip"></div>
</main>
<script>
const tooltip = document.getElementById("tooltip");
for (const dot of document.querySelectorAll(".dot")) {
  dot.addEventListener("mousemove", (event) => {
    tooltip.textContent = dot.dataset.tip;
    tooltip.style.display = "block";
    tooltip.style.left = event.clientX + 12 + "px";
    tooltip.style.top = event.clientY + 12 + "px";
  });
  dot.addEventListener("mouseleave", () => (tooltip.style.display = "none"));
}
</script>
</body>
</html>
`;

writeFileSync(join(ROOT, "results", "report.html"), html);
console.log(`report for ${runs.length} runs, ${setups.length} setups`);
for (const { title, setup } of picks) console.log(`${title}: ${setup ? `${setup.vendor} ${setup.name}` : "none"}`);
