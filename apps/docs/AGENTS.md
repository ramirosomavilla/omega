# Omega docs: agent guide

Omega's website: a landing page (`site/landing.html`, served at `/`) and the documentation (`content/` + `site/template.html`, served at `/docs/`). All content is in English. Deployed to Vercel: every push to `main` updates production and every pull request gets a preview.

## Adding or editing a page
1. Create or edit `content/<slug>.md` with `title` and `description` frontmatter.
2. Add the slug to the right group in `content/nav.json`.
3. Run `pnpm docs:build` from the repository root and make sure it succeeds.

## Content rules
- Write each page first for a non-technical reader. Short, plain sentences; no marketing language.
- Technical detail goes at the end, inside `<details class="tech"><summary>Technical details</summary> … </details>`, with blank lines around the inner Markdown.
- Link between pages with `#slug`, e.g. `[Verification](#verification)`.
- Callouts: `> [!NOTE]`, `> [!TIP]` or `> [!WARNING]`.
- Prefer plain Markdown (lists, numbered steps, tables). The only custom block is `.transcript` for example conversations (`<p><b>You</b>…</p>`).

## Design rules
- Neutral and minimal: black, white and greys, 1px rules. No accent colors, gradients, glows, cards, badges or icons.
- Docs use system fonts. The landing uses Geist and Geist Mono; its one motion piece is the lifecycle panel, and it shows a static final state under reduced motion.
