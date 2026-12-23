#!/usr/bin/env node
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [runsPath, outDir] = process.argv.slice(2);
if (!runsPath || !outDir) {
  console.error("Usage: charts.mjs <runs.json> <output folder>");
  process.exit(1);
}

const INK = "#191919";
const MUTED = "#666666";
const GRID = "#e7e7e7";
const AXIS = "#c2c2c2";
const GREY = "#c2c2c2";
const BLUE = "#257de0";
const ORANGE = "#f47230";
const HEAT = ["#eef5fd", "#cce3fd", "#84b9f3", "#338ced", "#1757ac"];
const VENDOR_COLOR = { claude: BLUE, codex: ORANGE };
const CONTROL = "claude-sonnet-5-5";
const FULL_CELL = 12;
const EFFORTS = ["low", "medium", "high"];
const MODELS = [
  ["claude-opus-5-6", "Opus 5.6"],
  ["opus", "Opus 5.5"],
  ["claude-sonnet-5-6", "Sonnet 5.6"],
  ["sonnet", "Sonnet 5.5"],
  ["haiku", "Haiku 5.5"],
  ["gpt-6.3-astra", "Astra 6.3"],
  ["gpt-6.2-astra", "Astra 6.2"],
  ["gpt-6.2-sol", "Sol 6.2"],
  ["gpt-6.1-terra", "Terra 6.1"],
  ["gpt-6-luna", "Luna 6"],
];
const NAMES = Object.fromEntries([...MODELS, [CONTROL, "Sonnet 5.5"]]);
const TOOLS = { "playwright-mcp": "Playwright MCP", "playwright-cli": "Playwright CLI" };
const BUGS = [
  ["share-link", "room404", "404 in the console", "console"],
  ["feedback", "nesting", "Invalid HTML nesting", "console"],
  ["past-orders", "key", "React key warning", "console"],
  ["share-link", "winner", "Wrong winner named", "state"],
  ["past-orders", "combined", "Filters don't combine", "state"],
  ["feedback", "note", "Battle note on wrong pages", "state"],
  ["feedback", "clip", "Panel cut off on phone", "responsive"],
  ["share-link", "overflow", "Buttons cut off on phone", "responsive"],
  ["past-orders", "chips", "Chips overflow on phone", "responsive"],
  ["past-orders", "icon", "Wrong icon", "layout"],
  ["feedback", "order", "Send above the text field", "layout"],
  ["share-link", "seal", "Seal missing in dialog", "layout"],
];

const runs = JSON.parse(readFileSync(runsPath, "utf8"));
const mean = (values) => values.reduce((sum, value) => sum + value, 0) / values.length;
const median = (values) => {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
};
const setups = Object.values(Object.groupBy(runs, (run) => [run.harness, run.model, run.effort, run.code, run.browser].join("|")))
  .filter((group) => group.length >= FULL_CELL)
  .map((group) => ({
    ...group[0],
    recall: mean(group.filter((run) => !run.clean).map((run) => run.recall)) * 100,
    minutes: median(group.map((run) => run.seconds)) / 60,
    cost: mean(group.filter((run) => run.costUsd != null).map((run) => run.costUsd)),
  }));
const setupOf = (model, effort, browser = "devtools") =>
  setups.find((setup) => setup.model === model && setup.effort === effort && setup.browser === browser && setup.code);

const escape = (text) => String(text).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
const text = (x, y, content, { size = 13, fill = MUTED, anchor = "start", weight = 400 } = {}) =>
  `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${escape(content)}</text>`;
const line = (x1, y1, x2, y2, stroke = GRID, width = 1, extra = "") =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${stroke}" stroke-width="${width}" ${extra}/>`;
const details = (heading, facts, group) => `data-tip="${escape(heading)}|${escape(facts)}"${group ? ` data-group="${escape(group)}"` : ""}`;
const dot = (x, y, fill, extra = "") => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="${fill}" stroke="#fff" stroke-width="2" ${extra}/>`;
const ring = (x, y, stroke, extra = "") => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" fill="#fff" stroke="${stroke}" stroke-width="2" ${extra}/>`;
const usd = (value) => `$${value < 0.1 ? value.toFixed(3) : value.toFixed(2)}`;
const factsOf = (setup) => `${Math.round(setup.recall)}% recall, ${setup.minutes.toFixed(1)} min, ${usd(setup.cost)}`;
const nameOf = (setup) =>
  [`${NAMES[setup.model]} ${setup.effort}`, setup.model === CONTROL && "repeated 22 Dec", TOOLS[setup.browser], !setup.code && "no code access"].filter(Boolean).join(", ");

function save(name, width, height, title, body) {
  writeFileSync(
    join(outDir, `${name}.svg`),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" role="img" aria-label="${escape(title)}"><rect width="${width}" height="${height}" fill="#fff"/>${body.join("")}</svg>\n`,
  );
}

function costChart() {
  const [width, height, left, right, top, bottom] = [760, 480, 48, 740, 84, 430];
  const [low, high] = [Math.log(0.015), Math.log(2.2)];
  const x = (value) => left + ((Math.log(value) - low) / (high - low)) * (right - left);
  const y = (value) => bottom - ((value - 20) / 80) * (bottom - top);
  const title = "Past about $0.50 a run, extra money finds no extra bugs";
  const body = [text(0, 20, title, { size: 17, fill: INK, weight: 600 }), text(0, 41, "Share of planted-bug points found, by API list price per run (log scale). One dot per setup.")];
  Object.entries({ claude: "Anthropic", codex: "OpenAI" }).forEach(([vendor, name], index) => body.push(dot(6 + index * 95, 60, VENDOR_COLOR[vendor]), text(16 + index * 95, 64.5, name)));
  for (const value of [20, 40, 60, 80, 100]) body.push(line(left, y(value), right, y(value)), text(left - 8, y(value) + 4.5, `${value}%`, { anchor: "end" }));
  for (const value of [0.02, 0.05, 0.1, 0.2, 0.5, 1, 2]) body.push(text(x(value), bottom + 21, `$${value}`, { anchor: "middle" }));

  const frontier = [];
  for (const setup of [...setups].sort((a, b) => a.cost - b.cost || b.recall - a.recall)) if (!frontier.length || setup.recall > frontier.at(-1).recall + 0.01) frontier.push(setup);
  const path = frontier.map((setup, index) => `${index ? `H${x(setup.cost).toFixed(1)}V` : `M${x(setup.cost).toFixed(1)} `}${y(setup.recall).toFixed(1)}`).join("");
  body.push(`<path d="${path}H${right}" fill="none" stroke="${MUTED}" stroke-width="1.5" stroke-dasharray="6 4"/>`);
  for (const setup of [...setups].sort((a, b) => a.cost - b.cost)) {
    const mark = setup.model === CONTROL ? ring : dot;
    body.push(mark(x(setup.cost), y(setup.recall), VENDOR_COLOR[setup.harness], details(nameOf(setup), factsOf(setup), NAMES[setup.model])));
  }

  const labels = [
    ["haiku", "medium", "devtools", -10, -10, "end"],
    ["haiku", "high", "devtools", -10, -10, "end"],
    ["sonnet", "medium", "playwright-mcp", -14, -24, "end"],
    ["claude-opus-5-6", "low", "devtools", 24, 62, "start"],
    ["gpt-6.2-sol", "low", "devtools", 10, 5, "start"],
    ["gpt-6.1-terra", "medium", "devtools", 0, 34, "middle"],
    ["gpt-6-luna", "medium", "devtools", 4, 22, "start"],
    [CONTROL, "medium", "devtools", 0, 22, "middle"],
  ];
  for (const [model, effort, browser, dx, dy, anchor] of labels) {
    const setup = setupOf(model, effort, browser);
    const [cx, cy] = [x(setup.cost), y(setup.recall)];
    if (Math.abs(dy) > 23) body.push(line(cx, cy + Math.sign(dy) * 8, cx + dx * 0.6, cy + dy + (dy > 0 ? -13 : 5), AXIS));
    body.push(text(cx + dx, cy + dy, nameOf(setup), { fill: INK, anchor }));
  }
  body.push(text((left + right) / 2, bottom + 44, "Cost per run", { anchor: "middle" }));
  save("recall-by-cost", width, height, title, body);
}

function effortChart() {
  const [columns, panelWidth, panelHeight, gapX, gapY, top] = [5, 122, 150, 22, 58, 100];
  const width = 760;
  const left = 36;
  const title = "Opus and Sonnet 5.6 are already near the ceiling at low effort";
  const body = [
    text(0, 20, title, { size: 17, fill: INK, weight: 600 }),
    text(0, 41, "Share of planted-bug points found against median minutes, from low to high effort."),
    text(0, 59, "All with Chrome DevTools MCP and code access. Grey: the other models."),
  ];
  const seriesOf = (model) => EFFORTS.map((effort) => setupOf(model, effort)).filter(Boolean);
  MODELS.forEach(([model, name], index) => {
    const x0 = left + (index % columns) * (panelWidth + gapX);
    const y0 = top + Math.floor(index / columns) * (panelHeight + gapY);
    const x = (value) => x0 + (value / 6.5) * panelWidth;
    const y = (value) => y0 + panelHeight - ((value - 20) / 80) * panelHeight;
    const points = (series) => series.map((setup) => `${x(setup.minutes).toFixed(1)},${y(setup.recall).toFixed(1)}`).join(" ");
    body.push(text(x0, y0 - 9, name, { fill: INK, weight: 600 }));
    for (const value of [20, 60, 100]) {
      body.push(line(x0, y(value), x0 + panelWidth, y(value)));
      if (index % columns === 0) body.push(text(x0 - 6, y(value) + 4, `${value}%`, { size: 12, anchor: "end" }));
    }
    for (const value of [0, 2, 4, 6]) body.push(text(x(value), y0 + panelHeight + 17, value, { size: 12, anchor: "middle" }));
    for (const [other] of MODELS) if (other !== model) body.push(`<polyline points="${points(seriesOf(other))}" fill="none" stroke="${GRID}" stroke-width="1.5"/>`);
    const series = seriesOf(model);
    const color = VENDOR_COLOR[series[0].harness];
    body.push(`<polyline points="${points(series)}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round"/>`);
    if (model === "sonnet") {
      const repeat = setupOf(CONTROL, "medium");
      body.push(ring(x(repeat.minutes), y(repeat.recall), color, details(nameOf(repeat), factsOf(repeat))), text(x(repeat.minutes) + 10, y(repeat.recall) + 4, "medium, repeated", { size: 12, fill: INK }));
    }
    series.forEach((setup) => body.push(dot(x(setup.minutes), y(setup.recall), color, details(nameOf(setup), factsOf(setup)))));
    const first = series[0];
    const last = series.at(-1);
    const close = Math.abs(x(last.minutes) - x(first.minutes)) < 34;
    const nearAxis = first.recall < 30;
    const lowAnchor = nearAxis ? "start" : close ? "end" : "middle";
    body.push(text(x(first.minutes) + (nearAxis ? 10 : 0), y(first.recall) + (nearAxis ? 4.5 : 20), "low", { size: 12, fill: INK, anchor: lowAnchor }));
    body.push(text(x(last.minutes), y(last.recall) + 20, "high", { size: 12, fill: INK, anchor: close ? "start" : "middle" }));
  });
  save("effort-by-model", width, top + 2 * panelHeight + gapY + 28, title, body);
}

function bugChart() {
  const [width, left, top, cellWidth, cellHeight] = [760, 250, 116, 51, 26];
  const title = "The best models miss one bug, the others mostly miss phone layouts";
  const body = [
    text(0, 20, title, { size: 17, fill: INK, weight: 600 }),
    text(0, 41, "Share of runs that found each planted bug, all effort levels, with Chrome DevTools MCP and code access."),
  ];
  const creditsOf = (model, scenario, bug) =>
    runs.filter((run) => run.model === model && run.scenario === scenario && run.browser === "devtools" && run.code).map((run) => ({ effort: run.effort, credit: run.bugs[bug] }));
  MODELS.forEach(([, name], column) => {
    const [family, version] = name.split(" ");
    const cx = left + column * cellWidth + cellWidth / 2;
    body.push(text(cx, top - 26, family, { size: 12.5, fill: INK, anchor: "middle" }), text(cx, top - 11, version, { size: 12.5, anchor: "middle" }));
  });
  let y = top;
  let group = null;
  for (const [scenario, bug, name, type] of BUGS) {
    if (type !== group) {
      if (group) y += 9;
      group = type;
      body.push(text(0, y + 17, type[0].toUpperCase() + type.slice(1), { size: 12.5 }));
    }
    body.push(text(left - 10, y + 17, name, { size: 12.5, fill: INK, anchor: "end" }));
    MODELS.forEach(([model, modelName], column) => {
      const credits = creditsOf(model, scenario, bug);
      const value = mean(credits.map(({ credit }) => credit));
      const perEffort = EFFORTS.map((effort) => {
        const matching = credits.filter((entry) => entry.effort === effort);
        return `${effort} ${matching.reduce((sum, { credit }) => sum + credit, 0)} of ${matching.length}`;
      }).join(", ");
      const step = Math.min(HEAT.length - 1, Math.floor(value * HEAT.length));
      body.push(
        `<rect x="${left + column * cellWidth + 1}" y="${y + 1}" width="${cellWidth - 2}" height="${cellHeight - 2}" rx="3" fill="${HEAT[step]}" ${details(`${modelName}: ${name}`, `Runs that found it: ${perEffort}`)}/>`,
        text(left + column * cellWidth + cellWidth / 2, y + 17.5, `${Math.round(value * 100)}%`, { size: 12, fill: step >= 4 ? "#ffffff" : "#0b0b0b", anchor: "middle" }),
      );
    });
    y += cellHeight;
  }
  save("bugs-by-model", width, y + 8, title, body);
}

function toolChart() {
  const pairs = MODELS.flatMap(([model, name]) =>
    EFFORTS.map((effort) => ({ name: `${name} ${effort}`, devtools: setupOf(model, effort), playwright: setupOf(model, effort, "playwright-mcp") })),
  ).filter((pair) => pair.devtools && pair.playwright);
  const [width, labelWidth, top, row] = [760, 136, 104, 30];
  const title = "Playwright MCP is usually cheaper, Chrome DevTools MCP is usually faster";
  const body = [
    text(0, 20, title, { size: 17, fill: INK, weight: 600 }),
    text(0, 41, "Same model and effort with each tool, 12 runs per dot."),
    dot(6, 61, BLUE), text(16, 65.5, "Chrome DevTools MCP"), dot(176, 61, ORANGE), text(186, 65.5, "Playwright MCP"),
  ];
  const panels = [
    { name: "Bugs found", value: (setup) => setup.recall, min: 50, max: 100, ticks: [50, 75, 100], format: (value) => `${value}%` },
    { name: "Median minutes", value: (setup) => setup.minutes, min: 0, max: 5, ticks: [0, 2.5, 5], format: (value) => value },
    { name: "Cost per run", value: (setup) => setup.cost, min: 0, max: 1.25, ticks: [0, 0.5, 1], format: (value) => `$${value}` },
  ];
  const panelWidth = 178;
  const bottom = top + pairs.length * row;
  pairs.forEach((pair, index) => body.push(text(0, top + index * row + 19, pair.name, { fill: INK })));
  panels.forEach((panel, column) => {
    const x0 = labelWidth + column * (panelWidth + 36);
    const x = (value) => x0 + ((value - panel.min) / (panel.max - panel.min)) * panelWidth;
    body.push(text(x0, top - 8, panel.name, { fill: INK, weight: 600 }));
    for (const tick of panel.ticks) body.push(line(x(tick), top, x(tick), bottom), text(x(tick), bottom + 18, panel.format(tick), { size: 12, anchor: "middle" }));
    pairs.forEach((pair, index) => {
      const cy = top + index * row + 15;
      const [a, b] = [panel.value(pair.devtools), panel.value(pair.playwright)];
      body.push(line(x(a), cy, x(b), cy, AXIS, 2), dot(x(b), cy, ORANGE, details(nameOf(pair.playwright), factsOf(pair.playwright))), dot(x(a), cy, BLUE, details(`${pair.name}, Chrome DevTools MCP`, factsOf(pair.devtools))));
    });
  });
  save("devtools-vs-playwright", width, bottom + 30, title, body);
  return pairs.length;
}

mkdirSync(outDir, { recursive: true });
costChart();
effortChart();
bugChart();
console.log(`4 charts from ${runs.length} runs, ${setups.length} full setups, ${toolChart()} tool pairs`);
