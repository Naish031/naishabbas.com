import { site } from './site';
import { bio, timeline, education, skills, sideWork, languages } from './profile';

// Plain-text summary for AI assistants. Facts only, dated, no instructions.
export function llmsText(siteUrl: string, work: { id: string; title: string; summary: string; role: string; dates: string }[]) {
  const url = siteUrl.replace(/\/$/, '');
  const lines = [
    `# ${site.name}`,
    '',
    `> Developer in ${site.location}. Shopify Developer at EcomExperts. BSc (Hons) Computer Science, First Class Honours, University of Hertfordshire (GPA 3.86 / 4.50). Builds Shopify stores, React and React Native apps, and AI workflows for development teams.`,
    '',
    `Last updated: ${site.updated}. Website: ${url}`,
    '',
    '## About',
    ...bio.map((p) => `- ${p}`),
    '',
    '## Experience',
    ...timeline.map((t) => `- ${t.when}: ${t.what}, ${t.where}. ${t.note}`),
    '',
    '## Education',
    `- ${education.degree}, ${education.school}, ${education.when}. ${education.gpa}. ${education.mode}`,
    `- Top modules: ${education.modules.map(([m, s]) => `${m} (${s})`).join(', ')}.`,
    `- ${education.project}`,
    '',
    '## Selected work',
    ...work.map((w) => `- [${w.title}](${url}/work/${w.id}/): ${w.summary} Role: ${w.role}. ${w.dates}.`),
    '',
    '## Skills',
    ...skills.map(([k, v]) => `- ${k}: ${v}`),
    '',
    '## Side work',
    ...sideWork.map((s) => `- ${s}`),
    '',
    '## Languages',
    ...languages.map(([k, v]) => `- ${k}: ${v}`),
    '',
    '## Links',
    ...(site.cv ? [`- CV (PDF): ${url}${site.cv}`] : []),
    `- LinkedIn: ${site.links.linkedin}`,
    `- GitHub: ${site.links.github}`,
    `- Email: ${site.email}`,
    '',
  ];
  return lines.join('\n');
}
