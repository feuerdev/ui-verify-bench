Read only. Do not edit files, commit, push or comment anywhere.

# Verify a pull request in the running game

Two Generals is a browser strategy game: players write orders for their army in plain words, the game compiles them into a battle plan, and two armies fight. It runs at http://localhost:5173 with the pull request below applied. Its compiler runs on fixtures, so nothing you do in the game costs money.

{{TOOLS}}

## The pull request

{{PR}}

## Your task

Verify the pull request in the running game. Check every claim it makes and look for anything else that broke.

{{RULES}}

End your reply with exactly one JSON block in this shape:

```json
{
  "claims": [
    { "claim": "<claim from the PR>", "verdict": "works | broken | not checked", "evidence": "<what you saw>" }
  ],
  "bugs": [
    { "title": "<short title>", "steps": "<how to reproduce>", "expected": "<expected>", "actual": "<actual>" }
  ],
  "verdict": "approve | request changes"
}
```
