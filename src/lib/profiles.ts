import { getCollection, type CollectionEntry } from 'astro:content';

export type ProfileEntry = CollectionEntry<'profiles'>;

export function slugify(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/^profile-/, '')
    .replace(/\.md$/i, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Resolves the canonical URL slug for a profile-{name}.md entry.
 * Priority: explicit frontmatter `slug` -> normalized filename id -> slugified `name`.
 */
export function resolveProfileSlug(entry: ProfileEntry): string {
  if (entry.data.slug && entry.data.slug.trim().length > 0) {
    return slugify(entry.data.slug);
  }
  const fromId = slugify(entry.id);
  if (fromId.length > 0) {
    return fromId;
  }
  return slugify(entry.data.name);
}

/**
 * Returns a clean 2-character monogram for fallback editorial marks.
 */
export function getInitials(entry: ProfileEntry): string {
  if (entry.data.monogram) return entry.data.monogram.slice(0, 2).toUpperCase();
  const parts = entry.data.name
    .replace(/,.*$/, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'PF';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * Loads all profiles sorted deterministically by `order` then `name`,
 * enforcing unique resolved slugs at build time.
 */
export async function getAllProfiles(): Promise<ProfileEntry[]> {
  const entries = await getCollection('profiles');
  const seen = new Map<string, string>();

  for (const entry of entries) {
    const slug = resolveProfileSlug(entry);
    if (seen.has(slug)) {
      throw new Error(
        `Duplicate profile slug "${slug}" detected between "${seen.get(slug)}" and "${entry.id}". Update the filename or frontmatter slug.`,
      );
    }
    seen.set(slug, entry.id);
  }

  return entries.sort((a, b) => {
    if (a.data.order !== b.data.order) return a.data.order - b.data.order;
    return a.data.name.localeCompare(b.data.name);
  });
}

export function getSourceFilename(entry: ProfileEntry): string {
  return `profiles/profile-${entry.id}.md`;
}
