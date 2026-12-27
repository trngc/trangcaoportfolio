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
  { key: 'playground', title: 'Playground', paint: '#949493', label: 'Enter' },
  { key: 'writing', title: 'Writing', paint: '#b4b4b3', label: 'Enter' },
  { key: 'about', title: 'About me', paint: '#9c9c9b', label: 'Enter' }
];
export const more = [
  { img: 'spec-ai', title: 'AI Document Review', from: 'Spec AI', href: '/specai' },
  { img: 'chuchube', title: 'AI Orchestrator for Engineers', from: 'Chuchube', href: '/chuchube' },
  { img: 'genetec', title: 'Internal Supply Chain Platform', from: 'Genetec Inc.', href: '/sp' },
  { img: 'oppia', title: 'Kids’ Education Platform', from: 'Oppia Foundation', soon: true },
  { img: 'landseed', title: 'TayRidge Real Estate', from: 'Landseed', href: '/landseed' },
  { img: 'ai-hire', title: 'AI Hire', from: 'AWS Hackathon 2026', href: '/ai-hire' },
  { img: 'noro', title: 'Mental Context Recovery', from: 'AWS Hackathon 2025', href: '/noro' },
  { img: 'serava', title: 'Wellness Travel App', from: 'My first ever UI project', href: '/serava' }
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
/** The playground table. Places are [x, y, turn], in the same pixels as the old Play board, measured from the middle of the table. `tall` is the phone version. */
export const folders = [
  { title: 'First Love', kind: 'AI Music Video', date: 'Nov 2025', img: 'first-love', at: [-566, -250, -10], tall: [-170, -418, -6] },
  { title: 'MoodAlbum', kind: 'Photo Calendar', date: 'June 2026', img: 'moodalbum', at: [-312, -276, 6], tall: [168, -402, 6] },
  { title: 'BelairDirect', kind: 'Mini Case Study', date: 'May 2026', img: 'belair', at: [70, -276, -5], tall: [-160, -198, 5] },
  {
    title: 'Chuchube Cafe',
    kind: 'Demo',
    date: 'August 2026',
    img: 'coffee',
    at: [322, -262, 7],
    tall: [172, -182, -6],
    url: 'https://chuchubecoffee.web.app/'
  },
  { title: 'Birthday Site', kind: 'Interactive Card', date: 'May 2026', img: 'birthday', at: [572, -240, -7], tall: [-172, 24, -5] },
  {
    title: 'Design Content Creator',
    kind: '@Serenainux',
    date: 'Instagram',
    img: 'creator',
    at: [576, 26, 9],
    tall: [164, 40, 7],
    url: 'https://interactive-influence-024773.framer.app/'
  },
  { title: 'Gallery Wall Builder', kind: 'UI App', date: 'Oct 2025', img: 'gallery', at: [540, 286, -5], tall: [-164, 246, 6] },
  { title: 'Meal Match', kind: 'Group Dinner App', date: 'May 2026', img: 'mealmatch', at: [282, 276, 6], tall: [170, 262, -5] },
  { title: 'SeraFlow - Wellbeing', kind: 'UI App', date: 'Dec 2025', img: 'seraflow', at: [-88, 286, -7], tall: [-168, 466, -6] }
].map(f => ({ ...f, play: true, label: f.url ? 'Open' : 'Look' }));
/** Things to push around for fun: picture, width in those pixels, places. */
export const things = [
  ['sheet', 440, [4, -16, -1.5], [0, -592, -2]],
  ['doll', 156, [-330, 236, 8], [170, 494, 7]],
  ['tc', 172, [-292, -58, -5], [-190, 622, -6]],
  ['pins', 150, [286, 74, 0], [0, 610, 0]],
  ['thing-0', 112, [-120, -276, 0], [-292, -596, 0]],
  ['thing-1', 126, [-482, -86, -8], [292, -588, -6]],
  ['thing-2', 80, [244, -112, 9], [0, -302, 9]],
  ['thing-3', 118, [410, -88, 7], null],
  ['thing-4', 100, [-604, 278, -9], [-4, 142, -9]],
  ['thing-6', 112, [420, 104, 10], [6, -84, 8]],
  ['thing-7', 104, [-604, -72, -14], [0, 352, -10]],
  ['thing-8', 236, [-548, 104, 4], null],
  ['bowlie', 122, [112, 164, 7], [264, 632, 8]],
  ['gift', 104, [-178, 128, -7], null]
].map(([img, w, at, tall]) => ({ title: img, img, w, at, tall, play: true, loose: true, label: 'Drag' }));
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
    small: 'thuytrangcao',
    url: 'https://www.linkedin.com/in/thuytrangcao/',
    label: 'Take'
  },
  { title: 'Instagram', note: 'Design content.', small: '@serenainux', url: 'https://www.instagram.com/serenainux/', label: 'Take' },
  { title: 'Playground', note: 'Back to the table.', small: 'Small experiments', walk: 'Playground', label: 'Walk' }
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
  { cover: 'Oppia', img: 'oppia', ink: '#fafafa', title: 'Oppia Foundation', role: 'UX/UI Designer', when: 'Jan 2026 – Present' },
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
