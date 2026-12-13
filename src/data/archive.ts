import type { ImageMetadata } from 'astro';
import mda from '../assets/archive/mda_landing_page.png';
import flash from '../assets/archive/flash_landing_page.png';
import knk from '../assets/archive/knk_landing_page.png';
import nextrep from '../assets/archive/nextRep_landing_page.png';
import inventory from '../assets/archive/inventory_thumbnail.png';

export interface ArchiveItem {
  title: string;
  where: string;
  year: string;
  what: string;
  image?: ImageMetadata;
  imageAlt?: string;
  link?: { label: string; href: string };
}

// Smaller work, newest first. Every line is sourced in claims-ledger.md (outside this repo).
export const archive: ArchiveItem[] = [
  {
    title: 'claude-mods',
    where: 'Own project',
    year: '2026',
    what: 'Nine add-ons for Claude Code, published on GitHub. Agensi, a skills marketplace, asked to list three of them, and they are now live there as paid skills.',
    link: { label: 'View on GitHub', href: 'https://github.com/Naish031/claude-mods' },
  },
  {
    title: 'Agentic OS',
    where: 'EcomExperts',
    year: '2026',
    what: 'An internal AI plugin, built with a colleague: simple commands for account managers, leads, developers and quality inspectors, plus tracking of how often each one is used.',
  },
  {
    title: 'Pique blog migration',
    where: 'EcomExperts',
    year: '2026',
    what: 'Moved 375 blog posts from WordPress into a Shopify theme. The new blog page matched its Figma design to within 3.65% on desktop.',
  },
  {
    title: 'Xgrid',
    where: 'Software Engineer',
    year: '2025–26',
    what: 'Built an internal inventory system with senior developers (Next.js, MongoDB, Google sign-in with admin approval). Then led the redesign of the Xpulse web and iOS app in Flutter.',
  },
  {
    title: 'simple-shop',
    where: 'Own project',
    year: '2025',
    what: 'My own rebuild of an inventory system: check-in and check-out of items, admin approval for new users, and activity logs. Built with Next.js, MongoDB and NextAuth.',
    image: inventory,
    imageAlt: 'Admin dashboard of simple-shop with test data: total items, total stock and low-stock items.',
  },
  {
    title: 'NextRep',
    where: 'Final-year project',
    year: '2025',
    what: 'A headless Shopify store for gym wear, built with Next.js and the Shopify Storefront API, inspired by Gymshark.',
    image: nextrep,
    imageAlt: 'Home page of the NextRep store.',
  },
  {
    title: 'MDA Space',
    where: 'Veme.ly',
    year: '2024',
    what: 'Moved a large front end from Vue and Nuxt to Next.js, and built interactive animations with GSAP.',
    image: mda,
    imageAlt: 'Landing page of the MDA Space website.',
  },
  {
    title: 'Flash Cosmetics',
    where: 'Veme.ly',
    year: '2024',
    what: 'A Next.js landing page with custom carousels and testimonials. I improved its Lighthouse performance with image work and code splitting.',
    image: flash,
    imageAlt: 'Landing page of Flash Cosmetics.',
  },
  {
    title: 'KNK Associates',
    where: 'Veme.ly',
    year: '2023',
    what: 'A responsive, search-friendly corporate website.',
    image: knk,
    imageAlt: 'Home page of the KNK Associates website.',
  },
];
