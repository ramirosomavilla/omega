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

Publishing moves an approved change to production. Omega:

1. Merges the change into the published version.
2. If the change alters the data structure, applies it to a copy first, then to the real data.
3. Deploys the new version.
4. Tests the live URL.
5. Rolls back and tells you if anything fails.

## Undo

"Undo the last release" returns production to the previous version in seconds. The change is not lost; it stays available to fix and publish again.

> [!WARNING]
> Undo restores code, not data. If a change deletes or transforms data, Omega warns you before publishing and takes a backup first.

<details class="tech"><summary>Technical details</summary>

- Each change is a branch and a pull request. The preview deploys from the pull request.
- Database per change: a Neon branch when the provider is Neon; with self-hosted Postgres, a temporary database on the same server restored from the latest backup.
- Migrations are generated with Drizzle and applied by `omega publish` before deploying. Destructive migrations (drops, type changes) require explicit confirmation and take a snapshot first.

</details>
