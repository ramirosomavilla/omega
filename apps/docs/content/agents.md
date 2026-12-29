---
title: Agents
description: Use the agent you prefer. Omega works the same way with all of them.
---

## Same rules for every agent

Omega does not depend on a particular agent. Any agent that can read project files and run commands or tools can work with Omega. What differs between agents is convenience, never safety.

## How the pieces connect

| Piece | Standard | Purpose |
|---|---|---|
| Context | `AGENTS.md` | The agent knows the rules and the project |
| Workflows | Agent Skills (`SKILL.md`) | The agent knows how to start, change, publish and undo |
| Actions | MCP or the `omega` CLI | The agent runs Omega operations |
| Guardrails | GitHub, CI and git hooks | Nothing dangerous happens, with any agent |

## Supported agents

Omega generates each agent's configuration when the project is created, or with `omega agent add`:

- **Claude Code:** context, skills, MCP and native hooks.
- **Codex:** context, skills and MCP.
- **Cursor:** context, rules and MCP.
- **Gemini CLI:** context and MCP.
- **Others:** any agent that reads `AGENTS.md` and can run the CLI.

> [!NOTE]
> Agent capabilities change quickly. The exact support matrix is published with each Omega release.

## Switching agents

Say "I want to use another agent" or run `omega agent add <name>`. Context, criteria and history stay the same; the new agent continues where the previous one stopped.
