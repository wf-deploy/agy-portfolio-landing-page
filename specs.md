# Specifications (`specs.md`)

Technical and product specification for the Profile-Driven Portfolio Landing Website.

## 1. Goals

- Deliver a calm, editorial, production-grade portfolio landing site powered by Astro 7 and Svelte 5.
- Store **all** person-specific data inside standalone Markdown files named `profiles/profile-{name}.md`.
- Automatically generate clean URL slugs (`/{slug}` and `/{slug}/work/{workId}`) from each profile file.
- Provide distinct, profession-native portfolio templates (`engineer`, `designer`, `finance`, `law`, `writer`) that remain easy to extend.
- Implement smooth page and state transitions using the **View Transitions API** (both Astro `<ClientRouter />` shared-element morphs and progressive-enhancement native `@view-transition` CSS + `document.startViewTransition()`).
- Follow Google Chrome's **Modern Web Guidance** (v1.0.x) across HTML, CSS, Typography, Color, Dark Mode, Cards, Navbar, Motion, View Transitions, and Accessibility.

## 2. Routing Architecture

| Route | Purpose | Data Source |
| --- | --- | --- |
| `/` | Portfolio landing showcase & directory of all profiles + templates (or redirects/renders `defaultProfile` if configured in `src/config/site.ts`) | `getCollection('profiles')` |
| `/templates` | Template gallery, design breakdown, and interactive `profile-{name}.md` starter generator (Svelte 5 island) | `TEMPLATE_REGISTRY` |
| `/[slug]` | Dedicated portfolio landing page rendered using the profile's selected profession template | Matching entry from `profiles` collection |
| `/[slug]/work/[workId]` | Detailed case study / mandate / matter / essay page with directional & shared-element view transitions | Matching `work` item in profile frontmatter |

### Slug Resolution Algorithm (`src/lib/profiles.ts`)

1. If frontmatter defines `slug`, sanitize to kebab-case and use it.
2. Otherwise strip leading `profile-` and trailing `.md` from the filename (`profile-raka-pratama.md` → `raka-pratama`).
3. If filename yields an empty slug, slugify `frontmatter.name`.
4. Ensure uniqueness during `getStaticPaths()` (duplicate slugs fail the build with an explicit error).

## 3. Profile Schema (`profiles/profile-{name}.md`)

Validated with Zod (`astro/zod`) via Astro Content Layer `glob()` loader in `src/content.config.ts`.

Required fields:
- `name: string`
- `role: string`
- `template: 'engineer' | 'designer' | 'finance' | 'law' | 'writer'`
- `tagline: string`
- `location: string`
- `email: string`
- `works: WorkItem[]` (at least 1 item recommended)

Optional fields:
- `slug?: string` (overrides filename-derived URL slug)
- `featured?: boolean` (pins to landing showcase hero)
- `order?: number` (deterministic directory sorting)
- `monogram?: string` (2-letter editorial mark when portrait omitted)
- `pronouns?: string`
- `timezone?: string`
- `availability?: string`
- `phone?: string`
- `website?: string`
- `avatar?: string` (filename inside `src/assets/images/` or root-relative `/images/...` path)
- `avatarAlt?: string`
- `accentColor?: string` (optional CSS hex/oklch override scoped to the profile root)
- `socials?: { platform: string; label: string; url: string }[]`
- `stats?: { label: string; value: string; context?: string }[]`
- `credentials?: { label: string; issuer: string; year?: string }[]`
- `skills?: { group: string; items: string[] }[]`
- `experience?: { role: string; organization: string; period: string; location?: string; summary: string; outcomes?: string[] }[]`
- `education?: { degree: string; institution: string; year: string; honor?: string }[]`
- `testimonials?: { quote: string; author: string; role: string }[]`
- `publications?: { title: string; venue: string; year: string; url?: string }[]`

`WorkItem`:
- `id: string` (URL segment for `/{slug}/work/{id}`)
- `title: string`
- `subtitle?: string`
- `category: string`
- `year: string`
- `client?: string`
- `role?: string`
- `summary: string`
- `challenge?: string`
- `approach?: string`
- `outcome: string`
- `metrics?: { label: string; value: string }[]`
- `tags: string[]`
- `image?: string` (asset filename in `src/assets/images/` or `/images/...`)
- `imageAlt?: string`
- `externalUrl?: string`
- `featured?: boolean`
- `referenceCode?: string` (ideal for law matters, finance mandates, or RFC numbers)

Markdown body:
- Rendered directly as the person's "About / Practice / Manifesto" editorial narrative.

## 4. Profession Templates

| Key | Visual Identity | Typography | Work Display Mode | Accent Palette (Light / Dark) |
| --- | --- | --- | --- | --- |
| `engineer` | Swiss technical monograph, hairline grid, monospace indices, system metrics | Space Grotesk + Inter + JetBrains Mono | `grid` with metric badges & architecture tags | Signal Teal (`#0f6b6e` / `#66cfd3`) on cool graphite-paper |
| `designer` | Warm alabaster gallery, generous negative space, asymmetric showcase plates | Instrument Serif / Fraunces + Inter | `gallery` editorial cards with image morphs | Terracotta Clay (`#9c4228` / `#e89c80`) on warm linen |
| `finance` | Institutional executive briefing, ruled ledger, tabular numerals | Plus Jakarta Sans + Newsreader + tabular-nums | `ledger` responsive table / tombstone list | Deep Pine (`#1d4d3e` / `#7bc9ae`) & muted brass on ivory |
| `law` | Contemporary legal chambers, docket registry, jurisdiction & bar band | Newsreader (serif) + Inter | `docket` numbered legal matter registry (typographic covers) | Ink Navy & Oxblood (`#6f2232` / `#dfa0ad`) on stone parchment |
| `writer` | Quiet literary journal, narrow `60ch` centered column, reading notes | Newsreader (serif) + Inter | `index` chronological essay/book ledger | Muted Sage (`#3b5e47` / `#9bc9a9`) on warm newsprint |

## 5. View Transitions & Motion Strategy

- **Cross-Document Native Opt-In**: `@view-transition { navigation: auto; }` inside global styles, explicitly turned off under `@media (prefers-reduced-motion: reduce) { @view-transition { navigation: none; } }`.
- **Render Consistency**: `<link rel="expect" href="#main-content" blocking="render">` in `BaseLayout.astro` head so snapshots never animate to unparsed above-the-fold DOM.
- **Astro `<ClientRouter />`**: Powers smooth SPA-like navigation, persistent theme/header state (`transition:persist`), shared-element morphs (`transition:name` for profile portrait, profile name, work cover image, and work title), and assertive route announcer for screen readers.
- **Same-Document Transitions (Svelte 5)**: `WorkExplorer.svelte` wraps filter/view-mode DOM updates in `document.startViewTransition()` (skipped if unsupported or user prefers reduced motion), keeping `view-transition-name` unique per card via CSS custom properties, and announcing updated counts via an `aria-live="polite"` region.
- **Top-Layer Dialog Transitions**: `ContactDialog.svelte` uses native `<dialog>` with `transition-behavior: allow-discrete`, `@starting-style`, and `overlay` transitions inside `@media (prefers-reduced-motion: no-preference)`.
- **Navigation Direction**: Detail pages slide gently on `forwards`/`backwards` transitions while keeping shared hero imagery morphed in place; reduced-motion users receive instant swaps with zero spatial movement.

## 6. Dark Mode & Color System

- `<meta name="color-scheme" content="light dark">` declared first in `<head>`.
- Tiny synchronous inline script reads `localStorage.getItem('color-scheme')` (wrapped in `try/catch`) before first paint to prevent FOUC; re-applied on `astro:before-swap` / `astro:after-swap`.
- `:root` defaults to `color-scheme: light dark`, mapping `<meta content="dark">` and `<meta content="light">` via `:has()`.
- Two-state `ThemeToggle.svelte` component: displays current resolved state and toggles between **System default** (removes `localStorage` key) and **Opposite literal override** (stores `"light"` or `"dark"`), synced across tabs via `window`'s `storage` event.
- All color tokens define raw `-light` and `-dark` custom properties, fallback via `@media (prefers-color-scheme: dark)`, and enhance with `light-dark()` inside `@supports (color: light-dark(white, black))`.
- High-contrast support via `@media (forced-colors: active)` ensures visible borders and system colors.

## 7. Non-Functional Requirements

- **Accessibility**: WCAG 2.2 AA contrast (>= 4.5:1 text, >= 3:1 UI borders/icons), keyboard navigation, skip-to-content link, visible `:focus-visible` outlines, zoomable to 200% (`clamp` max <= 2.5x min), reflow cleanly at 320 CSS px width.
- **Performance**: Zero client JS by default except small targeted Svelte 5 islands (`client:load` only for header toggle, `client:idle` / `client:visible` where appropriate), optimized local images with Astro `<Image />` and explicit aspect ratios, `fetchpriority="high"` on LCP portrait, `prefetchAll: true` with hover strategy.
- **Offline/Static**: Pure static output (`dist/`), zero server runtime or external database dependencies. Fonts load gracefully from Google Fonts with calibrated system fallback stacks.
- **Security**: No `innerHTML` injection of untrusted input; client-side inquiry form uses declarative HTML validation and `mailto:` preview without sending data externally.
