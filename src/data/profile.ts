// Facts used by the About page, the /ai page and /llms.txt.
// Every fact here is sourced in claims-ledger.md (kept outside this repo).

export const bio = [
  "I'm Naish Abbas, a developer. I started in 2023, turning Figma designs into React pages. Today I build Shopify stores for international brands at EcomExperts, mobile apps (one is live on the App Store), and the AI workflows that help a team ship.",
  "I didn't start out relying on AI. I learned it step by step, and now I use it every day: agents plan, build and check the work, and people still make the final call. I also turn code changes into short films, because a good explanation is part of good engineering.",
  "Next, I'm going deeper into AI: how the models work, and how to turn them into products people actually use. Long term, I want to run a business of my own.",
];

// The short version shown on the About page. The longer bio above feeds /llms.txt.
export const intro = [
  "I'm Naish Abbas, a developer since 2023. I build Shopify stores for international brands, mobile apps (one is live on the App Store), and the AI workflows that help a team ship.",
  'Agents plan, build and check the work. People still make the final call.',
];

// start/end are YYYY-MM and drive the bars on the About page; end: null means "now".
export const timeline = [
  { when: 'Feb 2026 – now', start: '2026-02', end: null, what: 'Shopify Developer', where: 'EcomExperts', note: 'Theme builds and migrations for international beauty, wellness and food brands. Designed the AI workflow used across the agency’s Base theme.' },
  { when: 'Jan – May 2026', start: '2026-01', end: '2026-05', what: 'Contract mobile developer', where: 'Mise It, via Veme.ly', note: 'Built the front end of a recipe and meal-planning mobile app, now live on the App Store, and worked on its security fixes.' },
  { when: 'Jul 2025 – Feb 2026', start: '2025-07', end: '2026-02', what: 'Software Engineer', where: 'Xgrid', note: 'Built an internal inventory system with senior developers, then led the redesign of the Xpulse web and iOS app in Flutter.' },
  { when: 'Nov 2023 – May 2025', start: '2023-11', end: '2025-05', what: 'Junior Front-End Developer', where: 'Veme.ly, Canada (remote)', note: 'Client work for MDA Space, Flash Cosmetics and KNK Associates: Next.js, Vue and GSAP.' },
  { when: 'May – Sep 2023', start: '2023-05', end: '2023-09', what: 'Front-End Developer Intern', where: 'OBS Technologia', note: 'Turned Figma designs into responsive React layouts with the QA and design teams.' },
];

export const education = {
  degree: 'BSc (Hons) Computer Science, First Class Honours',
  school: 'University of Hertfordshire, UK',
  when: '2020 – Jul 2025',
  project: 'Final-year project: a headless e-commerce store built with Next.js and Tailwind CSS.',
};

export const skills = [
  ['Languages', 'JavaScript, TypeScript, Python, SQL, Liquid, Dart'],
  ['Front end', 'React, Next.js, Astro, Vue/Nuxt, React Native, Flutter, Tailwind CSS, GSAP'],
  ['Back end and data', 'Node.js, MongoDB, MySQL, Supabase, Prisma, Firebase'],
  ['Platforms', 'Shopify (Online Store 2.0), Vercel, GitHub Actions'],
  ['AI', 'Claude Code: rules, skills, hooks and agents; AI-assisted video'],
];

// Skills as chips on the About page; key ones are filled in.
export const skillChips: { name: string; key?: boolean }[] = [
  { name: 'Shopify', key: true }, { name: 'Liquid', key: true }, { name: 'React', key: true },
  { name: 'React Native', key: true }, { name: 'TypeScript', key: true }, { name: 'Claude Code', key: true },
  { name: 'JavaScript' }, { name: 'Next.js' }, { name: 'Astro' }, { name: 'Vue/Nuxt' }, { name: 'Flutter' },
  { name: 'Tailwind CSS' }, { name: 'GSAP' }, { name: 'Python' }, { name: 'SQL' }, { name: 'Dart' },
  { name: 'Node.js' }, { name: 'MongoDB' }, { name: 'MySQL' }, { name: 'Supabase' }, { name: 'Prisma' },
  { name: 'Firebase' }, { name: 'Vercel' }, { name: 'GitHub Actions' }, { name: 'AI-assisted video' },
];

export const sideWork = [
  'Websites for small businesses, built with AI tools, together with two friends',
  'Freelance UI/UX scoping for small projects',
  'Experiments with AI video and content: how AI can help people explain things',
];

export const languages = [
  ['English', 'Fluent, professional working language'],
  ['Urdu', 'Native'],
];
