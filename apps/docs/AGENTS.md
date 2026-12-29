# Omega docs: agent guide

Documentation site for Omega. All content is in English.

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
- Neutral and minimal: system fonts, black, white and greys, 1px rules. No accent colors, gradients, shadows, cards, badges or icons.
