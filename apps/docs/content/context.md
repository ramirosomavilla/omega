---
title: Context
description: What the agent knows about your app, and how Omega keeps it current.
---

## Why it matters

An agent without context guesses: who the app is for, what was decided, what things are called. Omega gives the agent an organized memory of the project that is written as you work.

## What Omega keeps

| File | Contents | Written by |
|---|---|---|
| `docs/product.md` | What the app is, who it is for, which pages it has | The agent, from the first interview |
| `docs/decisions.md` | Every significant decision, with date and reason | The agent, after each change |
| `docs/glossary.md` | Your domain's terms and what they mean | The agent, when a new term appears |
| `criteria/` | What was verified in each change | The agent, with your approval |
| `AGENTS.md` | Omega's rules for any agent | Omega (do not edit) |

Everything is plain text, written to be read by people. You can open any of these files.

## Example product.md

```md
# Yoga booking

A site where students book classes at the studio.

## Users
- Students: see the class calendar and book.
- Studio owner: sees who is coming to each class.

## Rules
- Each class holds at most 12 people.
- Payment happens at the studio, not online.
```

## How it stays current

- **After every change,** the agent updates the product description, decision log and glossary as needed.
- **Before publishing,** Omega checks that the context is not stale. A new page missing from `product.md`, for example, fails verification.
- **When you switch agents,** the new one reads the same files and continues where the last one stopped.

<details class="tech"><summary>Technical details</summary>

`AGENTS.md` is the standard entry point read by most agents. For agents that use a different file, `omega init` generates a pointer, such as a `CLAUDE.md` that imports `@AGENTS.md`. The staleness check is `omega context check`: it compares routes, data models and criteria against the documents and fails with a list of differences.

</details>
