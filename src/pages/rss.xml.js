import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { summary } from '../lib/summary.mjs';

export async function GET(context) {
  const entries = (await getCollection('log')).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf()
  );
  return rss({
    title: 'Michael Bobbitt: Devlog',
    description: 'The transparency changelog. Raw notes over polished posts.',
    site: context.site,
    items: entries.map((e) => ({
      title: e.data.title,
      pubDate: e.data.date,
      description: summary(e.body),
      link: `/log/${e.id}/`,
    })),
  });
}
