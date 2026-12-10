// Placeholder case studies. Replace titles, copy and colors with your own work.
export interface Project {
  slug: string;
  title: string;
  summary: string;
  year: string;
  role: string;
  industry: string;
  website: string;
  /** Big sentence beside the details; the last word is shown greyed. */
  statement: string;
  tags: string[];
  /** Two colors used for the generated cover art until you add real images. */
  colors: [string, string];
  /** Optional: real screens for the carousel, e.g. ['/work/northwind/1.png']. Placeholders are drawn when empty. */
  images?: string[];
  overview: string;
  problem: string;
  process: string[];
  outcome: string;
  metrics: { value: string; label: string }[];
}

export const projects: Project[] = [
  {
    slug: 'northwind-banking',
    title: 'Northwind',
    summary: 'Rethinking everyday money management for first-time savers.',
    year: '2025',
    role: 'Lead Product Designer',
    industry: 'Finance',
    website: 'northwind.example',
    statement: 'Northwind is the easiest way for first-time savers to build a habit — a banking app made to feel like progress, not paperwork.',
    tags: ['Fintech', 'Mobile', 'Design system'],
    colors: ['#e9d8c4', '#c9a27a'],
    overview: 'Northwind is a mobile banking app for people opening their first savings account. I led design from discovery through launch.',
    problem: 'New savers dropped off within a week. Interviews showed the app spoke in banking jargon and hid the one thing people wanted: a clear sense of progress.',
    process: [
      'Ran 14 interviews and mapped the first-week journey to find where confidence broke down.',
      'Sketched and tested three onboarding concepts with clickable prototypes.',
      'Built a small design system so the team could ship consistent screens faster.',
    ],
    outcome: 'The redesigned flow shipped to all users and made saving feel like progress rather than paperwork.',
    metrics: [
      { value: '+38%', label: 'Week-one retention' },
      { value: '2×', label: 'Goals created' },
      { value: '-45%', label: 'Support tickets' },
    ],
  },
  {
    slug: 'lumen-learning',
    title: 'Lumen',
    summary: 'A learning platform that adapts to how each student studies.',
    year: '2024',
    role: 'Product Designer',
    industry: 'Education',
    website: 'lumen.example',
    statement: 'Lumen helps students plan their study time and see what is working — a calm planner built as an app.',
    tags: ['Education', 'Web app', 'Research'],
    colors: ['#d5dfd2', '#8fa68a'],
    overview: 'Lumen helps students plan and track study sessions. I owned the planner and the weekly review experience.',
    problem: 'Students planned ambitiously and then abandoned their plans. The tool treated every missed session as a failure.',
    process: [
      'Shadowed students during exam season to see how plans actually changed.',
      'Designed a flexible planner that reshuffles tasks instead of showing red overdue states.',
      'Tested motion and feedback to keep the interface encouraging, never nagging.',
    ],
    outcome: 'A kinder planner that students kept using through the whole term.',
    metrics: [
      { value: '+52%', label: 'Weekly active users' },
      { value: '4.7', label: 'App store rating' },
      { value: '3 wks', label: 'Concept to launch' },
    ],
  },
  {
    slug: 'atlas-travel',
    title: 'Atlas',
    summary: 'Group trip planning without the chaos of a hundred chat threads.',
    year: '2023',
    role: 'Product Designer',
    industry: 'Travel',
    website: 'atlas.example',
    statement: 'Atlas is where friends plan trips together — one shared itinerary, built as an app.',
    tags: ['Consumer', 'iOS', 'Collaboration'],
    colors: ['#d9d9e8', '#8b8fb5'],
    overview: 'Atlas is a shared itinerary app for friends planning trips together. I designed the core collaboration model.',
    problem: 'Groups planned across chats, spreadsheets and screenshots. Decisions got lost and nobody knew what was final.',
    process: [
      'Interviewed travel groups to understand how decisions actually get made.',
      'Introduced a propose-and-confirm pattern so plans stay clear without a single owner.',
      'Prototyped real-time presence to make the itinerary feel alive.',
    ],
    outcome: 'A single source of truth for trips, with decisions that stay visible to everyone.',
    metrics: [
      { value: '12k', label: 'Trips planned' },
      { value: '3.4', label: 'Avg. collaborators' },
      { value: '91%', label: 'Would recommend' },
    ],
  },
];
