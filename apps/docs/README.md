# Omega docs

Website for **Omega**, a framework for building and shipping web apps by talking to an AI agent: landing page at `/`, documentation at `/docs/`.

## Usage

From the repository root:

```bash
pnpm install
pnpm docs:dev     # rebuilds on save; open apps/docs/dist/index.html in a browser
pnpm docs:build   # writes dist/index.html (landing) and dist/docs/index.html
```

The output is static (two HTML files) and can be served from any host or Docker image. Production runs on Vercel.

## Layout

```
content/nav.json     Sidebar groups and page order
content/*.md         One page per file, with title and description frontmatter
site/landing.html    Landing page
site/template.html   Docs layout, styles and behavior
scripts/build.mjs    Renders Markdown and inlines it into the template
```
