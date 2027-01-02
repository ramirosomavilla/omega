---
title: Introduction
description: Omega is a framework for building and shipping web apps by talking to an AI agent.
---

> [!NOTE]
> Omega is in design. These docs describe how version 0.1 will work. Commands and file names may change before release.

## What Omega is

Omega does for AI agents what Next.js does for React. It is a set of conventions that decide where things go, what happens by default, and the safe path from an idea to production.

You describe what you want. Your agent (Claude Code, Codex, Cursor, Gemini CLI or another) writes the code. Omega handles the rest:

- **Context.** The agent always knows what your app is, who it is for, and what was decided before.
- **Verification.** Every change is tested against what you asked for before you see it.
- **Preview.** Every change gets its own URL so you can review it before it goes live.
- **Production.** Shipping is one sentence: "publish it". If something breaks, Omega tells you and you decide: fix it or undo that change.
- **History.** Every change is recorded as a pull request in your repository, even if you never look at it.

## Who it is for

People who are not developers and want their own app at their own URL: a founder testing an idea, a professional who needs a custom tool, a small team without engineers.

You do not need to know what Git, a deploy or a database is. If you later bring in a developer, they will find an ordinary repository with tests and a written record of every decision.

## Principles

- **High trust.** The agent works freely because everything it does is verified, previewed and reversible. You trust the system, not the agent.
- **The agent creates, Omega guarantees.** Creative work is done by the agent. Work that must not fail (branches, verification, deploys, undo) is done by Omega, the same way every time.
- **Nothing ships unverified.** No change reaches production without passing the criteria you approved.
- **Any agent.** The rules live in Omega, not in a specific agent. Switch agents whenever you want.
- **You own everything.** Your code, your repository, your domain. Host on Vercel, on your own server with Docker, or anywhere else.

## How to read these docs

Every page is written first for someone who does not code. Technical detail is kept at the end of the page, in a collapsible section:

<details class="tech"><summary>Technical details</summary>

Omega is a CLI (`omega`) and an MCP server exposing the same operations. The agent never runs `git push` or a deploy directly. It calls Omega, which verifies first and ships second. See [How it works](#how-it-works).

</details>

## Next steps

- To get an app online: [Quickstart](#quickstart).
- To understand what happens underneath: [How it works](#how-it-works).
- For the full command list: [CLI reference](#cli).
