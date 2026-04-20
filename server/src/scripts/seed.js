import { col } from '../config/firebase.js';

/**
 * Proper seed file — every piece of copy, every link, every label comes from
 * Firestore. Edit anything via /admin. Re-running this seed overwrites the
 * profile doc and replaces each collection.
 */

const PROFILE = {
  // Identity
  name: 'Hasibul Hasan',
  role: 'Software Engineer',
  tagline: 'Software Engineer · Est. 2022',
  bio: 'Software engineer building web applications and internal tooling. Currently IT Engineer at BIFPCL — Bangladesh India Friendship Power Company Limited — shipping side projects in React, Node.js, and Firebase after hours. Open to remote full-stack roles worldwide.',
  location: 'Bangladesh · Remote',
  timezone: 'DHK',
  availability: 'Open to work',
  establishedYear: 2022,

  // Photo (set via admin photo uploader)
  photoUrl: '',
  photoPath: '',

  // Contact
  email: 'hasibulhasan169@gmail.com',
  github: 'https://github.com/hasib41',
  linkedin: '',
  readcv: '',
  githubLabel: '/hasib41 ↗',
  linkedinLabel: '',
  readcvLabel: '',
  readcvKey: 'Personal',

  // Current role + stats
  currentRole: 'IT Engineer',
  currentCompany: 'BIFPCL',
  yearsExperience: 2,
  shipped: 6,

  // Hero strip text
  heroTagBefore: 'Software Engineer',
  heroTagAfter: 'Est. 2022',
  heroScrollHint: '↓ Scroll · Open to work · 2 min read',

  // Nav labels
  navWorkLabel: 'Work',
  navExperienceLabel: 'Experience',
  navStackLabel: 'Stack',
  navContactLabel: 'Contact',

  // Section: scan
  scanTitle: 'The 60-second scan',

  // Section: work
  workEyebrow: 'Selected work',
  workTitleBefore: 'Shipped things',
  workTitleItalic: 'with',
  workTitleAfter: 'shipping dates.',
  workSubtitle:
    'A mix of client work, internal tools, and side projects. Each shipped to production — not just half-built demos.',

  // Section: now
  nowEyebrow: 'Currently',
  nowTitleBefore: 'Working',
  nowTitleItalic: 'on',
  nowTitleAfter: ', reading, thinking about.',
  nowBlurb:
    'A snapshot of what is on the desk this month. Updated semi-regularly, honest about the gaps.',
  nowTitle: 'This month',
  nowSub: 'Focus · Deep work · Shipping',

  // Section: experience
  experienceEyebrow: 'Experience',
  experienceTitleBefore: 'Where I have',
  experienceTitleItalic: 'worked',
  experienceTitleAfter: '& what I shipped.',
  experienceSubtitle:
    'Small teams, tight feedback loops, and writing the kind of code that still makes sense six months later.',

  // Section: stack
  stackEyebrow: 'Stack',
  stackTitleBefore: 'Breadth,',
  stackTitleItalic: 'with',
  stackTitleAfter: 'a few deep wells.',
  stackSubtitle:
    'I reach for these daily. Comfortable across the stack, most opinionated about the frontend and data-modelling sides.',

  // Section: testimonial + contact
  testimonialEyebrow: 'Word on the street',
  contactEyebrow: 'Contact · Open for hire',
  contactCtaBefore: "Let's",
  contactCtaItalic: 'talk',
  contactCtaAfter: '→',

  // Footer
  footerTagline: 'Handcrafted in Bangladesh',
  footerVersion: 'v1.0 · no cookies, no tracking',
};

const TICKER = [
  { order: 1, text: 'Software Engineer', style: 'default', sup: '/01' },
  { order: 2, text: 'web & backends', style: 'serif', sup: '' },
  { order: 3, text: 'Full-stack', style: 'outline', sup: '' },
  { order: 4, text: 'Product-minded', style: 'accent', sup: '' },
  { order: 5, text: 'shipping,', style: 'serif', sup: '' },
  { order: 6, text: 'Always', style: 'default', sup: '→ EST 2022' },
];

const EXPERIENCE = [
  {
    order: 1,
    year: '2024 →',
    role: 'IT Engineer',
    company: 'BIFPCL',
    location: 'Bangladesh',
  },
];

const STACK = [
  {
    order: 1,
    title: 'Frontend',
    italicPart: 'engineering',
    description: 'Modern web UIs with strong attention to polish, accessibility, and motion.',
    tags: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'HTML/CSS'],
  },
  {
    order: 2,
    title: 'Backend',
    italicPart: '& APIs',
    description: 'REST APIs, auth, and server-side workflows. Pragmatic choices over clever ones.',
    tags: ['Node.js', 'Express', 'REST', 'Firebase'],
  },
  {
    order: 3,
    title: 'Data',
    italicPart: 'layer',
    description: 'Model-first thinking. Comfortable across NoSQL and relational stores.',
    tags: ['Firestore', 'MongoDB', 'PostgreSQL', 'SQL'],
  },
  {
    order: 4,
    title: 'Tooling',
    italicPart: '',
    description: 'Everyday engineering: version control, containers, CI, and clean environments.',
    tags: ['Git', 'Docker', 'Vite', 'VS Code'],
  },
];

const METRICS = [
  {
    order: 1,
    value: 2,
    displaySuffix: '',
    label: 'years engineering',
    description: 'Building web apps and tooling since 2022, shipping with polish and intent.',
  },
  {
    order: 2,
    value: 6,
    displaySuffix: '+',
    label: 'projects shipped',
    description: 'Full-stack web apps, internal tools, and developer-facing utilities.',
  },
  {
    order: 3,
    value: 100,
    displaySuffix: '%',
    label: 'remote-ready',
    description: 'Comfortable with distributed teams, async collaboration, and written comms.',
  },
  {
    order: 4,
    value: 1,
    displaySuffix: '',
    label: 'open to hire',
    description: 'Actively exploring remote full-stack and backend engineering roles.',
  },
];

// Fill via admin: /admin/projects, /admin/now, /admin/testimonials
const PROJECTS = [];
const NOW = [];
const TESTIMONIALS = [];

async function wipe(name) {
  const snap = await col(name).get();
  if (snap.empty) return;
  const batch = col(name).firestore.batch();
  snap.docs.forEach((d) => batch.delete(d.ref));
  await batch.commit();
}

async function seedCollection(name, items) {
  await wipe(name);
  for (const item of items) {
    await col(name).add({ ...item, createdAt: Date.now(), updatedAt: Date.now() });
  }
  console.log(`  seeded ${items.length} → ${name}`);
}

async function run() {
  console.log('[seed] starting…');
  await col('profile').doc('main').set({ ...PROFILE, updatedAt: Date.now() }, { merge: false });
  console.log('  seeded profile/main');
  await seedCollection('projects', PROJECTS);
  await seedCollection('experience', EXPERIENCE);
  await seedCollection('stack', STACK);
  await seedCollection('testimonials', TESTIMONIALS);
  await seedCollection('metrics', METRICS);
  await seedCollection('now', NOW);
  await seedCollection('ticker', TICKER);
  console.log('[seed] done.');
  process.exit(0);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
