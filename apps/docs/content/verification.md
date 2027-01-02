---
title: Verification
description: How Omega makes sure every change does what you asked for, without you reading code.
---

## The idea

You do not review code. You review what must be true. Before building, the agent writes criteria in plain language and you approve them. Omega turns those criteria into automated tests and refuses to publish anything that fails them.

## Five layers

| Layer | What it checks | When |
|---|---|---|
| 1. Build | The code compiles, has no type errors and follows the project's style | Every change |
| 2. Criteria | Each approved criterion is tested in a real browser, the way a person would use it | Before the preview |
| 3. Preview | The same tests run against the preview URL, with its own database | On the preview |
| 4. Visual | Before and after screenshots on desktop and mobile, for you to approve | Before publishing |
| 5. Production | A quick test against the live URL. If it fails, you are told and decide what to do | After publishing |

## Criteria accumulate

Every criterion you approve is kept. When you ask for your twentieth change, Omega retests the criteria from the previous nineteen. Adding something new never silently breaks something that worked.

## Writing a criterion

Criteria live in `criteria/`, one file per change, in plain language:

```md
# Contact form

- There is a Contact page in the menu.
- The form asks for name, email and message.
- A missing email is flagged before sending.
- After sending, the page shows "Thanks, we'll get back to you."
```

## Evidence, not promises

The agent never just says "it works". With every change it shows you:

- Which criteria passed, one by one.
- Before and after screenshots, on desktop and mobile.
- The preview link, to try it yourself.

At any moment, `omega status` tells you where each change stands: in progress, verified, in preview, published or undone.

## When something fails

1. The agent reads the error, fixes it and verifies again, up to three times.
2. If it still fails, it stops and explains the problem plainly: "Emails are not sent because no email account is configured. Want me to walk you through it?"
3. Nothing is published while any check is failing.

<details class="tech"><summary>Technical details</summary>

- Layer 1: `tsc --noEmit`, lint and `next build`.
- Layers 2 and 3: each file in `criteria/` maps to a Playwright spec in `tests/criteria/`. The agent writes the spec; Omega requires every criterion line to have at least one matching `test()` by title.
- Layer 4: Playwright captures affected routes at 1280px and 390px and compares them with production.
- Layer 5: a smoke test configured in `omega.config.ts`. On failure, Omega reports it to the agent. It never runs `omega undo` on its own.

```bash
omega verify            # layers 1 and 2, locally
omega verify --preview  # layer 3, against the preview URL
```

</details>
