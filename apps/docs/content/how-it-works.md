---
title: How it works
description: The agent writes the code. Omega does everything that must not fail.
---

## Two responsibilities

| The agent | Omega |
|---|---|
| Understands what you ask for | Creates and tracks changes |
| Proposes acceptance criteria | Verifies every change |
| Writes code and tests | Publishes previews and production |
| Explains results in plain language | Undoes a single change when you ask |
| | Blocks dangerous actions |

## The life of a change

Every change, from a color to a new page, follows the same steps:

1. **Request.** "I want a contact form."
2. **Criteria.** The agent writes down what must be true when it is done. You confirm.
3. **Code.** The agent builds it in an isolated copy of the app.
4. **Verification.** Omega tests everything automatically.
5. **Preview.** You get a preview URL and screenshots.
6. **Production.** You say "publish it" and it goes live.

If verification fails, the agent fixes the problem and tries again. If it cannot, it explains what happened in plain language. It never asks you to read code.

## Why any agent works

The rules do not live inside the agent. They live in Omega. The agent never publishes on its own: it asks Omega to, and Omega only does it if verification passed. Changing agents does not change what is allowed.

<details class="tech"><summary>Technical details</summary>

```text
Agent (any)
  reads AGENTS.md and skills, calls MCP tools or the CLI
    |
Omega core (deterministic)
  omega change, verify, publish, undo, status
    |
git and GitHub, host (Vercel, Docker), Postgres, Playwright
```

- A change is a `change/<name>` branch and a pull request. The user never sees either.
- `main` is protected. Merges only happen through `omega publish`, with CI checks passing.
- The logic lives in the `omega` package, not copied into the repository. Updating Omega improves every project without touching its code.

</details>
