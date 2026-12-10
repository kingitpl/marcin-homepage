import type { GetStaticPaths } from 'astro';
import { formatArchivePost, getArchiveEntries, getArchivePosts } from './archive_data';
import { buildGraph } from './relations';
import { getAllTags, slugifyTag } from './tags';

export const getArticlePaths = (async () => {
  const entries = await getArchiveEntries();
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
        cites: (node?.cites ?? []).map(reference),
        citedBy: (citedBy.get(archive.id) ?? []).map(reference),
      },
    };
  });
}) satisfies GetStaticPaths;

export async function getTagPaths() {
  const posts = await getArchivePosts();
  const tags = getAllTags(posts);

  return tags.map((tagInfo) => {
    const matchingPosts = posts.filter((post) =>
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
