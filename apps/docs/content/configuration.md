---
title: Configuration
description: Every option in omega.config.ts.
---

## Example

```ts
import { defineConfig } from 'omega';

export default defineConfig({
  name: 'yoga-booking',

  hosting: {
    provider: 'docker',             // 'vercel' | 'docker'
    server: 'deploy@203.0.113.10',
    registry: 'ghcr.io/your-user',
  },

  database: {
    provider: 'postgres',           // 'neon' | 'postgres'
    backups: 'daily',
  },

  domain: 'yogabooking.com',

  verification: {
    retries: 3,
    screenshots: [1280, 390],
    smoke: ['/', '/classes', '/book'],
  },

  agents: ['claude-code', 'codex'],
});
```

## Options

| Option | Default | Description |
|---|---|---|
| `name` | folder name | Project identifier, lowercase |
| `hosting.provider` | `'vercel'` | Where the app runs. See [Hosting](#hosting) |
| `hosting.server` | none | SSH user and host, `docker` only |
| `hosting.registry` | `ghcr.io/<user>` | Image registry, `docker` only |
| `database.provider` | `'neon'` | `'neon'` or self-hosted `'postgres'` |
| `database.backups` | `'daily'` | `'daily'`, `'hourly'` or `'off'` |
| `domain` | none | Custom production domain |
| `verification.retries` | `3` | Attempts before the agent asks for help |
| `verification.screenshots` | `[1280, 390]` | Viewport widths for the visual layer |
| `verification.smoke` | `['/']` | Routes tested after publishing |
| `agents` | detected agent | Agents to generate adapters for |

Secrets never go in this file. See [Guardrails](#guardrails).
