# Omega docs

Documentation for **Omega**, a framework for building and shipping web apps by talking to an AI agent.

## Usage

From the repository root:

```bash
pnpm install
pnpm docs:dev     # rebuilds on save; open apps/docs/dist/index.html in a browser
pnpm docs:build   # writes apps/docs/dist/index.html
```

The output is a single static file (`dist/index.html`) that can be served from any host or Docker image.

## Layout

```
content/nav.json     Sidebar groups and page order
content/*.md         One page per file, with title and description frontmatter
site/template.html   Layout, styles and behavior
scripts/build.mjs    Renders Markdown and inlines it into the template
```
