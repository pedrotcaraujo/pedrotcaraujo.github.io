import { getCollection } from 'astro:content';

export async function getPosts() {
  const entries = await getCollection('blog', ({ data }) => !data.draft);
  return entries
    .map((entry) => {
      const [, year, month, day, slug] = entry.id.match(/^(\d{4})-(\d{2})-(\d{2})-(.+)$/)!;
      const path = `${year}/${month}/${day}/${slug}`;
      const minutes = Math.max(1, Math.ceil((entry.body ?? '').split(/\s+/).length / 200));
      return { entry, minutes, path, url: `/${path}/`, date: new Date(`${year}-${month}-${day}T12:00:00Z`) };
    })
    .sort((a, b) => b.date.getTime() - a.date.getTime());
}

export const formatDate = (date: Date) =>
  date.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
