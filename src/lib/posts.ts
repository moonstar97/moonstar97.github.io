import { getCollection, type CollectionEntry } from 'astro:content';

export type Escape = CollectionEntry<'escape'>;
export type Post = CollectionEntry<'life'> | CollectionEntry<'study'>;

// 초안(draft: true)은 개발 서버에서만 보이고 배포에서는 빠진다.
const visible = (e: { data: { draft: boolean } }) => import.meta.env.DEV || !e.data.draft;
const newest = (a: { data: { date: Date } }, b: { data: { date: Date } }) =>
  b.data.date.getTime() - a.data.date.getTime();

export const getEscapes = async () => (await getCollection('escape', visible)).sort(newest);
export const getLifePosts = async () => (await getCollection('life', visible)).sort(newest);
export const getStudies = async () => (await getCollection('study', visible)).sort(newest);

export const escapeHref = (e: Escape) => `/life/escape/${e.id}/`;
export const postHref = (p: Post) => `/${p.collection}/${p.id}/`;

// 프론트매터 날짜는 UTC 자정으로 읽히므로 UTC로 표시해야 하루가 밀리지 않는다.
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);
export const formatDate = (d: Date) => isoDate(d).replaceAll('-', '.');

const tagSlug = (tag: string) => tag.trim().replaceAll('/', '-');
export const tagHref = (tag: string) => `/tags/${encodeURIComponent(tagSlug(tag))}/`;

export async function getTags() {
  const tags = new Map<string, { name: string; slug: string; escapes: Escape[]; posts: Post[] }>();
  const entry = (name: string) => {
    const slug = tagSlug(name);
    if (!tags.has(slug)) tags.set(slug, { name, slug, escapes: [], posts: [] });
    return tags.get(slug)!;
  };
  for (const e of await getEscapes()) for (const t of new Set(e.data.tags)) entry(t).escapes.push(e);
  const posts = [...(await getLifePosts()), ...(await getStudies())].sort(newest);
  for (const p of posts) for (const t of new Set(p.data.tags)) entry(t).posts.push(p);
  return [...tags.values()].sort((a, b) => a.name.localeCompare(b.name, 'ko'));
}
