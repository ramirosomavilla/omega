---
title: Guardrails
description: What Omega does not allow, for you or the agent, so nothing breaks by accident.
---

## Safe by default

Agents make mistakes. Omega assumes they will and puts guardrails where a mistake would be expensive. The guardrails do not depend on the agent behaving well: they sit where the agent cannot bypass them.

## What is blocked

| Action | Reason | What happens instead |
|---|---|---|
| Publishing without verification | The core rule | The agent must go through `omega publish` |
| Editing production directly | Every change must be recorded | A change is created, with its preview |
| Committing passwords or keys | They would be exposed | Stored in the host's secret manager |
| Deleting real data | Irreversible | Requires your confirmation and a backup |
| Rewriting history | Traceability would be lost | History is only appended to |
| Spending money | Your decision | The agent asks you |

## Secrets stay out of the chat

When your app needs a key, such as one for an email service, the agent never asks you to paste it into the conversation. It runs `omega secrets add`, which opens a secure prompt. The value goes straight to your host and never appears in the code or the chat.

<details class="tech"><summary>Technical details</summary>

Guardrails apply at four levels, strongest first:

1. **GitHub.** Protected `main`, required CI checks, no force push.
2. **CI.** `omega verify` and `omega context check` as required checks, plus secret scanning.
3. **Local git hooks.** Block commits containing secrets and direct pushes to `main`.
4. **Agent adapters.** Each agent's native hooks and permissions, where available. A convenient first line, but real safety does not depend on them.

</details>
