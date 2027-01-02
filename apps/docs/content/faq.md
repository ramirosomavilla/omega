---
title: FAQ
description: Common questions before getting started.
---

## Do I need to know how to code?

No. You need to explain what you want and check whether the result matches. Omega and the agent handle the rest.

## Do I own the code?

Yes. It lives in your GitHub account and runs on your host. If you stop using Omega, the app keeps working: it is a standard Next.js app.

<details class="tech"><summary>Technical details</summary>

The project template is MIT licensed, so your app carries no restrictions from Omega. Omega itself (CLI, MCP server, installer) uses the Functional Source License (FSL-1.1-MIT): you can use it for any purpose, including commercial apps, except to build a product that competes with Omega. Each release becomes MIT two years after it ships.

</details>

## What does it cost?

Omega is free. You pay for what you use from each service: your AI agent, your host and your domain. A small app usually fits in free tiers or on an inexpensive server.

## What if production breaks?

Omega tests the app after every release. If something fails, the agent tells you what happened and proposes a fix or undoing that change. Nothing is undone without your approval, and undoing one change never takes others with it.

## Can I bring in a developer?

Yes. They will find an ordinary repository with tests, documentation and a history of changes with their reasons. They can work with or without an agent, as long as their changes pass the same verification.

## Which agent should I use?

Any [supported agent](#agents) works. If you have no preference, pick the one you already use. You can switch later without losing anything.

## Does it work with an existing app?

Not yet. Version 0.1 is for new projects. Adopting Omega in existing apps is on the [roadmap](#roadmap).
