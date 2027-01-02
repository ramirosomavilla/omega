---
title: Environments
description: Your app exists in three places, each with one purpose.
---

## Three places

| Environment | Purpose | Example address |
|---|---|---|
| Local | Where the agent works. Only you see it, and only if you want to | `localhost:3000` |
| Preview | A full copy per change, with test data, to review and share before publishing | `contact.preview.yourname.com` |
| Production | Your real app. Only verified, approved changes reach it | `yourname.com` |

## One copy per change

When the agent works on a change, Omega creates an isolated copy of your app with its own test database. Several changes can be open at once, each with its own preview. Nothing done in a preview touches real data.

## Publishing

Publishing moves one approved change to production. Changes go out one at a time, so each one can be undone on its own. Omega:

1. Merges the change into the published version.
2. If the change alters the data structure, applies it to a copy first, then to the real data.
3. Deploys the new version.
4. Tests the live URL.
5. If the test fails, tells you what happened. The agent proposes a fix or undoing that change, and you decide. Nothing is undone automatically.

## Undo

Undo works on one change, not on a whole release. "Undo the contact form" removes that change from production, even if other changes were published after it, and keeps the rest.

An undo is itself a change: Omega verifies it and gives it a preview before it goes live. The original change is not lost; it stays available to fix and publish again.

> [!WARNING]
> Undo restores code, never data. If a change deletes or transforms data, Omega warns you before publishing and takes a backup first.

<details class="tech"><summary>Technical details</summary>

- Each change is a branch and a pull request. The preview deploys from the pull request.
- `omega publish` merges exactly one pull request. With several approved changes, each is verified again on top of the previous one before it ships.
- `omega undo <change>` opens a `change/undo-<name>` branch that reverts the change's merge commit, then follows the normal flow. If a later change depends on it, the revert conflicts and the agent explains which change is involved.
- Database per change: a Neon branch when the provider is Neon; with self-hosted Postgres, a temporary database on the same server restored from the latest backup.
- Migrations are generated with Drizzle and applied by `omega publish` before deploying. Destructive migrations (drops, type changes) require explicit confirmation and take a snapshot first.

</details>
