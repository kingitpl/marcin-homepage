import type { GetStaticPaths } from 'astro';
import type { Locale } from './i18n';
import { formatArchivePost, getArchiveEntries, getArchivePosts } from './archive_data';
import { buildGraph } from './relations';
import { getAllTags, slugifyTag } from './tags';

export const getArticlePaths = (async () => {
  const entries = await getArchiveEntries();
  const translations = new Map<string, Partial<Record<Locale, string>>>();
  for (const { id, data: { translationKey, language } } of entries) {
    if (!translationKey) continue;

    const slugs = translations.get(translationKey) ?? {};
    if (slugs[language]) throw new Error(`Duplicate ${language} translation for "${translationKey}"`);
    slugs[language] = id;
    translations.set(translationKey, slugs);
  }

  const posts = entries.map(formatArchivePost);
  const bodies = new Map(entries.map((entry) => [entry.id, (entry as { body?: string }).body ?? '']));
  const graph = buildGraph(posts, bodies);

  const titleById = new Map(graph.nodes.map((node) => [node.id, node.title]));
  const citedBy = new Map<string, string[]>();
  for (const link of graph.links) {
    if (link.kind !== 'citation') continue;
    citedBy.set(link.target, [...(citedBy.get(link.target) ?? []), link.source]);
  }
  const reference = (slug: string) => ({ slug, title: titleById.get(slug) ?? slug });

  return entries.map((archive) => {
    const node = graph.nodes.find((candidate) => candidate.id === archive.id);
    return {
      params: { slug: archive.id },
      props: {
        archive,
        translations: translations.get(archive.data.translationKey ?? '') ?? {},
        cites: (node?.cites ?? []).map(reference),
        citedBy: (citedBy.get(archive.id) ?? []).map(reference),
      },
    };
  });
}) satisfies GetStaticPaths;

export async function getTagPaths(locale: Locale) {
  const posts = await getArchivePosts();
  const tags = getAllTags(posts);
  const localizedPosts = posts.filter((post) => post.language === locale);

  return tags.map((tagInfo) => {
    const matchingPosts = localizedPosts.filter((post) =>
      post.tags?.some((t) => slugifyTag(t) === tagInfo.slug)
    );
    return {
      params: { tag: tagInfo.slug },
      props: {
        tag: tagInfo.name,
        posts: matchingPosts,
      },
    };
  });
}
