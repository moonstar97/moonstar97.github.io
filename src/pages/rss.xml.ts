import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../config';
import { escapeHref, getEscapes, getLifePosts, getStudies, postHref } from '../lib/posts';

export async function GET(context: APIContext) {
  const items = [
    ...(await getEscapes()).map((e) => ({
      title: `[방탈출] ${e.data.title}`,
      description: e.data.summary,
      pubDate: e.data.date,
      link: escapeHref(e),
    })),
    ...[...(await getLifePosts()), ...(await getStudies())].map((e) => ({
      title: e.data.title,
      description: e.data.description,
      pubDate: e.data.date,
      link: postHref(e),
    })),
  ].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());
  return rss({ title: SITE.title, description: SITE.description, site: context.site!, items });
}
