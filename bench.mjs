#!/usr/bin/env node
import { spawn, execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, symlinkSync, writeFileSync, appendFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { brief } from "./lib/brief.mjs";
import { metrics } from "./lib/metrics.mjs";

const ROOT = new URL(".", import.meta.url).pathname.replace(/\/$/, "");
const HOME = homedir();
const APP_REPO = process.env.APP_REPO ?? join(HOME, "Documents/DEV/feuerdev/llm-autobattler");
const WORK = process.env.BENCH_WORK ?? join(HOME, "bench-work");
const HOMES = {
  codex: process.env.BENCH_CODEX_HOME ?? join(HOME, ".codex-bench"),
  claude: process.env.BENCH_CLAUDE_HOME ?? join(HOME, ".claude-bench"),
};
const CODEX = process.env.BENCH_CODEX_BIN ?? join(WORK, "codex/CodexCLI.app/Contents/MacOS/codex");
const PNPM = ["npx", "-y", "pnpm@11.7.0"];
const DEVTOOLS_MCP = ["npx", "-y", "chrome-devtools-mcp@1.14.0", "--headless", "--isolated"];
const PLAYWRIGHT_MCP = ["npx", "-y", "@playwright/mcp@0.0.87", "--headless", "--isolated"];
const FIREFOX_DEVTOOLS_MCP = ["npx", "-y", "@mozilla/firefox-devtools-mcp@0.11.2", "--headless", "--toolPreset", "developer"];
const PLAYWRIGHT_CLI = join(WORK, "tools/playwright-cli/node_modules/.bin/playwright-cli");
const BROWSERS = {
  devtools: { harnesses: ["codex", "claude"], tool: DEVTOOLS_MCP[2], mcp: ["chrome-devtools", DEVTOOLS_MCP] },
  "playwright-mcp": { harnesses: ["claude"], tool: PLAYWRIGHT_MCP[2], mcp: ["playwright", PLAYWRIGHT_MCP] },
  "playwright-mcp-firefox": { harnesses: ["claude"], tool: `${PLAYWRIGHT_MCP[2]} firefox`, mcp: ["playwright", [...PLAYWRIGHT_MCP, "--browser", "firefox"]] },
  "firefox-devtools": { harnesses: ["claude"], tool: FIREFOX_DEVTOOLS_MCP[2], mcp: ["firefox-devtools", FIREFOX_DEVTOOLS_MCP] },
  "playwright-cli": { harnesses: ["claude"], tool: "@playwright/cli@0.1.25" },
  chrome: { harnesses: ["claude"], tool: "Claude in Chrome" },
};
const WEB = "http://localhost:5173/";
const AGENT_TIMEOUT_MS = 10 * 60 * 1000;

const { values: opts, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    scenario: { type: "string" },
    harness: { type: "string" },
    model: { type: "string" },
    effort: { type: "string", default: "medium" },
    browser: { type: "string", default: "devtools" },
    code: { type: "boolean", default: false },
    rep: { type: "string", default: "1" },
    trial: { type: "boolean", default: false },
    prescan: { type: "boolean", default: false },
  },
});

const command = positionals[0];
if (!((command === "run" && opts.harness && opts.model) || command === "up") || !opts.scenario) {
  console.error(`Usage: bench.mjs run --scenario <name> --harness codex|claude --model <id>
  [--effort low|medium|high] [--browser ${Object.keys(BROWSERS).join("|")}] [--code] [--rep N] [--trial] [--prescan]
       bench.mjs up --scenario <name>    Start the scenario's game until stopped`);
  process.exit(1);
}

const browser = BROWSERS[opts.browser];
if (!browser || (command === "run" && !browser.harnesses.includes(opts.harness))) throw new Error(`Browser ${opts.browser} is not available for ${opts.harness}`);
const scenarioDir = join(ROOT, "scenarios", opts.scenario);
if (!existsSync(scenarioDir)) throw new Error(`No scenario ${opts.scenario}`);
const label = command === "up" ? "up" : [opts.harness, opts.model, opts.effort, opts.browser, opts.code ? "code" : "nocode", `r${opts.rep}`].join("-");
const out = command === "up" ? join(WORK, "up", opts.scenario) : join(ROOT, opts.prescan ? "prescan" : opts.trial ? "trials" : "results", opts.scenario, label);
if (command === "run" && existsSync(out)) throw new Error(`${out} already exists`);
const runDir = join(WORK, "runs", `${opts.scenario}-${label}${opts.prescan ? "-prescan" : opts.trial ? "-trial" : ""}`);
const agentDir = join(runDir, "agent");
const codeDir = opts.code ? join(runDir, "code") : null;
const dataDir = join(runDir, "data");
const gameDir = join(WORK, `game-${opts.scenario}`);

const sh = (cmd, args, cwd) => execFileSync(cmd, args, { cwd, stdio: ["ignore", "pipe", "inherit"] }).toString();
const git = (cwd, ...args) => sh("git", args, cwd);

async function up() {
  rmSync(out, { recursive: true, force: true });
  rmSync(runDir, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  mkdirSync(dataDir, { recursive: true });
  prepareGame();
  const game = await startGame();
  console.log(`Game for ${opts.scenario} runs at ${WEB}. Stop with Ctrl-C.`);
  const shutdown = async () => {
    await stop(game);
    process.exit(0);
  };
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
  await new Promise(() => {});
}

async function main() {
  mkdirSync(out, { recursive: true });
  rmSync(runDir, { recursive: true, force: true });
  mkdirSync(agentDir, { recursive: true });
  mkdirSync(dataDir, { recursive: true });

  prepareGame();
  if (codeDir) prepareCode();
  if (opts.browser === "playwright-cli") {
    symlinkSync(PLAYWRIGHT_CLI, join(agentDir, "playwright-cli"));
    cpSync(join(ROOT, "tools/playwright-cli-skill"), join(agentDir, "playwright-cli-guide"), { recursive: true });
  }
  const prompt = brief({ scenarioDir, browser: opts.browser, codeDir, agentDir });
  writeFileSync(join(out, "brief.md"), prompt);
  writeFileSync(
    join(out, "meta.json"),
    JSON.stringify(
      {
        scenario: opts.scenario,
        harness: opts.harness,
        model: opts.model,
        effort: opts.effort,
        browser: opts.browser,
        code: opts.code,
        rep: Number(opts.rep),
        trial: opts.trial,
        prescan: opts.prescan,
        cli: cliVersion(),
        browserTool: browser.tool,
        commit: readFileSync(join(scenarioDir, "commit"), "utf8").trim(),
        bugs: !opts.prescan && existsSync(join(scenarioDir, "bugs.patch")),
        agentDir,
        codeDir,
        started: new Date().toISOString(),
      },
      null,
      2,
    ) + "\n",
  );

  const game = await startGame();
  const startedAt = Date.now();
  let result;
  try {
    result = await runAgent(prompt);
  } finally {
    await stop(game);
  }
  writeFileSync(join(out, "agent.json"), JSON.stringify({ ...result, seconds: Math.round((Date.now() - startedAt) / 1000) }) + "\n");
  if (opts.harness === "claude") recordFlags();
  recordDatabase();
  const summary = metrics(out);
  rmSync(runDir, { recursive: true, force: true });
  console.log(JSON.stringify(summary, null, 2));
}

function prepareGame() {
  const commit = readFileSync(join(scenarioDir, "commit"), "utf8").trim();
  if (!existsSync(gameDir)) {
    git(APP_REPO, "fetch", "-q", "origin");
    git(APP_REPO, "worktree", "add", "-q", "--detach", gameDir, commit);
  }
  git(gameDir, "checkout", "-q", "--", ".");
  git(gameDir, "clean", "-fdq");
  git(gameDir, "checkout", "-q", "--detach", commit);
  applyChange(gameDir);
  sh(PNPM[0], [...PNPM.slice(1), "install", "--frozen-lockfile", "--silent"], gameDir);
}

function applyChange(dir) {
  git(dir, "apply", join(scenarioDir, "pr.patch"));
  if (!opts.prescan && existsSync(join(scenarioDir, "bugs.patch"))) git(dir, "apply", join(scenarioDir, "bugs.patch"));
}

function prepareCode() {
  const title = readFileSync(join(scenarioDir, "pr.md"), "utf8").split("\n")[0].replaceAll("*", "");
  git(WORK, "clone", "-q", "--no-hardlinks", APP_REPO, codeDir);
  git(codeDir, "checkout", "-q", "--detach", readFileSync(join(scenarioDir, "commit"), "utf8").trim());
  applyChange(codeDir);
  git(codeDir, "add", "-A");
  git(codeDir, "-c", "user.name=dev", "-c", "user.email=dev@example.com", "commit", "-qm", title);
  git(codeDir, "remote", "remove", "origin");
  git(codeDir, "checkout", "-q", "-B", "pull-request");
  for (const ref of git(codeDir, "for-each-ref", "--format=%(refname)").split("\n").filter(Boolean)) {
    if (ref !== "refs/heads/pull-request") git(codeDir, "update-ref", "-d", ref);
  }
  git(codeDir, "reflog", "expire", "--expire=now", "--all");
  git(codeDir, "gc", "-q", "--prune=now");
}

function cliVersion() {
  const [cmd, env] = opts.harness === "codex" ? [CODEX, { CODEX_HOME: HOMES.codex }] : ["claude", { CLAUDE_CONFIG_DIR: HOMES.claude }];
  return execFileSync(cmd, ["--version"], { env: { ...process.env, ...env } }).toString().trim();
}

async function startGame() {
  const log = join(out, "game.log");
  const child = spawn(PNPM[0], [...PNPM.slice(1), "dev"], {
    cwd: gameDir,
    detached: true,
    stdio: ["ignore", "pipe", "pipe"],
    env: { ...process.env, LLM_ADAPTER: "fixture", DATA_DIR: dataDir },
  });
  let text = "";
  const capture = (chunk) => {
    text += chunk;
    appendFileSync(log, chunk);
  };
  child.stdout.on("data", capture);
  child.stderr.on("data", capture);
  for (let i = 0; i < 90; i++) {
    if (text.includes("Server listening") && (await reachable(WEB))) return child;
    await sleep(1000);
  }
  await stop(child);
  throw new Error(`The game did not start. See ${log}`);
}

function runAgent(prompt) {
  const [cmd, args, env] = opts.harness === "codex" ? codexCommand(prompt) : claudeCommand(prompt);
  return new Promise((resolve) => {
    const child = spawn(cmd, args, {
      cwd: agentDir,
      detached: true,
      stdio: ["ignore", "pipe", "pipe"],
      env: { ...process.env, ...env },
    });
    child.stdout.on("data", (chunk) => appendFileSync(join(out, "log.jsonl"), chunk));
    child.stderr.on("data", (chunk) => appendFileSync(join(out, "agent.err"), chunk));
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      void stop(child);
    }, AGENT_TIMEOUT_MS);
    child.on("exit", (code, signal) => {
      clearTimeout(timer);
      killGroup(child.pid, "SIGKILL");
      resolve({ exit: code, signal, timedOut });
    });
  });
}

function codexCommand(prompt) {
  const [command, ...args] = DEVTOOLS_MCP;
  const mcp = [
    "-c", `mcp_servers.chrome-devtools.command=${JSON.stringify(command)}`,
    "-c", `mcp_servers.chrome-devtools.args=${JSON.stringify(args)}`,
    "-c", 'mcp_servers.chrome-devtools.default_tools_approval_mode="approve"',
  ];
  return [
    CODEX,
    [
      "exec", "--json", "--ephemeral", "--skip-git-repo-check", "--ignore-user-config", "--ignore-rules",
      "-s", "read-only", "-c", 'approval_policy="never"',
      "-m", opts.model, "-c", `model_reasoning_effort=${JSON.stringify(opts.effort)}`,
      ...mcp, "-C", agentDir, prompt,
    ],
    { CODEX_HOME: HOMES.codex },
  ];
}

function claudeCommand(prompt) {
  const config = join(runDir, "mcp.json");
  const servers = browser.mcp ? { [browser.mcp[0]]: { command: browser.mcp[1][0], args: browser.mcp[1].slice(1) } } : {};
  writeFileSync(config, JSON.stringify({ mcpServers: servers }));
  return [
    "claude",
    [
      "-p", "--model", opts.model, "--effort", opts.effort,
      "--output-format", "stream-json", "--verbose",
      "--permission-mode", "bypassPermissions", "--setting-sources", "",
      "--strict-mcp-config", "--mcp-config", config,
      "--tools", "Bash,Read,Glob,Grep", "--disable-slash-commands",
      ...(opts.browser === "chrome" ? ["--chrome"] : []),
      "--", prompt,
    ],
    { CLAUDE_CONFIG_DIR: HOMES.claude, DISABLE_AUTOUPDATER: "1" },
  ];
}

function recordFlags() {
  const config = JSON.parse(readFileSync(join(HOMES.claude, ".claude.json"), "utf8"));
  writeFileSync(join(out, "flags.json"), JSON.stringify(config.cachedGrowthBookFeatures ?? {}) + "\n");
}

function recordDatabase() {
  const helper = join(gameDir, "apps/server/.bench-database.mjs");
  writeFileSync(helper, readFileSync(join(ROOT, "lib/database.mjs")));
  try {
    writeFileSync(join(out, "database.json"), sh("node", [helper, join(dataDir, "postgres")], join(gameDir, "apps/server")));
  } finally {
    rmSync(helper, { force: true });
  }
}

function killGroup(pid, signal) {
  try {
    process.kill(-pid, signal);
  } catch {}
}

async function stop(child) {
  killGroup(child.pid, "SIGTERM");
  await sleep(3000);
  killGroup(child.pid, "SIGKILL");
}

async function reachable(url) {
  try {
    await fetch(url, { signal: AbortSignal.timeout(2000) });
    return true;
  } catch {
    return false;
  }
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const LOCK = join(WORK, "game.lock");

async function acquireLock() {
  mkdirSync(WORK, { recursive: true });
  while (true) {
    try {
      mkdirSync(LOCK);
      writeFileSync(join(LOCK, "pid"), String(process.pid));
      break;
    } catch {
      let holder = 0;
      try {
        holder = Number(readFileSync(join(LOCK, "pid"), "utf8"));
      } catch {}
      if (holder && !alive(holder)) rmSync(LOCK, { recursive: true, force: true });
      await sleep(5000);
    }
  }
  process.on("exit", () => rmSync(LOCK, { recursive: true, force: true }));
  freePorts();
}

function alive(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

function freePorts() {
  for (const port of [5173, 8787]) {
    try {
      for (const pid of execFileSync("lsof", ["-t", `-iTCP:${port}`, "-sTCP:LISTEN"]).toString().trim().split("\n").filter(Boolean)) {
        process.kill(Number(pid), "SIGKILL");
      }
    } catch {}
  }
}

await acquireLock();
await (command === "up" ? up() : main());
