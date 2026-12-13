import { existsSync } from 'node:fs';
import { join } from 'node:path';

// One place for the facts that appear on many pages.
// Every fact here is sourced in claims-ledger.md (kept outside this repo).

export const site = {
  name: 'Naish Abbas',
  role: 'Developer',
  location: 'Islamabad, Pakistan',
  locationShort: 'Islamabad, PK',
  title: 'Naish Abbas — Developer, Islamabad',
  description:
    'Developer in Islamabad. I build Shopify stores, React and React Native apps, and the AI workflows that help a team ship them.',
  email: 'naishabbas01@gmail.com',
  // The CV buttons only appear once this PDF is in public/. It opens in a new tab, never downloads.
  cv: existsSync(join(process.cwd(), 'public', 'Naish-Abbas-CV-2026.pdf')) ? '/Naish-Abbas-CV-2026.pdf' : null,
  updated: 'Dec 2026',
  links: {
    linkedin: 'https://www.linkedin.com/in/naishabbas/',
    github: 'https://github.com/Naish031',
  },
};

export const nav = [
  { href: '/work/', label: 'Work' },
  { href: '/notes/', label: 'Notes' },
  { href: '/now/', label: 'Now' },
  { href: '/about/', label: 'About' },
];

// Shown in the ticker and on the Now page. Keep each item short.
export const now = [
  'Learning GTM, GA4 and Meta event tracking',
  'Making AI explainer videos',
  'Improving my AI workflow every week',
  'Going deeper into AI, one real project at a time',
];

export const keyFigures = [
  { value: '800+', label: 'commits in 2026', count: 800, suffix: '+' },
  { value: '3 yrs', label: 'shipping, since 2023', count: 3, suffix: ' yrs' },
  { value: '1st', label: 'First Class Honours' },
  { value: '1 app', label: 'on the App Store' },
];

export const clients = ['Jones Road Beauty', 'Malbon Golf', 'Pique', 'Mach Nutrition'];
