export type PortfolioLink = {
  label: string;
  href: string;
};

export type WorkProject = {
  number: string;
  eyebrow: string;
  title: string;
  description: string;
  accent: 'route' | 'code';
  href: string;
  previewImage?: string;
  previewAlt?: string;
  technologies?: string[];
};

export type SkillGroup = {
  group: string;
  skills: string[];
};

export type PortfolioService = {
  title: string;
  story: string;
};

export type PriceOffering = {
  title: string;
  startingPrice: string;
  inclusion: string;
};

export type CaseStudy = {
  projectTitle: string;
  displayTitle?: string;
  context: string;
  contribution: string;
  details?: string[];
};

export type ProcessStep = {
  title: string;
  description: string;
};

export const profile = {
  name: 'Elhamuddin Mukhtari',
  shortName: 'Elhamuddin',
  roles: ['Full-stack developer', 'Local software tester'],
  introduction:
    'I’m Elhamuddin Mukhtari—a full-stack developer and software tester who builds practical digital products and helps make them easier to use.',
  availability: 'Based in Kabul, Afghanistan · Open to international remote work',
  portraitImage: '/images/elhamuddin-portrait_b6f98e70.webp',
  portraitAlt: 'Portrait of Elhamuddin Mukhtari against a warm amber background',
  about:
    'I’m Elhamuddin Mukhtari, a full-stack developer and software tester based in Kabul, Afghanistan. I build web and mobile products, business platforms, APIs, and integrations, and I care about making them clear and reliable for the people who use them.\n\nMy experience spans frontend and backend development, mobile apps, databases, deployment, and QA. I’ve worked on projects including a B2B travel booking platform, a food-ordering product, and an appointment-booking platform. Alongside development, I bring a tester’s perspective: checking user flows, spotting friction, and communicating issues clearly.\n\nI’m open to international remote roles, freelance projects, and collaborations where I can help turn an idea into a useful product.',
};

export const services: PortfolioService[] = [
  { title: 'Mobile App Development', story: 'Choose the key mobile journeys, agree the scope, then build and review those flows with a tester’s eye.' },
  { title: 'Custom Database Development', story: 'Map the information and how it relates, shape the structure around the agreed needs, then review how it supports the product.' },
  { title: 'Custom CRM Dashboard', story: 'Start with the records and tasks that matter, define useful views, then build and review the agreed dashboard flow.' },
  { title: 'Web App', story: 'Map the main user journey, build the agreed features, and review key tasks across the application.' },
  { title: 'Website (Static/Dynamic)', story: 'Plan the page structure, build for small and large screens, then check links and contact paths before launch.' },
  { title: 'Hosting / Domain / Deploying', story: 'Choose the deployment setup, connect the agreed hosting and domain settings, then verify the release.' },
  { title: 'Logo Design', story: 'Explore an identity direction, refine the selected route, and prepare the logo files for use.' },
  { title: 'Full-Stack Development', story: 'Connect interface, backend, and data around the agreed workflows, then review the journey end to end.' },
  { title: 'API Development', story: 'Agree endpoints and data contracts, build the requested API behavior, then review the integration flow.' },
];

export const work: WorkProject[] = [
  {
    number: '01',
    eyebrow: 'Travel · B2B',
    title: 'PSB Travel B2B',
    description:
      'A booking platform connecting travel agencies with airline inventory and supporting agency booking workflows.',
    accent: 'route',
    href: 'https://psb-travel.cloud',
    previewImage: '/images/psb-travel-b2b_6cbada81.webp',
    previewAlt: 'PSB Travel B2B homepage with flight search and an illustrated route map',
    technologies: ['Java', 'Laravel / PHP', 'React', 'TypeScript', 'Tailwind CSS', 'MongoDB'],
  },
  {
    number: '02',
    eyebrow: 'Food ordering · Concept',
    title: 'Bawar Eats',
    description:
      'A food-ordering platform concept with customer, restaurant, courier, and staff experiences. Features include restaurant discovery, dietary filters, checkout, and courier tracking.',
    accent: 'code',
    href: 'https://bawareats.com',
    previewImage: '/images/bawar-eats_112ba592.webp',
    previewAlt: 'Bawar Eats homepage showing food delivery search and restaurant categories',
    technologies: ['PHP', 'TypeScript', 'Java (mobile app)', 'MongoDB', 'Next.js'],
  },
  {
    number: '03',
    eyebrow: 'Appointments · Visa services',
    title: 'Nawbat Visa',
    description: 'An appointment-booking platform for Iran visa services.',
    accent: 'route',
    href: 'https://nawbat-visa.io',
    previewImage: '/images/nawbat-visa_f1536ad6.webp',
    previewAlt: 'Nawbat Visa multilingual staff sign-in page',
    technologies: ['Next.js'],
  },
  {
    number: '04',
    eyebrow: 'Business software',
    title: 'PSB ERP',
    description: 'A business ERP project.',
    accent: 'code',
    href: 'https://psb-erp.com',
    previewImage: '/images/psb-erp_bc48a54d.webp',
    previewAlt: 'PSB-ERP homepage describing its travel-agency ERP platform',
    technologies: ['React', 'Vite', 'MySQL', 'phpMyAdmin'],
  },
  {
    number: '05',
    eyebrow: 'Shipping',
    title: 'G8 Shipping',
    description: 'A shipping project.',
    accent: 'route',
    href: 'https://g8shipping.com',
    previewImage: '/images/g8-shipping_aa8b44b0.webp',
    previewAlt: 'G8 Shipping homepage for worldwide shipping and auto export services',
    technologies: ['PHP / Laravel', 'Alpine.js', 'Vite', 'MySQL', 'phpMyAdmin'],
  },
];

export const caseStudies: CaseStudy[] = [
  {
    projectTitle: 'PSB ERP',
    displayTitle: 'PSB-ERP',
    context: 'Travel agencies were managing ticket sales in Excel. The project was designed to replace that old-style workflow with a dedicated system for ticket tracking, revenue, expenses, reports, general ledger, balance sheet, customers, and dues.',
    contribution: 'Full-stack developer; built the ERP end to end independently.',
    details: ['Ticket and customer tracking', 'Revenue and expense records', 'Reports, general ledger, and balance sheet', 'Customer balances and dues'],
  },
  {
    projectTitle: 'PSB Travel B2B',
    context: 'A B2B booking platform connecting travel agencies with airline inventory and supporting agency booking workflows.',
    contribution: 'Full-stack developer.',
  },
  {
    projectTitle: 'Nawbat Visa',
    context: 'An appointment-booking platform for Iran visa services.',
    contribution: 'Full-stack developer.',
  },
];

export const pricing: PriceOffering[] = [
  { title: 'Website design and development', startingPrice: 'From $500', inclusion: 'A small business website, responsive layout, and basic contact links.' },
  { title: 'Web application', startingPrice: 'From $1,000', inclusion: 'A custom web app; final price depends on features, user roles, and integrations.' },
  { title: 'Mobile application', startingPrice: 'From $800', inclusion: 'A starter mobile app; final price depends on platforms and functionality.' },
  { title: 'API or backend development', startingPrice: 'From $600', inclusion: 'Backend or API work scoped to the project.' },
  { title: 'Software testing and QA', startingPrice: 'Custom quote', inclusion: 'Pricing depends on the project scope and testing needs.' },
];

export const workProcess: ProcessStep[] = [
  { title: 'Discuss', description: 'Talk through your goals, users, and the problem you want to solve.' },
  { title: 'Scope', description: 'Agree on the requirements, priorities, and a practical plan.' },
  { title: 'Build', description: 'Develop the agreed solution and keep you informed as it takes shape.' },
  { title: 'Review', description: 'Check the work together, test key flows, and gather feedback.' },
  { title: 'Launch', description: 'Prepare the approved work for release and handover.' },
];

export const skillGroups: SkillGroup[] = [
  {
    group: 'Frontend',
    skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    group: 'Backend',
    skills: ['Laravel', 'PHP', 'REST APIs', 'Authentication', 'Microservices'],
  },
  {
    group: 'Mobile',
    skills: ['React Native', 'Android development with Java'],
  },
  {
    group: 'Data & delivery',
    skills: ['MongoDB', 'QA testing', 'Deployment', 'Hosting', 'Accessibility review'],
  },
];

export const contact = {
  email: 'elhammukhtari12345@gmail.com',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/elhamuddin-mukhtari/' },
  ] as PortfolioLink[],
};
