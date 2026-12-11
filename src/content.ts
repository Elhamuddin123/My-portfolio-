export type PortfolioLink = {
  label: string;
  href: string;
};

export type WorkCategory = {
  number: string;
  eyebrow: string;
  title: string;
  description: string;
  accent: 'route' | 'code';
  href?: string;
};

export const profile = {
  name: 'Elhamuddin Mukhtari',
  shortName: 'Elhamuddin',
  roles: ['Full-stack developer', 'Local software tester'],
  introduction:
    'a full-stack developer and local software tester. I build across the stack and test software locally, with care for both the code and the experience it creates.',
  about:
    'My work sits at the intersection of building and checking: full-stack development alongside hands-on local software testing. This is a home for selected projects, with the detail and links added as they’re ready to share.',
};

// Replace the category descriptions with project names, details and verified URLs.
// Keep an empty href out of the data: the interface only shows links that are supplied.
export const work: WorkCategory[] = [
  {
    number: '01',
    eyebrow: 'Travel',
    title: 'Travel projects',
    description:
      'A home for travel-related work. Add a project title, a short description and its link when ready.',
    accent: 'route',
  },
  {
    number: '02',
    eyebrow: 'Software',
    title: 'Software projects',
    description:
      'A home for full-stack builds and local software testing. Add selected project details and links when ready.',
    accent: 'code',
  },
];

// Add an email and/or profile URLs below. No contact address or social profile was provided.
export const contact = {
  email: '',
  links: [] as PortfolioLink[],
};
