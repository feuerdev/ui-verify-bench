#!/usr/bin/env node
import { execFileSync, spawnSync } from "node:child_process";
import { appendFileSync, existsSync, readFileSync, rmSync } from "node:fs";
import { join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const [listPath, deadlineText] = process.argv.slice(2);
if (!listPath || !deadlineText) {
  console.error("Usage: queue.mjs <queue/name.json> <deadline, e.g. 2026-12-05T11:00>");
  process.exit(1);
}
const deadline = new Date(deadlineText).getTime();
const runs = JSON.parse(readFileSync(listPath, "utf8"));
const logPath = listPath.replace(/\.json$/, ".log");
const RUN_BUDGET_MS = 12 * 60 * 1000;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const log = (line) => appendFileSync(logPath, `${new Date().toISOString()} ${line}\n`);

const labelOf = (run) =>
  [run.harness, run.model, run.effort, run.browser, run.code ? "code" : "nocode", `r${run.rep}`].join("-");
const outOf = (run) => join(ROOT, "results", run.scenario, labelOf(run));
const metricsOf = (run) => {
  const path = join(outOf(run), "metrics.json");
  return existsSync(path) ? JSON.parse(readFileSync(path, "utf8")) : null;
};
const complete = (metrics) => metrics && !metrics.usageLimit && !metrics.harnessError;

function resetTime(run) {
  const text = ["log.jsonl", "agent.err"].map((name) => join(outOf(run), name)).filter(existsSync).map((path) => readFileSync(path, "utf8")).join("\n");
  const match = text.match(/(?:try again at|resets) (\d{1,2})(?::(\d{2}))?\s*(AM|PM)/i);
  if (!match) return Date.now() + 30 * 60 * 1000;
  let hours = Number(match[1]) % 12;
  if (match[3].toUpperCase() === "PM") hours += 12;
  const at = new Date();
  at.setHours(hours, Number(match[2] ?? 0) + 5, 0, 0);
  if (at.getTime() < Date.now()) at.setDate(at.getDate() + 1);
  return at.getTime();
}

log(`start ${runs.length} runs, deadline ${new Date(deadline).toISOString()}`);
let failures = 0;
for (const [index, run] of runs.entries()) {
  if (complete(metricsOf(run))) continue;
  while (true) {
    if (Date.now() + RUN_BUDGET_MS > deadline) {
      log(`deadline reached before run ${index + 1}/${runs.length}`);
      process.exit(0);
    }
    rmSync(outOf(run), { recursive: true, force: true });
    const args = ["bench.mjs", "run", "--scenario", run.scenario, "--harness", run.harness, "--model", run.model, "--effort", run.effort, "--browser", run.browser, "--rep", String(run.rep)];
    if (run.code) args.push("--code");
    spawnSync("node", args, { cwd: ROOT, stdio: "ignore" });
    const metrics = metricsOf(run);
    if (metrics?.usageLimit) {
      const until = resetTime(run);
      rmSync(outOf(run), { recursive: true, force: true });
      log(`usage limit at ${run.scenario}/${labelOf(run)}, waiting until ${new Date(until).toISOString()}`);
      if (until > deadline) {
        log("reset is after the deadline, stopping");
        process.exit(0);
      }
      await sleep(until - Date.now());
      continue;
    }
    if (!complete(metrics)) {
      failures++;
      log(`failed ${run.scenario}/${labelOf(run)} (${metrics ? "harness error" : "no metrics"}), ${failures} in a row`);
      if (metrics) rmSync(outOf(run), { recursive: true, force: true });
      if (failures >= 3) {
        log("three failures in a row, stopping");
        process.exit(1);
      }
      continue;
    }
    failures = 0;
    log(`done ${index + 1}/${runs.length} ${run.scenario}/${labelOf(run)} ${metrics.seconds}s ${metrics.toolCalls} calls ${metrics.verdict}${metrics.leaks.length ? " LEAKS" : ""}`);
    break;
  }
}
log("all runs complete");
