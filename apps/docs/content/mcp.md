---
title: MCP server
description: Omega's operations as tools for any MCP-compatible agent.
---

## Overview

MCP is an open standard that lets agents call external tools. Omega exposes its operations as MCP tools, so the agent calls them directly instead of composing shell commands. It is the preferred interface when the agent supports it; the CLI remains as a fallback.

## Configuration

`omega init` adds the server to each agent's configuration. Manually, it looks like this:

```json
{
  "mcpServers": {
    "omega": { "command": "npx", "args": ["omega", "mcp"] }
  }
}
```

## Tools

| Tool | Equivalent | Requires confirmation |
|---|---|---|
| `omega_status` | `omega status` | No |
| `omega_change_start` | `omega change start` | No |
| `omega_change_ready` | `omega change ready` | No |
| `omega_verify` | `omega verify` | No |
| `omega_publish` | `omega publish` | Yes |
| `omega_undo` | `omega undo` | Yes |
| `omega_context_check` | `omega context check` | No |
| `omega_domain_add` | `omega domain add` | Yes |

Tools that require confirmation first return a summary to show the user. They run only when the agent calls them again with the confirmation token it received.

## Resources

The server also exposes the project context as read-only resources: `omega://product`, `omega://decisions`, `omega://glossary` and `omega://criteria`.
