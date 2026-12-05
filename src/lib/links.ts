export interface ResourceLinks {
  paper?: string | undefined;
  pdf?: string | undefined;
  doi?: string | undefined;
  arxiv?: string | undefined;
  code?: string | undefined;
  slides?: string | undefined;
  video?: string | undefined;
  website?: string | undefined;
  record?: string | undefined;
  report?: string | undefined;
}

export interface ResolvedLink {
  label: string;
  href: string;
}

const order: ReadonlyArray<[key: keyof ResourceLinks, label: string]> = [
  ['paper', 'Paper'],
  ['pdf', 'PDF'],
  ['doi', 'DOI'],
  ['arxiv', 'arXiv'],
  ['code', 'Code'],
  ['record', 'Record'],
  ['report', 'Final report'],
  ['slides', 'Slides'],
  ['video', 'Video'],
  ['website', 'Website'],
];

function toHref(key: keyof ResourceLinks, value: string): string {
  if (key === 'doi' && !value.startsWith('http')) return `https://doi.org/${value}`;
  if (key === 'arxiv' && !value.startsWith('http')) return `https://arxiv.org/abs/${value}`;
  return value;
}

/** Normalises a content entry's `links` object into an ordered list of labelled URLs. */
export function resolveLinks(links: ResourceLinks): ResolvedLink[] {
  return order.flatMap(([key, label]) => {
    const value = links[key];
    return value ? [{ label, href: toHref(key, value) }] : [];
  });
}
