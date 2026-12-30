import type { ExplorerWork } from '../WorkExplorer.svelte';
import type { ProfileEntry } from '../../lib/profiles';
import { getImageSrc, resolveProfileImage } from '../../lib/images';

export interface TemplateProps {
  profile: ProfileEntry;
  slug: string;
  sourceFile: string;
  Content: any;
}

export function mapWorksForExplorer(profile: ProfileEntry): ExplorerWork[] {
  return profile.data.works.map((work) => ({
    id: work.id,
    title: work.title,
    subtitle: work.subtitle,
    category: work.category,
    year: work.year,
    client: work.client,
    role: work.role,
    referenceCode: work.referenceCode,
    summary: work.summary,
    outcome: work.outcome,
    metrics: work.metrics,
    tags: work.tags,
    imageSrc: getImageSrc(resolveProfileImage(work.image)),
    imageAlt: work.imageAlt,
    featured: work.featured,
  }));
}
