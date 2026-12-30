# Folio Index

A profile-driven portfolio landing website built with **Astro 7.5.4**, **Svelte 5**, **Vanilla CSS cascade layers**, the **View Transitions API**, and Google's **Modern Web Guidance** patterns.

## Highlights

- **Single-file profile editing**: All person-specific variables live in `profiles/profile-{name}.md` (validated with Zod via Astro Content Layer).
- **Automatic slug routing**: Each `profile-{name}.md` file builds `/{slug}` and `/{slug}/work/{workId}` automatically (with optional frontmatter `slug` override and duplicate-slug build protection).
- **Profession templates**: Five distinct templates with unique spatial layouts, typography, and light/dark palettes — `engineer`, `designer`, `finance`, `law`, and `writer`.
- **Smooth View Transitions**: Combines native cross-document `@view-transition`, Astro `<ClientRouter />` shared-element morphs, and scoped/guarded `startViewTransition()` filtering in Svelte 5 (respecting `prefers-reduced-motion`).
- **Accessible dark mode**: Follows system preference by default with a two-state override toggle (`Auto` ↔ `Light`/`Dark`) and FOUC prevention.

## Project Structure

- `profiles/profile-*.md` — Editable profile content and frontmatter (sample profiles: Raka Pratama, Nadia Tan, Daniel Hartono, Clara Wijaya, Søren Lind).
- `src/components/templates/` — Profession-specific Astro templates.
- `src/components/` — Shared layout chrome and Svelte 5 interactive islands (`WorkExplorer`, `ThemeToggle`, `ContactDialog`, `ProfileStarterCopy`).
- `src/config/site.ts` — Site metadata and optional `defaultProfile` toggle to render a single profile directly at `/`.
- `src/styles/` — Vanilla CSS design system (`global.css`, `templates.css`).
- `Dockerfile` & `.dockerignore` — Multi-stage production container (`node:22-alpine` → `nginx:alpine`).
- `nginx/default.conf.template` — Nginx config listening on `${PORT}` (default `8080`) with gzip, caching, and `/healthz`.
- `agents.md` — Agent and contributor conventions.
- `specs.md` — Schema, routing, template, and accessibility specification.
- `memory.md` — Architectural decision and QA log.

## Commands

```bash
npm install
npm run dev      # Start local dev server
npm run check    # Run Astro & TypeScript diagnostics
npm run build    # Build static site into dist/
npm run preview  # Preview dist/ locally
```

## Docker Deployment

The included multi-stage [Dockerfile](Dockerfile) builds the static Astro 7 output with `node:22-alpine` and serves it via `nginx:alpine` on `${PORT}` (defaults to `8080`, compatible with Cloud Run, Fly.io, Railway, Render, and any container host).

### Build & Run Locally

```bash
docker build -t folio-index .
docker run --rm -p 8080:8080 folio-index
```

Open `http://localhost:8080`. To run on a different port inside the container, pass `-e PORT`:

```bash
docker run --rm -e PORT=3000 -p 3000:3000 folio-index
```

### Deploy to Google Cloud Run

```bash
gcloud run deploy folio-index \
  --source . \
  --region us-east1 \
  --allow-unauthenticated
```

## Adding a Profile

1. Copy a starter snippet from `/templates` or duplicate a file in `profiles/`.
2. Save it as `profiles/profile-{your-name}.md`.
3. Add optional portrait/work images to `src/assets/images/` (auto-optimized to WebP by Astro) or `public/images/`.
4. Run `npm run build` (or rebuild your Docker image) to generate `/{your-name}` and its work detail pages.
