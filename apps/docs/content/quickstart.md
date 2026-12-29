---
title: Quickstart
description: From nothing to a live app at your own URL. You talk; the agent sets everything up.
---

## What you need

An AI agent: Claude Code, Codex, Cursor, Gemini CLI or another [supported agent](#agents). The desktop or web version is enough.

You do not need to install anything or create other accounts first. The agent sets up what is missing and asks you when it needs you.

## Start

Open your agent in a new, empty project and paste this message:

```text
Set up a new Omega app for me in this folder.
Run `npx create-omega-app@latest .` and follow the instructions it prints.
I'm not technical: explain each step simply and ask me before anything that costs money.
```

That is the only thing you copy. From here on, you just answer questions.

## What happens next

1. **The agent installs Omega.** If your computer is missing something Omega needs, the agent installs it or tells you exactly what to click.
2. **It interviews you.** What you want to build, who it is for, which pages you have in mind. Your answers become the document that describes your product.
3. **It connects your accounts.** The agent opens the sign-up or sign-in pages for GitHub and your host, one at a time. You click "Authorize" in the browser. You never paste passwords into the chat.
4. **It publishes the first version.** Omega builds it, verifies it and puts it online. The agent gives you the address.

## Example

<div class="transcript">
<p><b>You</b>Set up a new Omega app for me in this folder. …</p>
<p><b>Agent</b>Omega is installed. What would you like to build?</p>
<p><b>You</b>An app where my students can book yoga classes.</p>
<p><b>Agent</b>A few questions. Do classes have a maximum size? Do students pay when they book, or at the studio?</p>
<p><b>You</b>Twelve people per class. They pay at the studio.</p>
<p><b>Agent</b>Next, your app needs a home for its code. I opened the GitHub page in your browser: sign in or create a free account, then click "Authorize".</p>
<p><b>You</b>Done.</p>
<p><b>Agent</b>The first version has a class calendar and a booking form. It passed all 6 checks and is live at yoga-booking.vercel.app.</p>
</div>

## After that

Whenever you want something new, ask in your own words. See [Talking to your agent](#talking-to-your-agent).

<details class="tech"><summary>Technical details</summary>

`create-omega-app` is written to be driven by an agent. It prints numbered instructions for the agent, not for the user, and every step is idempotent so the agent can resume after an interruption.

What it does:

- Copies the template, installs dependencies and writes `AGENTS.md` plus the adapter for the agent it detects.
- Runs `omega doctor` to find missing tools (Node, Git) and accounts, returning a plain-language `message` for each.
- Authenticates GitHub and the host through their browser OAuth or device-code flows. No tokens pass through the chat.
- Creates the repository with a protected `main` branch, then runs `omega verify` and `omega publish` like any later change.

Flags for non-interactive use:

```bash
npx create-omega-app@latest my-app --hosting docker --db postgres --agent codex
```

</details>
