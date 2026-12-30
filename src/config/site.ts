/**
 * Site-wide configuration.
 *
 * Tip: Set `defaultProfile` to a profile slug (for example, 'raka-pratama')
 * if you want the root URL `/` to render that single person's portfolio directly
 * instead of the template & profile directory showcase.
 */
export const SITE_CONFIG = {
  brand: 'Folio Index',
  title: 'Folio Index — Profile-Driven Portfolio Studio',
  description:
    'A calm, fast portfolio landing system built with Astro 7, Svelte 5, the View Transitions API, and Google Modern Web Guidance. Edit one profile-{name}.md file to publish.',
  defaultProfile: null as string | null,
  locale: 'en',
  showDirectoryNav: true,
} as const;
