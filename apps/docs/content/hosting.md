---
title: Hosting
description: Omega does not tie you to a provider. Run on Vercel, on your own server with Docker, or anywhere else.
---

## Options

| Option | Good when | Starting cost | Previews |
|---|---|---|---|
| Vercel | You want no maintenance | Free tier | Automatic |
| Docker on your server | You want full control and a fixed cost | A small virtual server | Automatic, on subdomains |
| Docker on a platform | You want Docker without managing a server | Depends on the platform | Depends on the platform |

You can switch later. The app stays the same; only where it runs changes.

## Docker

Every Omega app can be packaged as a Docker image: one artifact that contains the app, ready to run on any server. If your host runs Docker, it runs your app.

With the Docker option, Omega:

- Builds the image on every publish.
- Runs the app, database and HTTPS proxy together on your server.
- Creates a preview per change on its own subdomain, on the same server.
- Backs up the database daily.

Your part is renting the server and giving the agent access once. The agent walks you through it.

## Switching providers

Tell the agent "move the app to my own server", or the reverse. Omega:

1. Sets up the new target.
2. Copies the data.
3. Publishes and verifies on the new target.
4. Only then proposes moving the domain.

The app stays online during the move.

<details class="tech"><summary>Technical details</summary>

Hosting is an adapter with three operations: `build`, `deploy` and `preview`. Undo is a new deploy of a reverted change, not a host rollback. Adapters in 0.1: `vercel` and `docker`. Planned: `fly`, `railway`, `render`, `coolify`.

The template includes a multi-stage `Dockerfile` using Next.js `standalone` output, and a `compose.yaml` with the app, Postgres and Caddy:

```bash
omega docker build                 # local image: my-app:<sha>
docker run -p 3000:3000 --env-file .env my-app:latest
omega publish --hosting docker     # build, push to the registry, deploy over SSH
```

```yaml
# compose.yaml (generated)
services:
  app:
    image: ghcr.io/your-user/my-app:${OMEGA_VERSION}
    env_file: .env.production
  db:
    image: postgres:17
    volumes: [db:/var/lib/postgresql/data]
  caddy:
    image: caddy:2
    ports: ["80:80", "443:443"]
volumes:
  db:
```

Docker previews are `app-<change>` services routed by subdomain through Caddy, removed when the change is published or discarded. The image has no runtime dependency on Omega: it is a standard Next.js app.

</details>
