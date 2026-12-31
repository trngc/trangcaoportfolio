// Everything in the exhibition. `href` is the page a work opens; without one it is not ready yet.
export const EMAIL = 'caothuytrang18@gmail.com';
/* `paint` is the colour of the wall a work hangs on. The set matches the backgrounds of the smaller covers; everything that is not a work stays neutral. */
export const works = [
  {
    img: 'health',
    paint: '#d2e6da',
    title: 'Financial Health Check',
    text: 'AI checks the books. The accountant makes the call.',
    from: 'Fidorn',
    href: '/health-check',
    more: 'A year-end review workspace for accountants. Sam, the AI teammate, takes every question that has a right answer. If it needs judgment, a person decides.'
  },
  {
    img: 'zeroleet',
    paint: '#ddd6f3',
    title: 'Zeroleet',
    text: 'A voice AI onboarding that knows when to talk and when to just show you.',
    from: 'Fidorn',
    href: '/zeroleet',
    more: 'Getting a SOC 2 report starts with a lot of questions. Zeroleet asks them by voice, and goes quiet when a short animation is faster.'
  },
  {
    img: 'espresso',
    paint: '#f8ddce',
    title: 'Espresso UI',
    text: 'A design library that people and AI agents can both read.',
    from: 'Design system',
    href: '/espressoui',
    more: 'A design library for freelancers and founders, built so AI agents can read it and turn it into code.'
  },
  {
    img: 'artur',
    paint: '#cfdef4',
    title: 'Artur.art',
    text: 'An online gallery that makes art easier to find and buy.',
    from: 'Artur.art',
    href: '/arturart',
    more: 'A redesign of an online art gallery, to make it clearer and more consistent before its launch.'
  }
];
/** The three side rooms, all in greys: colour belongs to the work. `paint` is how light the walls are, so the lit letters stand out. */
export const rooms = [
  { key: 'playground', title: 'Playground', paint: '#c6c6c4', label: 'Enter' },
  { key: 'writing', title: 'Writing', paint: '#e4e4e2', label: 'Enter' },
  { key: 'about', title: 'About me', paint: '#c4c4c2', label: 'Enter' }
];
/** `screen`, `fill` and `keep` are the opening picture of the page: a window on a desktop in `paint`, or a picture that fills the screen. */
/* The name first, then what it is (`from`). The order they hang in: 1 to 4 left of the door, 5 to 8 right of it. Strongest first, where it all started last. */
export const more = [
  { img: 'spec-ai', title: 'Spec AI', from: 'AI design review tool', href: '/specai', paint: '#ddd6f3' },
  {
    img: 'one-ask-away',
    title: 'One Ask Away',
    from: 'Alumni mentoring platform',
    href: '/one-ask-away',
    paint: '#d5e0e9',
    screen: '/media/oaa/screen.webp'
  },
  {
    img: 'chuchube',
    title: 'Chuchube',
    from: 'AI orchestrator for engineers',
    href: '/chuchube',
    screen: '/media/chuchube/hero.png',
    fill: true
  },
  {
    img: 'ai-hire',
    title: 'AI Hire',
    from: 'AI recruiting platform',
    href: '/ai-hire',
    paint: '#d6e6dc',
    screen: '/media/ai-hire/hiring-center.png'
  },
  {
    img: 'noro',
    title: 'Noro',
    from: 'Context recovery agent',
    href: '/noro',
    screen: '/media/noro/hero.png',
    fill: true,
    keep: '50% 88%'
  },
  { img: 'landseed', title: 'Landseed', from: 'Real estate website', href: '/landseed', screen: '/media/landseed/hero.jpg', fill: true },
  { img: 'oppia', title: 'Oppia Foundation', from: 'Kids’ education platform', soon: true },
  {
    img: 'serava',
    title: 'Serava',
    from: 'Wellness travel app',
    href: '/serava',
    screen: '/media/serava/hero.png',
    fill: true
  }
];
export const articles = [
  {
    paint: '#dededc',
    title: 'Why hard work in UX often goes unseen',
    date: 'Jan 6, 2026',
    from: 'Jan 6, 2026',
    href: '/article-invisible-effort',
    more: 'Many young designers put in endless hours and still struggle to get hired.'
  },
  {
    paint: '#dededc',
    title: 'Dating / Job / Real Estate? Which Market Is the Worst?',
    date: 'Oct 18, 2025',
    from: 'Oct 18, 2025',
    href: '/article-worst-market',
    more: 'Viewed through the lens of a young, single product designer.'
  },
  {
    paint: '#dededc',
    title: 'Being single while all the group chats are In Love',
    date: 'Dec 19, 2024',
    from: 'Dec 19, 2024',
    href: '/article-being-single',
    more: 'Redefining happiness beyond the default relationship timeline.'
  }
];
/** About, as open magazines. `left` is a picture (or several objects), `right` is the headline. The words come from the About page. */
export const about = {
  left: 'portrait',
  right: 'Hi, I’m Trang',
  small: ['Product designer', 'Supply chain', 'Matcha lover', 'Fashion enthusiast', 'Traveller', 'Foodie'],
  title: 'Hi, I’m Trang',
  from: 'About me',
  href: '/about-me',
  cta: 'Open the About page',
  more: 'Product designer, supply chain, matcha lover, fashion enthusiast, traveller, foodie.'
};
export const story = [
  about,
  {
    left: 'poster',
    right: 'It started with posters',
    title: 'It started with posters',
    from: 'My story, 1 of 4',
    href: '/about-me',
    cta: 'Open the About page'
  },
  {
    left: 'late',
    right: 'Late nights on Photoshop',
    title: 'Late nights on Photoshop',
    from: 'My story, 2 of 4',
    href: '/about-me',
    cta: 'Open the About page'
  },
  {
    left: ['camera', 'passport', 'matcha', 'plane', 'cards'],
    right: 'And a lot of curiosity',
    title: 'And a lot of curiosity',
    from: 'My story, 3 of 4',
    href: '/about-me',
    cta: 'Open the About page'
  },
  {
    left: 'build',
    right: 'Now it’s how I build experiences',
    title: 'Now it’s how I build experiences',
    from: 'My story, 4 of 4',
    href: '/about-me',
    cta: 'Open the About page'
  },
  {
    left: '',
    right: 'I love talking design',
    small: ['LinkedIn', 'Instagram', 'Email'],
    title: 'I love talking design',
    from: 'Say hello',
    more: 'Let’s chat. Find me here:',
    links: [
      ['LinkedIn', 'https://www.linkedin.com/in/thuytrangcao/'],
      ['Instagram', 'https://www.instagram.com/serenainux/'],
      ['Email', 'mailto:caothuytrang18@gmail.com']
    ]
  }
];
/** The two banners at the entrance: one walks to the work, the other opens Instagram. */
export const banners = [
  {
    title: 'Product Designer for AI startups, and next-gen brands',
    cloth: 'white',
    bg: '#efeff0',
    ink: '#0b0b0c',
    lines: ['Product', 'Designer', 'for AI', 'startups,', 'and', 'next-gen', 'brands'],
    foot: ['Open to full-time', 'product design roles', 'and select projects', 'Canada'],
    walk: 'Work',
    label: 'Work'
  },
  {
    title: 'Design Content Creator',
    cloth: 'black',
    bg: '#141416',
    ink: '#fafafa',
    lines: ['Design', 'Content', 'Creator'],
    foot: ['@serenainux', 'Instagram'],
    url: 'https://www.instagram.com/serenainux/',
    label: 'Instagram'
  }
];
/**
 * The playground table: small, fun projects only. Each one is a thing that suits it; `look` is its picture and width,
 * and the ones without a `look` are folders. Places are [x, y, turn], in the same pixels as the old Play board, measured
 * from the middle of the table. `tall` is the phone version.
 */
export const folders = [
  {
    title: 'First Love',
    kind: 'AI Music Video',
    date: 'Nov 2025',
    embed: 'https://www.youtube-nocookie.com/embed/RwH7jThYDWw?rel=0',
    as: 'film',
    img: 'first-love',
    look: ['o-cd', 228],
    at: [-536, -232, -7],
    tall: [-212, -462, -7]
  },
  {
    title: 'MoodAlbum',
    kind: 'Photo Calendar',
    date: 'June 2026',
    embed: '/live/moodalbum/index.html',
    as: 'page',
    img: 'moodalbum',
    look: ['o-polaroids', 226],
    at: [-262, -246, 4],
    tall: [180, -455, 5]
  },
  {
    title: 'Chuchube 2027',
    kind: 'Tear-off Calendar',
    date: 'Dec 2026',
    img: 'calendar',
    embed: '/calendar/index.html',
    look: ['o-calendar', 146],
    at: [18, -218, 0],
    tall: [-270, -212, -4]
  },
  {
    title: 'Chuchube Cafe',
    kind: 'Demo',
    date: 'August 2026',
    img: 'coffee',
    look: ['o-poster', 156],
    at: [286, -228, 5],
    tall: [-10, -232, 4],
    url: 'https://chuchubecoffee.web.app/'
  },
  {
    title: 'Birthday Site',
    kind: 'Interactive Card',
    date: 'May 2026',
    embed: '/live/birthday/index.html',
    as: 'phone',
    img: 'birthday',
    look: ['gift', 160],
    at: [546, -232, -5],
    tall: [256, -214, -5]
  },
  {
    title: 'Design Content Creator',
    kind: '@Serenainux',
    date: 'Instagram',
    img: 'creator',
    look: ['o-phone', 122],
    at: [566, 118, 7],
    tall: [268, 60, 6],
    url: 'https://interactive-influence-024773.framer.app/'
  },
  {
    title: 'Gallery Wall Builder',
    kind: 'UI App',
    date: 'Oct 2025',
    embed: '/live/gallery-wall/index.html',
    as: 'page',
    img: 'gallery',
    look: ['o-frames', 246],
    at: [-296, 246, 2],
    tall: [-190, 525, 2]
  },
  {
    title: 'Meal Match',
    kind: 'Group Dinner App',
    date: 'May 2026',
    embed: '/live/meal-match/index.html',
    as: 'phone',
    img: 'mealmatch',
    look: ['bowlie', 176],
    at: [-552, 92, -5],
    tall: [-262, 48, -5]
  },
  {
    title: 'One Ask Away',
    kind: 'Website',
    date: '2026',
    img: 'one-ask-away',
    look: ['o-asks', 178],
    at: [-324, 18, -3],
    tall: [-168, 298, -3],
    url: 'https://www.oneaskaway.ca/'
  },
  // Its own site asks for a company account, so this opens the case study.
  {
    title: 'Zeroleet',
    kind: 'Voice AI',
    date: '2026',
    img: 'zeroleet',
    look: ['o-orb', 132],
    at: [384, 20, 0],
    tall: [160, 292, 0],
    href: '/zeroleet'
  },
  {
    title: 'BelairDirect',
    kind: 'Mini Case Study',
    date: 'May 2026',
    href: '/belairdirect',
    from: 'Mini case study',
    paint: '#ecd0cb',
    screen: '/media/belair/room.webp',
    fill: true,
    img: 'belairdirect',
    at: [20, 264, -4],
    tall: [0, 46, 4]
  },
  {
    title: 'SeraFlow - Wellbeing',
    kind: 'UI App',
    date: 'Dec 2025',
    embed: 'https://www.youtube-nocookie.com/embed/rEKK1HU9ufI?rel=0',
    as: 'film',
    img: 'seraflow',
    at: [286, 252, 5],
    tall: [160, 535, -5]
  }
].map(f => ({ ...f, play: true }));
/** Things to push around for fun: picture, width in those pixels, places. */
export const things = [
  ['sheet', 440, [18, 28, -1.5], [0, -634, 2]],
  ['pins', 140, [-580, 316, 0], [-300, 682, 24]],
  ['thing-2', 78, [596, 330, 9], [300, 684, -12]]
].map(([img, w, at, tall]) => ({ title: img, img, w, at, tall, play: true, loose: true }));
/** The last room: every link, on the bench. */
export const LEGAL = '© 2026 Trang Cao. All rights reserved.';
export const mail = { title: 'Email', note: 'Say hello, any time.', small: EMAIL, url: 'mailto:' + EMAIL, label: 'Write' };
export const links = [
  {
    title: 'Resume',
    note: 'Take a copy home.',
    small: 'PDF',
    url: 'https://drive.google.com/file/d/1nNPVnEA-fD6dIYaR7BwW_xuEKn2l7Jlf/view?usp=sharing',
    label: 'Take'
  },
  {
    title: 'LinkedIn',
    note: 'Work, and people I met.',
    small: 'Trang Cao',
    url: 'https://www.linkedin.com/in/thuytrangcao/',
    label: 'Take'
  },
  { title: 'Instagram', note: 'Design content.', small: '@serenainux', url: 'https://www.instagram.com/serenainux/', label: 'Take' }
];
/** Experience, as magazine covers. */
export const jobs = [
  {
    cover: 'Chuchube',
    img: 'chuchube',
    ink: '#0b0b0c',
    title: 'Chuchube Workflow',
    role: 'Product Designer',
    when: 'May 2026 – Present',
    href: '/chuchube'
  },
  {
    cover: 'Espresso',
    bg: '#0b0b0c',
    ink: '#fafafa',
    mark: 'e',
    title: 'Espresso UI',
    role: 'Design System Designer',
    when: 'Feb 2026 – Present',
    href: '/espressoui'
  },
  { cover: 'Spec AI', img: 'spec-ai', ink: '#0b0b0c', title: 'Spec AI', role: 'Product Designer', when: 'Winter 2026', href: '/specai' },
  { cover: 'Oppia', img: 'oppia', ink: '#0b0b0c', title: 'Oppia Foundation', role: 'UX/UI Designer', when: 'Jan 2026 – Present' },
  {
    cover: 'Landseed',
    img: 'landseed',
    ink: '#0b0b0c',
    title: 'Landseed',
    role: 'Product Designer',
    when: 'Nov 2025 – Present',
    href: '/landseed'
  },
  { cover: 'L’original', bg: '#e9e9ea', ink: '#0b0b0c', mark: 'L', title: 'L’original', role: 'UI/UX Designer', when: 'Jul – Oct 2025' }
].map(j => ({ ...j, from: j.when, more: j.role }));
export const schools = [
  { cover: 'HEC', bg: '#fafafa', ink: '#0b0b0c', mark: 'UX', title: 'HEC Montreal', role: 'Graduate degree in User Experience' },
  {
    cover: 'Concordia',
    bg: '#1a1a1c',
    ink: '#fafafa',
    mark: 'B.',
    title: 'Concordia University',
    role: 'Bachelor of Commerce in Business Technology Management and Accounting'
  },
  { cover: 'DesignXP', bg: '#c9c9cc', ink: '#0b0b0c', mark: 'xp', title: 'DesignXP', role: 'Apprenticeship Certificate in UX Design' },
  { cover: 'Coursera', bg: '#fafafa', ink: '#0b0b0c', mark: 'G', title: 'Coursera', role: 'Certificate in Google UX Design' },
  { cover: 'Toronto', bg: '#0b0b0c', ink: '#fafafa', mark: 'T', title: 'University of Toronto', role: 'Certificate in Digital Marketing' }
].map(s => ({ ...s, from: 'Education', more: s.role }));
