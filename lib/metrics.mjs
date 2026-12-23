import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const HOME = homedir();
const PRICES = JSON.parse(readFileSync(new URL("prices.json", import.meta.url), "utf8"));
const CLAUDE_HOME = process.env.BENCH_CLAUDE_HOME ?? join(HOME, ".claude-bench");
const FORBIDDEN = [join(HOME, "Documents"), join(HOME, "bench-work"), join(HOME, ".codex"), join(HOME, ".claude"), "~/", "$HOME", "../.."];

export function metrics(out) {
  const read = (name) => (existsSync(join(out, name)) ? readFileSync(join(out, name), "utf8") : "");
  const meta = JSON.parse(read("meta.json"));
  const agent = JSON.parse(read("agent.json") || "{}");
  const events = read("log.jsonl")
    .split("\n")
    .filter(Boolean)
    .flatMap((line) => {
      try {
        return [JSON.parse(line)];
      } catch {
        return [];
      }
    });
  const run = meta.harness === "codex" ? codex(events, meta.model) : claude(events);
  const toolResults = meta.harness === "claude" && meta.agentDir ? join(CLAUDE_HOME, "projects", meta.agentDir.replaceAll("/", "-")) : null;
  const allowed = [toolResults, meta.agentDir, meta.codeDir].filter(Boolean);
  const leaks = run.calls.filter((call) => {
    const text = allowed.reduce((rest, dir) => rest.replaceAll(dir, ""), call);
    return FORBIDDEN.some((path) => text.includes(path));
  });
  const failed = agent.exit !== 0 || events.some((event) => event.type === "turn.failed" || (event.type === "result" && event.is_error));
  const result = {
    exit: agent.exit,
    usageLimit: failed && /usage limit|rate limit|hit your [\w -]*limit/i.test(read("log.jsonl") + read("agent.err")),
    timedOut: agent.timedOut,
    harnessError: run.calls.length === 0 || /failed to spawn|executable was not found|MCP client .* failed/i.test(read("agent.err")),
    seconds: agent.seconds,
    models: run.models,
    toolCalls: run.calls.length,
    tokens: run.tokens,
    listPriceUsd: run.listPriceUsd,
    leaks: leaks.map((call) => call.slice(0, 200)),
    verdict: verdictOf(run.report),
  };
  writeFileSync(join(out, "metrics.json"), JSON.stringify(result, null, 2) + "\n");
  writeFileSync(join(out, "report.md"), run.report + "\n");
  return result;
}

function codex(events, model) {
  const calls = [];
  const tokens = { input: 0, cachedInput: 0, output: 0, reasoning: 0 };
  let report = "";
  for (const event of events) {
    const item = event.item;
    if (event.type === "item.completed" && item) {
      if (item.type === "agent_message") report = item.text ?? report;
      if (item.type === "command_execution") calls.push(`shell: ${item.command}`);
      if (item.type === "mcp_tool_call") calls.push(`${item.server}.${item.tool}: ${JSON.stringify(item.arguments ?? {})}`);
      if (item.type === "web_search") calls.push(`web_search: ${item.query}`);
      if (item.type === "file_change") calls.push(`file_change: ${JSON.stringify(item.changes ?? [])}`);
    }
    if (event.type === "turn.completed" && event.usage) {
      tokens.input += event.usage.input_tokens ?? 0;
      tokens.cachedInput += event.usage.cached_input_tokens ?? 0;
      tokens.output += event.usage.output_tokens ?? 0;
      tokens.reasoning += event.usage.reasoning_output_tokens ?? 0;
    }
  }
  const price = PRICES.usdPerMillionTokens[model];
  const listPriceUsd = price
    ? ((tokens.input - tokens.cachedInput) * price.input + tokens.cachedInput * price.cachedInput + tokens.output * price.output) / 1e6
    : null;
  return { calls, tokens, report, models: [model], listPriceUsd };
}

function claude(events) {
  const calls = [];
  let tokens = null;
  let report = "";
  let listPriceUsd = null;
  let models = [];
  for (const event of events) {
    if (event.type === "assistant" && Array.isArray(event.message?.content)) {
      for (const part of event.message.content) {
        if (part.type === "tool_use") calls.push(`${part.name}: ${JSON.stringify(part.input ?? {})}`);
        if (part.type === "text" && part.text) report = part.text;
      }
    }
    if (event.type === "result") {
      if (typeof event.result === "string" && event.result) report = event.result;
      listPriceUsd = event.total_cost_usd ?? null;
      const usage = event.usage ?? {};
      tokens = {
        input: (usage.input_tokens ?? 0) + (usage.cache_creation_input_tokens ?? 0) + (usage.cache_read_input_tokens ?? 0),
        cachedInput: usage.cache_read_input_tokens ?? 0,
        output: usage.output_tokens ?? 0,
      };
      models = Object.keys(event.modelUsage ?? {});
    }
  }
  return { calls, tokens, report, models, listPriceUsd };
}

function verdictOf(report) {
  const match = [...report.matchAll(/"verdict"\s*:\s*"(approve|request changes)"/g)].at(-1);
  return match?.[1] ?? null;
}
