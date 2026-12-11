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
  // The big line at the top of the home page. The second line changes every few seconds.
  hero: {
    lead: 'I design and build products',
    lines: ['that are useful.', 'that feel simple.', 'that feel trusted.', 'that feel more alive.'],
  },
  // The fun resume (Contact > document icon). Leave a value '' to hide that line.
  resume: {
    title: 'Product designer',
    intro: 'undiagnosed but peer reviewed',
    disciplines: ['Product', 'Brand', 'Graphic'],
    industries: ['Education', 'Fintech', 'Food & beverage', 'Coworking', 'Consumer apps'],
    // Now listening / Now reading. Fill in title (and by) to show a line; leave title '' to hide it.
    // cover: optional image in /public, e.g. '/resume/song.jpg'. link: optional page to open when tapped.
    // spotify: true shows what you're playing (or last played) on Spotify, via /api/now-playing. Needs the Cloudflare secrets.
    spotify: true,
    now: {
      listening: { title: '', by: '', cover: '', link: '' },
      reading: { title: 'Nausea', by: 'Jean-Paul Sartre', cover: '/resume/nausea.jpg', link: '' },
    },
    fun: [
      { label: 'Currently obsessed with', value: '' },
      { label: 'Fun fact', value: '' },
    ],
  },
};
