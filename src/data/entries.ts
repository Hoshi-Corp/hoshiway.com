import { getCollection } from 'astro:content';

// The site sections that hold articles. An article can sit in more than one; the first is its home.
export const sections = { technology: 'Technology', 'martial-arts': 'Martial Arts', about: 'About' } as const;
export type Section = keyof typeof sections;
// The name each article's language is shown under, in that language.
export const languages = { en: 'English', pt: 'Português', ja: '日本語' } as const;
export type Entry = { id: string; title: string; description: string; date?: Date; sections: Section[]; href: string; lang: keyof typeof languages };

// Newest first, for one section.
export async function entries(section: Section): Promise<Entry[]> {
  return (await getCollection('articles'))
    .filter((e) => e.data.sections.includes(section))
    .map((e) => ({ id: e.id, ...e.data, href: `/articles/${e.id}/` }))
    .sort((a, b) => (b.date?.getTime() ?? 0) - (a.date?.getTime() ?? 0));
}
export const when = (d?: Date) => d ? d.toLocaleDateString('en-CA', { year: 'numeric', month: 'short', timeZone: 'UTC' }) : '';
