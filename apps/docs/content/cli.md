---
title: CLI
description: The omega commands. The agent runs these; you do not need to.
---

> [!NOTE]
> You do not need this page to use Omega. These are the commands the agent runs on your behalf.

## Project

| Command | Description |
|---|---|
| `npx create-omega-app <name>` | Create a new project from the template |
| `omega init` | Generate agent adapters and git hooks |
| `omega doctor` | Check accounts, permissions and configuration, and explain what is missing |
| `omega status` | Open changes, latest release and verification state |
| `omega upgrade` | Update Omega and the files it manages (`AGENTS.md`, `skills/`, workflows) |

## Changes

| Command | Description |
|---|---|
| `omega change start <name>` | Create an isolated copy to work in (branch and database) |
| `omega change ready` | Push the change and open its preview |
| `omega change discard` | Delete the change and its preview |
| `omega verify [--preview]` | Run the verification layers |
| `omega publish` | Ship one verified change to production |
| `omega undo <change>` | Remove one published change from production, as a new change |

## Context, secrets and domains

| Command | Description |
|---|---|
| `omega context check` | Fail if the project documentation is stale |
| `omega secrets add <NAME>` | Prompt for a value securely and store it on the host |
| `omega domain add <domain>` | Configure a custom domain and its certificate |
| `omega agent add <agent>` | Generate configuration for another agent |
| `omega docker build` | Build the app's Docker image |

## Output for agents

Every command accepts `--json`. The output always has the same shape, including a plain-language `message` the agent can show as is:

```json
{
  "ok": false,
  "step": "verify",
  "message": "The criterion \"After sending, the page shows Thanks\" is not met: the Send button does not respond.",
  "detail": { "layer": 2, "file": "tests/criteria/contact.spec.ts", "test": "shows thank-you message" },
  "next": "fix"
}
```

## Exit codes

| Code | Meaning |
|---|---|
| `0` | Success |
| `1` | A verification failed; the agent can fix it |
| `2` | A person must act (an account, a permission, a confirmation) |
| `3` | Blocked by a guardrail |
