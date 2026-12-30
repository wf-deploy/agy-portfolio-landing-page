import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const TEMPLATE_KEYS = ['engineer', 'designer', 'finance', 'law', 'writer'] as const;

const metricSchema = z.object({
  label: z.string(),
  value: z.string(),
});

const workItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  subtitle: z.string().optional(),
  category: z.string(),
  year: z.string(),
  client: z.string().optional(),
  role: z.string().optional(),
  referenceCode: z.string().optional(),
  summary: z.string(),
  challenge: z.string().optional(),
  approach: z.string().optional(),
  outcome: z.string(),
  metrics: z.array(metricSchema).optional(),
  tags: z.array(z.string()).default([]),
  image: z.string().optional(),
  imageAlt: z.string().optional(),
  externalUrl: z.string().optional(),
  featured: z.boolean().default(false),
});

const profiles = defineCollection({
  loader: glob({
    base: './profiles',
    pattern: 'profile-*.md',
    generateId: ({ entry }) =>
      entry
        .replace(/^.*\/profile-/, '')
        .replace(/^profile-/, '')
        .replace(/\.md$/i, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, ''),
  }),
  schema: z.object({
    name: z.string(),
    slug: z.string().optional(),
    role: z.string(),
    template: z.enum(TEMPLATE_KEYS),
    featured: z.boolean().default(false),
    order: z.number().default(100),
    monogram: z.string().optional(),
    pronouns: z.string().optional(),
    tagline: z.string(),
    location: z.string(),
    timezone: z.string().optional(),
    availability: z.string().optional(),
    email: z.string(),
    phone: z.string().optional(),
    website: z.string().optional(),
    avatar: z.string().optional(),
    avatarAlt: z.string().optional(),
    accentColor: z.string().optional(),
    socials: z
      .array(
        z.object({
          platform: z.string(),
          label: z.string(),
          url: z.string(),
        }),
      )
      .default([]),
    stats: z
      .array(
        z.object({
          label: z.string(),
          value: z.string(),
          context: z.string().optional(),
        }),
      )
      .default([]),
    credentials: z
      .array(
        z.object({
          label: z.string(),
          issuer: z.string(),
          year: z.string().optional(),
        }),
      )
      .default([]),
    skills: z
      .array(
        z.object({
          group: z.string(),
          items: z.array(z.string()),
        }),
      )
      .default([]),
    experience: z
      .array(
        z.object({
          role: z.string(),
          organization: z.string(),
          period: z.string(),
          location: z.string().optional(),
          summary: z.string(),
          outcomes: z.array(z.string()).default([]),
        }),
      )
      .default([]),
    education: z
      .array(
        z.object({
          degree: z.string(),
          institution: z.string(),
          year: z.string(),
          honor: z.string().optional(),
        }),
      )
      .default([]),
    publications: z
      .array(
        z.object({
          title: z.string(),
          venue: z.string(),
          year: z.string(),
          url: z.string().optional(),
        }),
      )
      .default([]),
    testimonials: z
      .array(
        z.object({
          quote: z.string(),
          author: z.string(),
          role: z.string(),
        }),
      )
      .default([]),
    works: z.array(workItemSchema).default([]),
  }),
});

export const collections = { profiles };
