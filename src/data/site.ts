export interface NavItem {
  label: string;
  href: string;
}

export interface ProfileLink {
  label: string;
  href: string;
}

export const site = {
  name: 'Franz Mayr',
  title: 'Franz Mayr, PhD',
  role: 'AI Researcher',
  positioning: 'Machine Learning, Formal Methods, and Trustworthy AI',
  statement: 'Understanding and verifying neural systems.',
  location: 'Montevideo, Uruguay',
  email: 'franz.mayr.ojeda@gmail.com',
  portraitAlt: 'Portrait of Franz Mayr',
  description:
    'Franz Mayr, PhD — AI researcher in machine learning, formal methods and trustworthy AI, working on understanding and verifying neural systems.',
  url: 'https://franz28.github.io',
  locale: 'en_US',
  lang: 'en',
} as const;

/** Name variants used to highlight the site owner in author lists. */
export const authorAliases: readonly string[] = ['Franz Mayr', 'F. Mayr'];

export const navigation: readonly NavItem[] = [
  { label: 'Research', href: '/research/' },
  { label: 'Publications', href: '/publications/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'Teaching', href: '/teaching/' },
  { label: 'Service', href: '/service/' },
  { label: 'CV', href: '/cv/' },
];

/**
 * Academic and professional profiles shown on the homepage and footer.
 * Only add links that have been verified.
 */
export const scholar: ProfileLink = {
  label: 'Google Scholar',
  href: 'https://scholar.google.com/citations?user=WwS4XosAAAAJ&hl=en',
};

export const profiles: readonly ProfileLink[] = [
  scholar,
  { label: 'ORCID', href: 'https://orcid.org/0000-0002-1610-7334' },
  { label: 'DBLP', href: 'https://dblp.org/pid/225/2448.html' },
  { label: 'GitHub', href: 'https://github.com/Franz28' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/franz-mayr-ojeda/' },
];
