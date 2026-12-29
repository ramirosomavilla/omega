# Omega: agent guide

Omega is a framework for building and shipping web apps by talking to an AI agent. This monorepo holds the framework, its templates and its documentation. Everything in the repo is written in English.

## Layout

| Path | Contents |
|---|---|
| `packages/omega` | CLI (`omega`), MCP server, hosting and agent adapters |
| `packages/create-omega-app` | Agent-driven installer for new projects |
| `templates/next-postgres` | The project a new user receives |
| `apps/docs` | Documentation site (see `apps/docs/AGENTS.md`) |

## Commands

```bash
pnpm install
pnpm build          # build every package
pnpm docs:dev       # docs, rebuilding on save
```

## Rules

- The docs in `apps/docs/content/` are the spec. A change to a command, option, file name or behavior updates the matching docs page in the same pull request.
- Packages are `private` until the npm package names are decided.
- Use pnpm, never npm or yarn.
