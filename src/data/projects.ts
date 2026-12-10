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
    overview: 'Maqsad is one of Pakistan’s largest edtech platforms, with 4M+ learners and 46,000+ paying students preparing for MDCAT, ECAT and BCAT on web and Android. I own features end to end: I write the spec, design for how students really use them, and work with engineering until they’re live.',
    problem: '75% of Maqsad’s learners come from Tier 2–3 cities. A feature only counts if it holds up there. So my work starts at the spec and ends when it’s in students’ hands.',
    process: [
      'Break down the problem into simple buckets and scope each feature against what our systems can support.',
      'Design for real use. Every feature ships with all its states.',
      'Run test builds with the engineers, check APIs in Postman, reuse existing components to keep builds lean, and build marketing pages myself in Next.js.',
    ],
    outcome: 'Over the year, my role grew from designing screens to owning features end to end. I took 5 features from idea to release across 3 exams and 2 platforms, as part of a product that helped 3,000+ students get into top universities.',
    metrics: [
      { value: '4M+', label: 'learners using the product I design for' },
      { value: '30%', label: 'admission rate, about 5x the national average' },
      { value: '1,200+', label: 'teachers signed up for AI for Educators' },
    ],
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
