/** Publication types, in the order they are listed on the Publications page. */
export const publicationTypes = [
  'journal',
  'conference',
  'workshop',
  'preprint',
  'thesis',
  'report',
  'magazine',
] as const;

export type PublicationType = (typeof publicationTypes)[number];

export const publicationTypeLabels: Record<PublicationType, string> = {
  journal: 'Journal articles',
  conference: 'Conference papers',
  workshop: 'Workshop papers',
  preprint: 'Preprints',
  thesis: 'Theses',
  report: 'Reports',
  magazine: 'Magazine articles',
};
