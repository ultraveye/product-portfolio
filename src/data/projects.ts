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
  /** Optional: text shown for the website link instead of the address. */
  websiteLabel?: string;
  /** Big sentence beside the details; the last word is shown greyed. */
  statement: string;
  tags: string[];
  /** Two colors used for the generated cover art until you add real images. */
  colors: [string, string];
  /** Optional: square thumbnail for the home page, e.g. '/covers/maqsad.jpg'. A generated cover is drawn when empty. */
  cover?: string;
  /** Optional extra label shown beside the category, e.g. 'Vibe coded'. */
  badge?: string;
  /** Optional: real screens for the carousel, e.g. ['/work/maqsad/1.png']. .mp4 files play as muted looping clips. Placeholders are drawn when empty. */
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
    year: 'Dec 2025 – Present',
    role: 'Product Designer',
    industry: 'Edtech',
    website: 'www.maqsad.io',
    statement: 'Maqsad is a test-prep platform for Pakistani students, and I took its features from the first question to release.',
    tags: ['Edtech', 'Web + Android', 'Product ownership'],
    cover: '/covers/maqsad.jpg',
    colors: ['#e9d8c4', '#c9a27a'],
    images: ['/work/maqsad/first-fold.png', '/work/maqsad/attempted-state.png', '/work/maqsad/app-b.png', '/work/maqsad/bran.png'],
    overview: 'Maqsad is one of Pakistan’s largest edtech platforms, with 4M+ learners and 46,000+ paying students preparing for MDCAT, ECAT and BCAT on web and Android. I designed and owned core parts of the student journey, from the study plan and weekly mock tests to in-app support, the community forum and the 2027 acquisition pages.',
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
    summary: 'A micro-investing app for first-time investors in Pakistan.',
    year: '2026',
    role: 'Product and brand designer (thesis)',
    industry: 'Fintech',
    website: '',
    statement: 'Parwaaz turns a first investment into a first flight.',
    tags: ['Fintech', 'Mobile', 'Brand identity'],
    cover: '/covers/parwaaz.jpg',
    colors: ['#d6e4d2', '#8fae8a'],
    images: [
      '/work/parwaaz/01-2-phone-number.png',
      '/work/parwaaz/02-8-are-you-new-to-investing.png',
      '/work/parwaaz/03-1-choose-your-account.png',
      '/work/parwaaz/04-19-review-and-submit.png',
      '/work/parwaaz/05-2-which-broker-are-you-with.png',
      '/work/parwaaz/06-4-connect-your-account.png',
      '/work/parwaaz/07-7-home-returning-user.png',
      '/work/parwaaz/08-4-welcome-to-practice.png',
      '/work/parwaaz/09-5-practice-home.png',
      '/work/parwaaz/10-stocks.png',
      '/work/parwaaz/11-about-mari-energies.png',
      '/work/parwaaz/12-about-united-bank.png',
      '/work/parwaaz/13-2b-company-detail.png',
      '/work/parwaaz/14-2d-about-lucky-cement.png',
      '/work/parwaaz/15-3-amount.png',
      '/work/parwaaz/16-2-send-a-bank-transfer.png',
      '/work/parwaaz/17-5-receipt-opens-from-the-notification.png',
      '/work/parwaaz/18-3-scenario-3-if-you-put-it-in-stocks.png',
      '/work/parwaaz/19-1-practice-mode-off.png',
      '/work/parwaaz/20-card.png',
      '/work/parwaaz/21-bran.png',
      '/work/parwaaz/22-dbran.png',
    ],
    overview: 'Parwaaz turns a first investment into a first flight. It’s a micro-investing app that lets first-time investors in Pakistan buy PSX stocks, ETFs and digital gold from just PKR 500, in plain words, and practice with dummy money before risking their own. I designed it end to end as my final-year Graphic Design thesis at VS.',
    problem: 'Fewer than 1 in 300 Pakistanis invest in the stock market: about 682,000 investors in a country of over 240 million. Most young people have money left over some months and nothing the next, and it sits still while inflation eats it. Investing feels like a big, scary jump, and today’s trading apps are built for people who already know how.',
    process: [
      'Designed account opening as two short parts, getting to know you and then let’s talk money, so a real investment account opens in plain words in about five minutes.',
      'Built a Marketplace of PSX stocks, ETFs and digital gold, where every asset explains what it is and starts from one share or PKR 500.',
      'Kept the money side simple. You add money by bank transfer, then buy and sell in a few taps, with a receipt every time. Practice mode, a switch in your profile, gives you PKR 100,000 of dummy money and real situations, like a sudden price drop, so you can see what would happen before risking your own.',
    ],
    outcome: 'Parwaaz became a complete, presentable product that turns a first investment into a first flight, and practice mode makes learning feel safe instead of risky.',
    metrics: [
      { value: '66', label: 'survey responses' },
      { value: '115', label: 'app screens across 14 flows' },
      { value: '40+', label: '3D illustrations' },
    ],
  },
  {
    slug: 'azeems-portfolio',
    title: 'Azeem Designs',
    category: 'uiux',
    pinned: true,
    summary: 'A portfolio where a product designer’s work moves instead of sitting still.',
    year: '2026',
    role: 'Design Engineer',
    industry: '',
    website: 'mahnoor.info/work/archive/azeems-portfolio',
    websiteLabel: 'Azeem’s archived portfolio',
    statement: 'Azeem Designs is a portfolio where a product designer’s work moves instead of sitting still.',
    tags: ['Portfolio', 'Web'],
    badge: 'Vibe coded',
    cover: '/covers/azeems-portfolio.jpg',
    images: [
      '/work/archive/azeems-portfolio/media/Kollegio/chance-me-slider.mp4',
      '/work/archive/azeems-portfolio/media/Kollegio/college-swipe-algorithm.mp4',
      '/work/archive/azeems-portfolio/media/Kollegio/icon-change.mp4',
      '/work/archive/azeems-portfolio/media/Kollegio/type-scale.mp4',
      '/work/archive/azeems-portfolio/media/oversee/024-app-update.mp4',
      '/work/archive/azeems-portfolio/media/oversee/account-swipe.mp4',
      '/work/archive/azeems-portfolio/media/oversee/avatar-upload.mp4',
      '/work/archive/azeems-portfolio/media/oversee/currency-card-shuffle.mp4',
      '/work/archive/azeems-portfolio/media/oversee/currency-shuffle.mp4',
      '/work/archive/azeems-portfolio/media/oversee/document-review.mp4',
      '/work/archive/azeems-portfolio/media/oversee/investment-declaration.mp4',
      '/work/archive/azeems-portfolio/media/oversee/rate-locked.mp4',
      '/work/archive/azeems-portfolio/media/oversee/share-invoice.mp4',
    ],
    colors: ['#dcd9ee', '#9d97cf'],
    overview: 'A portfolio for product designer [Muhammad Azeem](https://www.linkedin.com/in/azeem-designs/), where his work moves instead of sitting still. I built the site, recreated 41 of his interactions in code, and set up a way to record each one as video.',
    problem: 'Azeem’s best work is in the details of how things move and respond. Static screenshots flattened all of that, so his portfolio needed to show the interactions themselves.',
    process: [
      'Recreating the interactions. I rebuilt 41 moments from his Kollegio and Oversee designs as working prototypes, from swiping through colleges to watching a rate lock count down.',
      'Recording them properly. I set up a pipeline that records each prototype as a smooth looping video.',
      'Letting the work speak. The layout went through several versions before settling on a simple scrolling feed.',
    ],
    outcome: 'The site launched with 41 recorded prototypes as of October 31st 2026. The site continues to change as Azeem finds better ways to showcase his work. You can view the live version [here](https://azeemdesigns.info).',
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
