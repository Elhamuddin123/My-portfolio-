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

export const profile = {
  name: 'Elhamuddin Mukhtari',
  shortName: 'Elhamuddin',
  roles: ['Full-stack developer', 'Local software tester'],
  introduction:
    'I’m Elhamuddin Mukhtari, a full-stack developer with experience building web and mobile products, APIs, and business platforms. I also test software from a real user’s perspective, helping teams find friction and improve the experience.',
  availability: 'Based in Kabul, Afghanistan · Open to international remote work',
  about:
    'I work across frontend and backend development, mobile applications, APIs, databases, integrations, and deployment. Alongside development, I work part-time in software testing, looking at software from a real user’s perspective. I keep employer and confidential work details private.',
};

export const work: WorkProject[] = [
  {
    number: '01',
    eyebrow: 'Travel · B2B',
    title: 'PSB Travel B2B',
    description:
      'A booking platform connecting travel agencies with airline inventory and supporting agency booking workflows.',
    accent: 'route',
    href: 'https://psb-travel.cloud',
    previewImage: '/manus-storage/public/psb-travel-b2b_6cbada81.webp',
    previewAlt: 'PSB Travel B2B homepage with flight search and an illustrated route map',
  },
  {
    number: '02',
    eyebrow: 'Food ordering · Concept',
    title: 'Bawar Eats',
    description:
      'A food-ordering platform concept with customer, restaurant, courier, and staff experiences. Features include restaurant discovery, dietary filters, checkout, and courier tracking.',
    accent: 'code',
    href: 'https://bawareats.com',
    previewImage: '/manus-storage/public/bawar-eats_112ba592.webp',
    previewAlt: 'Bawar Eats homepage showing food delivery search and restaurant categories',
  },
  {
    number: '03',
    eyebrow: 'Appointments · Visa services',
    title: 'Nawbat Visa',
    description: 'An appointment-booking platform for Iran visa services.',
    accent: 'route',
    href: 'https://nawbat-visa.io',
    previewImage: '/manus-storage/public/nawbat-visa_f1536ad6.webp',
    previewAlt: 'Nawbat Visa multilingual staff sign-in page',
  },
  {
    number: '04',
    eyebrow: 'Business software',
    title: 'PSB ERP',
    description: 'A business ERP project.',
    accent: 'code',
    href: 'https://psb-erp.com',
    previewImage: '/manus-storage/public/psb-erp_bc48a54d.webp',
    previewAlt: 'PSB-ERP homepage describing its travel-agency ERP platform',
  },
  {
    number: '05',
    eyebrow: 'Shipping',
    title: 'G8 Shipping',
    description: 'A shipping project.',
    accent: 'route',
    href: 'https://g8shipping.com',
    previewImage: '/manus-storage/public/g8-shipping_aa8b44b0.webp',
    previewAlt: 'G8 Shipping homepage for worldwide shipping and auto export services',
  },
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
