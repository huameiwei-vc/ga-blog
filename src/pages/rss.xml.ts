import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const [articles, notes] = await Promise.all([
    getCollection('articles'),
    getCollection('notes'),
  ]);

  const items = [...articles, ...notes]
    .filter(item => !item.data.draft)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())
    .map(item => {
      const collection = 'description' in item.data && 'cover' in (item.data as any)
        ? 'articles'
        : 'notes';
      return {
        title: item.data.title,
        pubDate: item.data.date,
        description: item.data.description || '',
        link: `/${collection}/${item.slug}/`,
      };
    });

  return rss({
    title: '数字花园',
    description: '一个记录思考、学习和创造的个人空间',
    site: context.site!,
    items,
  });
}
