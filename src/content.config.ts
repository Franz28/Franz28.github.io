import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { publicationTypes } from './lib/publication-types';

/** Files prefixed with `_` (e.g. `_template.md`) are documentation only and never published. */
const entries = (base: string) =>
  glob({ pattern: ['**/*.md', '!**/_*.md'], base: `./src/content/${base}` });

const yaml = (name: string) => file(`src/content/${name}.yaml`);

const links = z
  .object({
    paper: z.url(),
    pdf: z.url(),
    doi: z.string(),
    arxiv: z.string(),
    code: z.url(),
    slides: z.url(),
    video: z.url(),
    website: z.url(),
    record: z.url(),
    report: z.url(),
  })
  .partial()
  .default({});

/** Display period, e.g. "2025", "2018, 2022" or "2021–2025". */
const period = z.string();
/** Sort key; entries are listed in descending order. */
const sort = z.number();

/* -------------------------------------------------------------------------- */
/*  Markdown collections                                                       */
/* -------------------------------------------------------------------------- */

/** Short text blocks rendered on pages, e.g. the homepage biography. */
const profile = defineCollection({
  loader: entries('profile'),
  schema: z.object({ title: z.string() }),
});

const research = defineCollection({
  loader: entries('research'),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    /** Principal directions are featured on the homepage. */
    principal: z.boolean().default(true),
    order: z.number().int().default(0),
  }),
});

const publications = defineCollection({
  loader: entries('publications'),
  schema: z.object({
    title: z.string(),
    /** English translation, for titles published in another language. */
    translatedTitle: z.string().optional(),
    /** Full author list in publication order. */
    authors: z.array(z.string()).min(1),
    /** Venue as it appears in the official citation. */
    venue: z.string(),
    /** Compact venue label for listings, e.g. "ICGI 2023". */
    venueShort: z.string().optional(),
    /** Series, volume and pages, e.g. "PMLR, vol. 217, pp. 250–264". */
    details: z.string().optional(),
    year: z.number().int(),
    type: z.enum(publicationTypes),
    peerReviewed: z.boolean().default(true),
    note: z.string().optional(),
    award: z.string().optional(),
    selected: z.boolean().default(false),
    areas: z.array(reference('research')).default([]),
    links,
  }),
});

const projects = defineCollection({
  loader: entries('projects'),
  schema: z.object({
    kind: z.enum(['funded', 'software']),
    title: z.string(),
    /** Original title, when the official title is in another language. */
    originalTitle: z.string().optional(),
    summary: z.string(),
    period,
    sort,
    funder: z.string().optional(),
    grant: z.string().optional(),
    partners: z.array(z.string()).optional(),
    /** Franz Mayr's role in the project. */
    role: z.string().optional(),
    principalInvestigator: z.string().optional(),
    /** Authors or contributors, for software. */
    authors: z.array(z.string()).optional(),
    areas: z.array(reference('research')).default([]),
    links,
  }),
});

const news = defineCollection({
  loader: entries('news'),
  schema: z.object({
    date: z.coerce.date(),
    /** How much of `date` is known; controls how it is displayed. */
    precision: z.enum(['year', 'month', 'day']).default('day'),
    title: z.string(),
    link: z.url().optional(),
  }),
});

/* -------------------------------------------------------------------------- */
/*  Structured YAML collections                                                */
/* -------------------------------------------------------------------------- */

const datedEntry = z.object({
  period,
  sort,
  title: z.string(),
  /** Original title, when translated from another language. */
  originalTitle: z.string().optional(),
  detail: z.string().optional(),
  /** Featured in the homepage "Highlights & distinctions" section. */
  highlight: z.boolean().default(false),
});

const distinctions = defineCollection({ loader: yaml('distinctions'), schema: datedEntry });

const service = defineCollection({
  loader: yaml('service'),
  schema: datedEntry.extend({
    category: z.enum(['leadership', 'committee', 'review', 'evaluation', 'examination', 'community']),
  }),
});

const affiliations = defineCollection({ loader: yaml('affiliations'), schema: datedEntry });

const visits = defineCollection({ loader: yaml('visits'), schema: datedEntry });

const presentations = defineCollection({ loader: yaml('presentations'), schema: datedEntry });

const experience = defineCollection({
  loader: yaml('experience'),
  schema: z.object({
    period,
    sort,
    organization: z.string(),
    role: z.string(),
    location: z.string().optional(),
    url: z.url().optional(),
    points: z.array(z.string()).default([]),
  }),
});

const education = defineCollection({
  loader: yaml('education'),
  schema: z.object({
    period,
    sort,
    degree: z.string(),
    originalDegree: z.string().optional(),
    institution: z.string(),
    thesis: z.string().optional(),
    thesisTranslation: z.string().optional(),
    supervisor: z.string().optional(),
    note: z.string().optional(),
  }),
});

const courses = defineCollection({
  loader: yaml('courses'),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    level: z.enum(['graduate', 'undergraduate']),
    programs: z.array(z.string()).min(1),
    /** `instructor`: responsible for the course; `assistant`: practical sessions. */
    role: z.enum(['instructor', 'assistant']),
    order: z.number().int().default(0),
  }),
});

const supervision = defineCollection({
  loader: yaml('supervision'),
  schema: z.object({
    title: z.string(),
    translatedTitle: z.string().optional(),
    students: z.array(z.string()).min(1),
    level: z.enum(['masters', 'undergraduate']),
    program: z.string(),
    period,
    sort,
    role: z.enum(['supervisor', 'co-supervisor']),
    coSupervisor: z.string().optional(),
    award: z.string().optional(),
    link: z.url().optional(),
  }),
});

export const collections = {
  profile,
  research,
  publications,
  projects,
  news,
  distinctions,
  service,
  affiliations,
  visits,
  presentations,
  experience,
  education,
  courses,
  supervision,
};
