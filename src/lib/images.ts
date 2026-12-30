import type { ImageMetadata } from 'astro';

const localImages = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/images/*.{jpg,jpeg,png,webp,avif}',
  { eager: true },
);

export type ResolvedImage =
  | { kind: 'asset'; meta: ImageMetadata }
  | { kind: 'url'; src: string }
  | null;

/**
 * Resolves an image string written inside profile-{name}.md.
 * - Matches filenames stored in src/assets/images/ (for Astro optimization)
 * - Falls back to root-relative (/images/...) or https:// URLs directly.
 */
export function resolveProfileImage(input?: string): ResolvedImage {
  if (!input) return null;
  const trimmed = input.trim();
  if (!trimmed) return null;

  const baseName = trimmed.replace(/^\.?\/?(?:src\/assets\/images\/|images\/)/, '');
  const matchedKey = Object.keys(localImages).find((path) => path.endsWith(`/${baseName}`));
  if (matchedKey) {
    return { kind: 'asset', meta: localImages[matchedKey].default };
  }

  if (trimmed.startsWith('/') || trimmed.startsWith('https://') || trimmed.startsWith('http://')) {
    return { kind: 'url', src: trimmed };
  }

  return null;
}

export function getImageSrc(resolved: ResolvedImage): string | undefined {
  if (!resolved) return undefined;
  return resolved.kind === 'asset' ? resolved.meta.src : resolved.src;
}
