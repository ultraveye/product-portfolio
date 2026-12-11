// Edit this file to make the portfolio yours.
export const site = {
  name: 'Mahnoor',
  fullName: 'Mahnoor Zahid',
  role: 'Product Designer',
  tagline: 'A designer in Karachi working across education, fintech and consumer apps. Case studies from Maqsad, Parwaaz, June and more.',
  location: 'Based in Pakistan · Working worldwide',
  email: 'mahnoorzahid7287@gmail.com',
  whatsapp: '923122115113',
  linkedin: 'https://www.linkedin.com/in/mahnoor-zahid-a92bab255/',
  about: [
    'I’m a product designer who cares about the space between a problem and its solution — the research, the rough sketches, the details nobody notices until they’re missing.',
    'I’ve worked on products across fintech, education and consumer apps, usually in small teams where design, product and engineering share one table.',
  ],
  skills: ['Product strategy', 'UX research', 'Interaction design', 'Design systems', 'Prototyping', 'Visual design'],
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mahnoor-zahid-a92bab255/' },
    { label: 'Dribbble', href: '#' },
    { label: 'Read.cv', href: '#' },
  ],
  // The fun resume (Contact > document icon). Leave a value '' to hide that line.
  resume: {
    title: 'Product designer',
    intro: 'A designer in Karachi working across education, fintech and consumer apps, staying close to the engineers until it’s out in the world.',
    disciplines: ['Product', 'Brand', 'Graphic'],
    experience: [
      { name: 'Maqsad', role: 'Product Designer', when: 'Dec 2025 – Present', slug: 'maqsad' },
      { name: 'Rspace', role: 'Brand Designer', when: '2024 – 2025', slug: 'rspace' },
      { name: 'June', role: 'Brand, Socials', when: '2023 – 2025', slug: 'june' },
    ],
    projects: [
      { name: 'Parwaaz', note: 'Investing app and brand, final-year thesis', when: '2026', slug: 'parwaaz' },
      { name: 'Azeem Designs', note: 'Portfolio built from 41 recorded prototypes', when: '2026', slug: 'azeems-portfolio' },
    ],
    industries: ['Education', 'Fintech', 'Food & beverage', 'Coworking', 'Consumer apps'],
    // Now listening / Now reading. Fill in title (and by) to show a line; leave title '' to hide it.
    // cover: optional image in /public, e.g. '/resume/song.jpg'. link: optional page to open when tapped.
    // spotify: true shows what you're playing (or last played) on Spotify, via /api/now-playing. Needs the Cloudflare secrets.
    spotify: true,
    now: {
      listening: { title: '', by: '', cover: '', link: '' },
      reading: { title: '', by: '', cover: '', link: '' },
    },
    fun: [
      { label: 'Currently obsessed with', value: '' },
      { label: 'Fun fact', value: '' },
    ],
  },
};
