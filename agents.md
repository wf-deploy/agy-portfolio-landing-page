# Agents Guide (`agents.md`)

Operating guide for coding agents and human contributors working on this profile-driven portfolio website.

## Project Identity & Stack

- **Framework**: Astro 7 (static output, strict Rust `.astro` compiler, Sätteri Markdown processor, Vite 8)
- **Interactive Islands**: Svelte 5 (runes syntax: `$state`, `$derived`, `$props`, `$effect`) via `@astrojs/svelte`
- **Styling**: Vanilla CSS only (no TailwindCSS) using `@layer reset, tokens, base, layouts, components, templates, transitions, utilities;`
- **Navigation & Motion**: Astro `<ClientRouter />` View Transitions API + native CSS `@view-transition { navigation: auto; }` + `document.startViewTransition()` for in-page Svelte state updates
- **Standards Baseline**: Google Chrome `modern-web-guidance` v1.0.x patterns (Baseline Widely/Newly available features with progressive enhancement and explicit fallbacks)

## Core Rules

1. **Single source of truth for people**:
   - Every person's data lives in `profiles/profile-{name}.md` (Markdown with YAML frontmatter).
   - Never hardcode biographical data, titles, works, metrics, or contact info inside `.astro` or `.svelte` templates.
   - Slugs are generated via `src/lib/profiles.ts` (`resolveProfileSlug`): explicit frontmatter `slug` wins; otherwise the filename stem after `profile-` is normalized into a URL-safe kebab-case slug; fallback derives from `name`.

2. **Templates stay distinct and profession-specific**:
   - All templates live under `src/components/templates/` and are registered in `src/lib/templates.ts`.
   - Each profession template (`engineer`, `designer`, `finance`, `law`, `writer`) must preserve its distinct spatial structure, typographic voice, and surface/accent palette — not merely swap an accent color.
   - When adding a new profession template (e.g., `architect`, `researcher`, `doctor`), register it in:
     1. `src/content.config.ts` (`template` enum)
     2. `src/lib/templates.ts` (metadata, palette notes, starter snippet)
     3. `src/components/templates/<Name>Template.astro`
     4. `src/styles/templates.css` (scoped under `[data-template="<name>"]`)
     5. `src/pages/[slug].astro` (template switch)

3. **Astro 7 compiler & lifecycle rules**:
   - Write strictly valid HTML (the Astro 7 Rust compiler rejects unclosed tags or invalid nesting such as `<div>` inside `<p>`).
   - Because `compressHTML: 'jsx'` is enabled, insert `{" "}` explicitly where inline elements on separate lines require whitespace.
   - Any client script interacting with the DOM must hook into `astro:page-load` (not only `DOMContentLoaded`), and theme/root attributes must sync on `astro:before-swap` / `astro:after-swap`.
   - Never duplicate a `view-transition-name` on the same rendered page.

4. **Modern Web Guidance compliance**:
   - **Typography**: Use `rem`, `em`, or `clamp(minRem, ..., maxRem)` with `max <= 2.5 * min`. Never use `px` for `font-size`. Use unitless `line-height`. Never set fixed `block-size`/`height` on text containers. Apply `text-wrap: balance` to headings and `text-wrap: pretty` to body prose (never on `*`).
   - **Color & Dark Mode**: Keep `<meta name="color-scheme" content="light dark">` plus inline FOUC-prevention script. Keep `:root { color-scheme: light dark; }` mapped from `<meta>` via `:has()`. Use raw custom properties + `light-dark()` with `@media (prefers-color-scheme: dark)` fallback. Avoid `in oklch` in `color-mix()` with neutrals (use `in oklab`). Support `@media (forced-colors: active)`. Maintain >= 4.5:1 text contrast and >= 3:1 UI boundary contrast.
   - **Motion**: Wrap opt-in motion and `@view-transition` inside `@media (prefers-reduced-motion: no-preference)` or disable transitions inside `@media (prefers-reduced-motion: reduce)`. Never use global `animation-duration: 0.01ms`. Never animate `scrollbar-color`.
   - **Semantics & Accessibility**: One `<h1>` per page, semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`, `<article>`), native `<dialog>` and `[popover]`, programmatic focus routing on SPA/same-document view updates, and descriptive link labels.

5. **Verification before finishing**:
   - Run `npm run check` (TypeScript + Astro diagnostics).
   - Run `npm run build` (static production build).
   - Inspect key routes (`/`, `/templates`, `/raka-pratama`, `/nadia-tan`, `/daniel-hartono`, `/clara-wijaya`, `/soren-lind`, and a `/[slug]/work/[workId]` detail page) in a real browser across light/dark schemes and desktop/mobile widths.

## Adding a New Profile

1. Copy a starter snippet from `/templates` or duplicate an existing file under `profiles/`.
2. Save it as `profiles/profile-{your-name}.md` (example: `profiles/profile-maya-sari.md`).
3. Update frontmatter variables (`name`, `role`, `template`, `works`, `experience`, `skills`, etc.) and biography prose.
4. Optionally add a portrait/work image under `src/assets/images/` (referenced by filename, e.g., `portrait-engineer.jpg`) or `public/images/` (referenced by `/images/filename.jpg`).
5. Run `npm run build` — the route `/maya-sari` and all `/maya-sari/work/{workId}` pages are generated automatically.
6. To serve a single person's portfolio directly at `/`, set `defaultProfile` in `src/config/site.ts`.
