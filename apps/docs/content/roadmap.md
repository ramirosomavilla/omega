---
title: Roadmap
description: What each version of Omega includes.
---

## 0.1: first complete path

- `create-omega-app` with the Next.js and Postgres template.
- Workflows: start, change, status, publish and undo.
- Verification layers 1 to 3.
- Hosting on Vercel and Docker.
- Adapters for Claude Code and Codex.

## 0.2: full verification

- Visual layer with before and after screenshots.
- Production smoke test with automatic rollback.
- Stale context check in CI.
- Adapters for Cursor and Gemini CLI.

## 0.3: more hosts

- Hosting adapters for Fly.io, Railway, Render and Coolify.
- Moving between providers without downtime.
- Custom domains with preview subdomains on every provider.

## Later

- Adopting Omega in existing apps with `omega init`.
- Templates beyond Next.js.
- Collaboration: several people requesting changes to the same app.
