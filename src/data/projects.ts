// Case studies. Pinned ones always show on the home page; the rest sit under "See more".
// Placeholder text below is a stand-in until you write each case study.
export type Category = 'product' | 'uiux' | 'graphic';
export const categories: Record<Category, string> = {
  product: 'Product design',
  uiux: 'UI/UX design',
  graphic: 'Graphic design',
};

export interface Project {
  slug: string;
  title: string;
  category: Category;
  /** Pinned case studies are always visible on the home page. */
  pinned: boolean;
  summary: string;
  year: string;
  role: string;
  /** Optional: hidden when empty. */
  industry: string;
  /** Optional: hidden when empty, e.g. 'example.com'. */
  website: string;
  /** Big sentence beside the details; the last word is shown greyed. */
  statement: string;
  tags: string[];
  /** Two colors used for the generated cover art until you add real images. */
  colors: [string, string];
  /** Optional: real screens for the carousel, e.g. ['/work/maqsad/1.png']. Placeholders are drawn when empty. */
  images?: string[];
  overview: string;
  problem: string;
  process: string[];
  outcome: string;
  metrics: { value: string; label: string }[];
}

export const projects: Project[] = [
  {
    slug: 'maqsad',
    title: 'Maqsad',
    category: 'product',
    pinned: true,
    summary: 'A Pakistani test-prep platform for medical, engineering and business students.',
    year: '2026',
    role: 'Product Designer',
    industry: 'Edtech',
    website: 'www.maqsad.io',
    statement: 'Maqsad is a test-prep platform for Pakistani students, and I took its features from the first question to release.',
    tags: ['Edtech', 'Web + Android', 'Product ownership'],
    colors: ['#e9d8c4', '#c9a27a'],
    images: ['/work/maqsad/first-fold.png', '/work/maqsad/attempted-state.png', '/work/maqsad/app-b.png', '/work/maqsad/bran.png'],
    overview: 'Maqsad is a Pakistani test-prep platform for medical, engineering, and business students, on web and Android. In my time there I went from designing screens to owning features end to end: the spec, real-life use, and getting them shipped with engineering.',
    problem: 'I started out treating a finished Figma file as the extent of my job, but a screen that looks right in Figma can still fail a student on a bad phone, on their tenth login, or on the night before a test.',
    process: [
      'Break down the problem into simple buckets and see what can be done with the existing infrastructure.',
      'Design for how it’s really used, that includes taking care of all the empty states and the edge cases.',
      'Badger the engineering team with endless test runs and revisits until the update looked and worked in the best possible way.',
    ],
    outcome: 'I now take features from the first question to release. In my year at Maqsad I have brainstormed and built study plans, cohesive weekly tests, in-app support, a community forum and acquisition/marketing pages for the 2027 cycle.',
    metrics: [],
  },
  {
    slug: 'parwaaz',
    title: 'Parwaaz',
    category: 'product',
    pinned: true,
    summary: 'Case study coming soon.',
    year: '2025',
    role: 'Product Designer',
    industry: '',
    website: '',
    statement: 'Parwaaz — a product design case study. Details coming soon.',
    tags: [],
    colors: ['#d6e4d2', '#8fae8a'],
    overview: 'Case study coming soon.',
    problem: 'Write the problem this project set out to solve.',
    process: ['Describe the first step of your process.', 'Describe what you made and tested.', 'Describe how it came together.'],
    outcome: 'Write what changed because of your work.',
    metrics: [],
  },
  {
    slug: 'azeems-portfolio',
    title: "Azeem's Portfolio",
    category: 'uiux',
    pinned: true,
    summary: 'Case study coming soon.',
    year: '2025',
    role: 'UI/UX Designer',
    industry: '',
    website: '',
    statement: 'Azeem’s Portfolio — a UI/UX design case study. Details coming soon.',
    tags: [],
    colors: ['#dcd9ee', '#9d97cf'],
    overview: 'Case study coming soon.',
    problem: 'Write the problem this project set out to solve.',
    process: ['Describe the first step of your process.', 'Describe what you made and tested.', 'Describe how it came together.'],
    outcome: 'Write what changed because of your work.',
    metrics: [],
  },
  {
    slug: 'archive-of-our-own',
    title: 'Archive of Our Own',
    category: 'product',
    pinned: false,
    summary: 'Case study coming soon.',
    year: '2025',
    role: 'Product Designer',
    industry: '',
    website: '',
    statement: 'Archive of Our Own — a product design case study. Details coming soon.',
    tags: [],
    colors: ['#efd5d5', '#c98c8c'],
    overview: 'Case study coming soon.',
    problem: 'Write the problem this project set out to solve.',
    process: ['Describe the first step of your process.', 'Describe what you made and tested.', 'Describe how it came together.'],
    outcome: 'Write what changed because of your work.',
    metrics: [],
  },
  {
    slug: 'june',
    title: 'June',
    category: 'graphic',
    pinned: false,
    summary: 'Case study coming soon.',
    year: '2025',
    role: 'Graphic Designer',
    industry: '',
    website: '',
    statement: 'June — a graphic design case study. Details coming soon.',
    tags: [],
    colors: ['#d5e6ef', '#8bb2c9'],
    overview: 'Case study coming soon.',
    problem: 'Write the problem this project set out to solve.',
    process: ['Describe the first step of your process.', 'Describe what you made and tested.', 'Describe how it came together.'],
    outcome: 'Write what changed because of your work.',
    metrics: [],
  },
  {
    slug: 'rspace',
    title: 'Rspace',
    category: 'graphic',
    pinned: false,
    summary: 'Case study coming soon.',
    year: '2025',
    role: 'Graphic Designer',
    industry: '',
    website: '',
    statement: 'Rspace — a graphic design case study. Details coming soon.',
    tags: [],
    colors: ['#e8e3c9', '#b9ae6f'],
    overview: 'Case study coming soon.',
    problem: 'Write the problem this project set out to solve.',
    process: ['Describe the first step of your process.', 'Describe what you made and tested.', 'Describe how it came together.'],
    outcome: 'Write what changed because of your work.',
    metrics: [],
  },
];
