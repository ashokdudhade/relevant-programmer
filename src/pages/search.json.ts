import { getCollection } from 'astro:content';
import { postPath } from '../utils/blog';

export async function GET() {
  const posts = (await getCollection('blog', (p) => !p.data.draft))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())
    .map((p) => ({
      title: p.data.title,
      path: postPath(p.data.path),
      category: p.data.category,
      tags: p.data.tags,
      description: p.data.description,
      date: p.data.date.toISOString().slice(0, 10),
    }));
  return new Response(JSON.stringify(posts), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
