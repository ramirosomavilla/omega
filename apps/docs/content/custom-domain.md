---
title: Custom domain
description: Move from a temporary address to yourname.com.
---

## Where you start

Your app starts on a temporary address from your host, such as `my-app.vercel.app`. It works, and you can switch to your own domain whenever you want.

## Connecting a domain

1. **Buy the domain** from any registrar. The agent can suggest one; the purchase is yours.
2. **Tell the agent** "I want to use yourname.com".
3. **Follow the instructions.** The agent tells you exactly which values to enter in your registrar's settings. You do this once.
4. **Wait for confirmation.** Omega checks every few minutes until the domain responds, then tells you. It can take minutes or a few hours.

HTTPS certificates are set up automatically.

## Previews

With a custom domain, previews get addresses like `contact.preview.yourname.com`, which makes them easy to share before publishing.

<details class="tech"><summary>Technical details</summary>

```bash
omega domain add yourname.com
omega domain status
```

On Vercel, Omega assigns the domain through the project API. On Docker, it configures Caddy with the domain and obtains TLS certificates automatically. Required records: an `A` record for the server and a wildcard `A` record for `*.preview`.

</details>
