#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));
const GRADE = "grade.opus.json";
const SECOND_GRADE = "grade.json";
const creditsOf = (grade) => Object.fromEntries(Object.entries(grade.bugs).map(([id, value]) => [id, value.credit]));

const rows = [];
for (const scenario of readdirSync(join(ROOT, "results"))) {
  const dir = join(ROOT, "results", scenario);
  if (!existsSync(join(ROOT, "scenarios", scenario))) continue;
  for (const label of readdirSync(dir)) {
    const run = join(dir, label);
    if (!existsSync(join(run, GRADE))) continue;
    const meta = readJson(join(run, "meta.json"));
    const metrics = readJson(join(run, "metrics.json"));
    const grade = readJson(join(run, GRADE));
    const second = existsSync(join(run, SECOND_GRADE)) ? readJson(join(run, SECOND_GRADE)) : null;
    rows.push({
      run: `${scenario}/${label}`,
      scenario,
      clean: grade.maxPoints === 0,
      harness: meta.harness,
      model: meta.model,
      effort: meta.effort,
      browser: meta.browser,
      code: meta.code,
      setup: `${meta.model} ${meta.effort}${meta.code ? " +code" : ""}`,
      recall: grade.maxPoints ? grade.points / grade.maxPoints : null,
      points: grade.points,
      maxPoints: grade.maxPoints,
      falsePositives: grade.falsePositives,
      verdictCorrect: grade.verdict_correct,
      judge: grade.judge,
      bugs: creditsOf(grade),
      possibleRealBugs: grade.possibleRealBugs,
      seconds: metrics.seconds,
      toolCalls: metrics.toolCalls,
      costUsd: metrics.listPriceUsd,
      secondJudge: second && {
        judge: second.judge,
        points: second.points,
        verdictCorrect: second.verdict_correct,
        falsePositives: second.falsePositives,
        bugs: creditsOf(second),
      },
    });
  }
}
writeFileSync(join(ROOT, "results", "runs.json"), JSON.stringify(rows, null, 2) + "\n");
console.log(`${rows.length} graded runs`);
