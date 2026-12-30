# Project Memory (`memory.md`)

Chronological log of architectural decisions, constraints, Modern Web Guidance references, and project context for continuity across sessions.

## 2026-12-29 — Initial Architecture & Scaffolding

### User Request Summary
- Build a simple portfolio landing website guided by Google's `modern-web-guidance` skill.
- Use the newest Astro version (`7.5.4`), Svelte (`5.63.0` via `@astrojs/svelte@9.1.7`) where interactive islands are beneficial, and the View Transitions API for smooth navigation and state updates.
- Keep all person-specific variables editable inside `profile-{name}.md` files.
- Derive URL slugs from those profile files (`/{slug}` and `/{slug}/work/{workId}`).
- Include multiple templates for specific professions (`engineer`, `designer`, `finance`, `law`, `writer` as the "etc" template).
- Maintain `agents.md`, `specs.md`, and `memory.md` at the project root.

### Key Decisions & Rationale
1. **Project Directory**: Placed in `/home/antigravity/portfolio/` to keep the VM home directory (`/home/antigravity`) clean of `node_modules` and build files.
2. **Root `profiles/profile-{name}.md`**: Loaded through Astro 7's Content Layer `glob({ base: './profiles', pattern: 'profile-*.md' })` so end users can locate and edit their profile immediately without navigating deep into `src/content/`.
3. **Vanilla CSS Cascade Layers (No TailwindCSS)**: Aligns with both `web-app-development` skill guidelines and Google's `modern-web-guidance` CSS architecture (`@layer reset, tokens, base, layouts, components, templates, transitions, utilities;`), enabling clean native `light-dark()`, `:has()`, `subgrid`, `@container`, and `@view-transition` rules.
4. **Dual View Transition Strategy**:
   - Progressive-enhancement native cross-document `@view-transition { navigation: auto; }` (with `@media (prefers-reduced-motion: reduce)` override) + `<link rel="expect" href="#main-content" blocking="render">`.
   - Astro `<ClientRouter />` for cross-page shared-element morphs (`transition:name` linking directory → profile hero → work detail), persistent header/theme state, and screen-reader route announcements.
   - Svelte 5 `document.startViewTransition()` in `WorkExplorer.svelte` for animated filtering and view-mode switching with graceful fallback and polite ARIA announcements.
5. **Two-State Color Scheme Toggle**: Follows Google MWG `dark-mode-toggle` guidance — defaults to system preference (`light dark`), removes `localStorage` override when returning to system, never strips stored value retroactively on OS theme change, and keeps CSS working cleanly even with JS disabled via `:root:has(> head > meta[name="color-scheme"][content="..."])`.
6. **Flexible Home Route (`src/config/site.ts`)**: `/` ships as a clean Landing Showcase & Profile Directory demonstrating all 5 templates side by side, while `defaultProfile` lets the owner switch `/` to render a single personal profile directly in one line.

### Sample Profiles Created
- `profiles/profile-raka-pratama.md` → `/raka-pratama` (`engineer` — Principal Distributed Systems Engineer, Jakarta)
- `profiles/profile-nadia-tan.md` → `/nadia-tan` (`designer` — Staff Product & Brand Designer, Singapore / Bali)
- `profiles/profile-daniel-hartono.md` → `/daniel-hartono` (`finance` — Director, Cross-Border M&A Advisory, Jakarta)
- `profiles/profile-clara-wijaya.md` → `/clara-wijaya` (`law` — Partner, Technology & Corporate Counsel, Jakarta)
- `profiles/profile-soren-lind.md` → `/soren-lind` (`writer` — Essayist & Product Strategy Advisor, Copenhagen)

### Modern Web Guidance Guides Consulted (v1.0.5 via `npx modern-web-guidance@latest`)
All queried with `DISABLE_TELEMETRY=1`:
- `cross-document-transitions`
- `consistent-cross-document-transitions`
- `same-document-transitions`
- `directional-navigation-transitions`
- `motion`
- `typography`
- `color`
- `dark-mode`
- `dark-mode-toggle`
- `css-layout`
- `card`
- `navbar`
- `accessibility`

### Asset Notes & Known Constraints
- 9 editorial images generated via `generate_image` and saved to `src/assets/images/`:
  - Portraits: `portrait-engineer.jpg`, `portrait-designer.jpg`, `portrait-finance.jpg`, `portrait-lawyer.jpg`, `portrait-writer.jpg`
  - Work covers: `work-engineer.jpg`, `work-designer.jpg`, `work-finance.jpg`, `work-writer.jpg`
- Image generation quota was reached before generating a dedicated law-library cover photo. Rather than using a placeholder or mismatched image, the `law` template uses an intentional typographic legal-docket cover treatment (parchment, hairline double rule, reference code, geometric SVG chambers seal) alongside Clara's real editorial portrait.
- Contact form dialog (`ContactDialog.svelte`) is intentionally client-side only (`mailto:` handoff + copy-email button) because this is a static portfolio site with no backend mail service configured.

### Astro 7 Specific Gotchas Verified
- Content Layer imports Zod from `astro/zod` (Zod v4).
- `compressHTML: 'jsx'` is default — inline elements separated by newlines need `{" "}` when a space is intended.
- Rust compiler enforces valid HTML nesting strictly.
- Svelte 5 uses runes (`$state`, `$derived`, `$props`, `$effect`) instead of legacy `export let`.
- `astro:transitions` uses `<ClientRouter />` (replacing legacy `<ViewTransitions />`).

### Browser QA & Polish Pass (2026-12-29)
- Verified all 7 flows across `/`, `/templates`, all 5 profile pages, and `/raka-pratama/work/active-active-ledger` at `1280×712` and `390×844` with zero console errors and zero page-level horizontal overflow.
- Fixed hero portrait overlapping the sticky header mid-transition during `WorkExplorer.svelte` filtering by assigning `view-transition-name: site-header` (`z-index: 100`), adopting scoped `explorerEl.startViewTransition()` where supported, and adding an `is-filtering` fallback guard on hero elements.
- Fixed nested timezone parentheses in `EngineerTemplate.astro` (`Jakarta, Indonesia · WIB (UTC+7)`).
- Kept `profile-{name}.md` pills single-line inside the `/` slug-routing card via wider right column track and `white-space: nowrap`.
- Kept finance mandate reference codes (`MND-2026-09`) single-line inside the horizontally scrollable table on `390px` mobile.

