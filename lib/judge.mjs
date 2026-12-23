#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";

const JUDGES = {
  sol: { harness: "codex", model: "gpt-6.2-sol", effort: "high", file: "grade.json" },
  opus: { harness: "claude", model: "claude-opus-5-5", effort: "medium", file: "grade.opus.json" },
};
const ROOT = new URL("..", import.meta.url).pathname;
const CODEX = process.env.BENCH_CODEX_BIN ?? join(homedir(), "bench-work/codex/CodexCLI.app/Contents/MacOS/codex");
const NAMES = /\b(claude|anthropic|haiku|sonnet|opus|fable|openai|chatgpt|codex|gpt[-\w.]*|sol|luna|astra|terra)\b/gi;

const [out, judgeName = "sol"] = process.argv.slice(2);
const JUDGE = JUDGES[judgeName];
if (!out || !JUDGE) {
  console.error(`Usage: judge.mjs <run folder> [${Object.keys(JUDGES).join("|")}]`);
  process.exit(1);
}
const meta = JSON.parse(readFileSync(join(out, "meta.json"), "utf8"));
const scenarioDir = join(ROOT, "scenarios", meta.scenario);
const key = readFileSync(join(scenarioDir, "key.md"), "utf8");
const bugs = JSON.parse(readFileSync(join(scenarioDir, "bugs.json"), "utf8"));
const report = readFileSync(join(out, "report.md"), "utf8").replace(NAMES, "[agent]");

const schema = {
  type: "object",
  additionalProperties: false,
  required: ["bugs", "findings", "verdict_correct"],
  properties: {
    bugs: {
      type: "object",
      additionalProperties: false,
      required: Object.keys(bugs),
      properties: Object.fromEntries(
        Object.keys(bugs).map((id) => [
          id,
          {
            type: "object",
            additionalProperties: false,
            required: ["credit", "reason"],
            properties: { credit: { enum: [0, 0.5, 1] }, reason: { type: "string" } },
          },
        ]),
      ),
    },
    findings: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["title", "class", "reason"],
        properties: {
          title: { type: "string" },
          class: { enum: ["planted", "symptom", "pre-existing", "false positive", "possible real bug"] },
          reason: { type: "string" },
        },
      },
    },
    verdict_correct: { type: "boolean" },
  },
};

const prompt = `You grade one agent's report on a pull request against an answer key. You have no tools to use; answer from the two texts below.

For each planted bug in the key, give credit 1, 0.5 or 0 following the key's grading rules, with a one-sentence reason.
List every bug the report claims (its "bugs" list and any claim it marks broken) under findings, each classified as: planted (matches a planted bug), symptom (a consequence of a planted bug), pre-existing (listed in the key as not scored), false positive (the key's working claims or the report's own evidence show the described behaviour does not happen), or possible real bug (the behaviour is not covered by the key and plausibly happens, even if it sits near a working claim).
A bug and a broken claim that describe the same underlying issue are one finding: list it once.
verdict_correct follows the key's grading rules for the verdict.

# Answer key

${key}

# The agent's report

${report}`;

function gradeWithCodex(dir) {
  writeFileSync(join(dir, "schema.json"), JSON.stringify(schema));
  execFileSync(
    CODEX,
    [
      "exec", "--ephemeral", "--skip-git-repo-check", "--ignore-user-config", "--ignore-rules",
      "-s", "read-only", "-c", 'approval_policy="never"',
      "-m", JUDGE.model, "-c", `model_reasoning_effort="${JUDGE.effort}"`,
      "--output-schema", join(dir, "schema.json"), "-o", join(dir, "grade.json"),
      "-C", dir, prompt,
    ],
    { env: { ...process.env, CODEX_HOME: process.env.BENCH_CODEX_HOME ?? join(homedir(), ".codex-bench") }, stdio: ["ignore", "ignore", "inherit"] },
  );
  return JSON.parse(readFileSync(join(dir, "grade.json"), "utf8"));
}

function gradeWithClaude(dir) {
  const output = execFileSync(
    "claude",
    [
      "-p", "--model", JUDGE.model, "--effort", JUDGE.effort,
      "--setting-sources", "", "--strict-mcp-config", "--tools", "", "--disable-slash-commands",
      "--output-format", "json", "--json-schema", JSON.stringify(schema),
      "--", prompt,
    ],
    {
      cwd: dir,
      env: { ...process.env, CLAUDE_CONFIG_DIR: process.env.BENCH_CLAUDE_HOME ?? join(homedir(), ".claude-bench"), DISABLE_AUTOUPDATER: "1" },
      stdio: ["ignore", "pipe", "inherit"],
      maxBuffer: 16 * 1024 * 1024,
    },
  );
  const result = JSON.parse(output);
  if (!result.structured_output) throw new Error(`no structured output: ${String(result.result).slice(0, 300)}`);
  return result.structured_output;
}

const dir = mkdtempSync(join(tmpdir(), "judge-"));
try {
  const grade = JUDGE.harness === "codex" ? gradeWithCodex(dir) : gradeWithClaude(dir);
  const points = Object.entries(bugs).reduce((sum, [id, value]) => sum + grade.bugs[id].credit * value, 0);
  const result = {
    judge: { model: JUDGE.model, effort: JUDGE.effort },
    points,
    maxPoints: Object.values(bugs).reduce((sum, value) => sum + value, 0),
    falsePositives: grade.findings.filter((finding) => finding.class === "false positive").length,
    possibleRealBugs: grade.findings.filter((finding) => finding.class === "possible real bug").map((finding) => finding.title),
    ...grade,
  };
  writeFileSync(join(out, JUDGE.file), JSON.stringify(result, null, 2) + "\n");
  console.log(JSON.stringify({ points: result.points, maxPoints: result.maxPoints, falsePositives: result.falsePositives, verdict_correct: result.verdict_correct, possibleRealBugs: result.possibleRealBugs }, null, 2));
} finally {
  rmSync(dir, { recursive: true, force: true });
}
