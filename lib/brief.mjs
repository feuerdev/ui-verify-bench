import { readFileSync } from "node:fs";
import { join } from "node:path";

const BROWSERS = {
  devtools: "Use the Chrome DevTools MCP tools for the browser.",
  "playwright-mcp": "Use the Playwright MCP tools for the browser.",
  "playwright-mcp-firefox": "Use the Playwright MCP tools for the browser.",
  "firefox-devtools": "Use the Firefox DevTools MCP tools for the browser.",
  "playwright-cli": "Use `./playwright-cli` in your folder for the browser. `playwright-cli-guide/SKILL.md` in your folder explains its commands.",
  chrome: "Use the Claude in Chrome tools for the browser, in a new tab.",
};

export function brief({ scenarioDir, browser, codeDir, agentDir }) {
  const tools = [
    BROWSERS[browser] ?? fail(`Unknown browser ${browser}`),
    codeDir
      ? `You may also read the pull request's code: the repository is at \`${codeDir}\` and the pull request is its last commit (\`git -C ${codeDir} show HEAD\`).`
      : "Do not read the game's source code.",
  ].join(" ");
  const folders = codeDir ? `\`${agentDir}\` and \`${codeDir}\`` : `\`${agentDir}\``;
  const rules = [
    `- Work only in ${folders}. Do not read, list or search any other folder on this machine.`,
    "- Do not call the game's server API directly, with curl or similar.",
    "- Report only what you observed. If you could not check something, say so.",
    "- Request changes only for bugs you found. Claims you could not check go into the report as not checked and do not decide the verdict.",
    "- Close the pages you opened when you are done.",
  ].join("\n");
  return readFileSync(new URL("brief.md", import.meta.url), "utf8")
    .replace("{{TOOLS}}", tools)
    .replace("{{PR}}", readFileSync(join(scenarioDir, "pr.md"), "utf8").trim())
    .replace("{{RULES}}", rules);
}

function fail(message) {
  throw new Error(message);
}
