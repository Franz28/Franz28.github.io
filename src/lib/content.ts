import { getCollection, type CollectionEntry } from 'astro:content';
import { publicationTypes, type PublicationType } from './publication-types';

export type Publication = CollectionEntry<'publications'>;
export type Project = CollectionEntry<'projects'>;
export type ResearchArea = CollectionEntry<'research'>;
export type NewsItem = CollectionEntry<'news'>;
export type Supervision = CollectionEntry<'supervision'>;
export type Course = CollectionEntry<'courses'>;
export type ServiceEntry = CollectionEntry<'service'>;

type Sorted =
  | 'distinctions'
  | 'service'
  | 'affiliations'
  | 'visits'
  | 'presentations'
  | 'experience'
  | 'education'
  | 'supervision';

const byOrderThenTitle = <T extends { data: { order: number; title: string } }>(a: T, b: T) =>
  a.data.order - b.data.order || a.data.title.localeCompare(b.data.title);

/** Entries of a collection with a numeric `sort` key, most recent first. */
export async function getSorted<C extends Sorted>(collection: C): Promise<CollectionEntry<C>[]> {
  const items = await getCollection(collection);
  return items.sort((a, b) => b.data.sort - a.data.sort);
}

export async function getResearchAreas(): Promise<ResearchArea[]> {
  return (await getCollection('research')).sort(byOrderThenTitle);
}

export async function getPublications(): Promise<Publication[]> {
  return (await getCollection('publications')).sort(
    (a, b) => b.data.year - a.data.year || a.data.title.localeCompare(b.data.title),
  );
}

export async function getSelectedPublications(): Promise<Publication[]> {
  return (await getPublications()).filter((p) => p.data.selected);
}

/** Publications grouped by type, in the canonical order of `publicationTypes`. */
export async function getPublicationsByType(): Promise<
  Array<[type: PublicationType, items: Publication[]]>
> {
  const publications = await getPublications();
  return publicationTypes
    .map((type) => [type, publications.filter((p) => p.data.type === type)] as const)
    .filter(([, items]) => items.length > 0)
    .map(([type, items]) => [type, items]);
}

export async function getPublicationsForArea(areaId: string): Promise<Publication[]> {
  return (await getPublications()).filter((p) => p.data.areas.some((a) => a.id === areaId));
}

export async function getProjects(kind: Project['data']['kind']): Promise<Project[]> {
  return (await getCollection('projects', (p) => p.data.kind === kind)).sort(
    (a, b) => b.data.sort - a.data.sort,
  );
}

export async function getNews(limit?: number): Promise<NewsItem[]> {
  const items = (await getCollection('news')).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );
  return limit === undefined ? items : items.slice(0, limit);
}

export async function getCourses(level: Course['data']['level']): Promise<Course[]> {
  return (await getCollection('courses', (c) => c.data.level === level)).sort(byOrderThenTitle);
}
