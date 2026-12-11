import { getCollection, type CollectionEntry } from 'astro:content';

export type ProjectEntry = CollectionEntry<'projects'>;

export async function getPublishedProjects(): Promise<ProjectEntry[]> {
  const entries = await getCollection('projects', ({ data }) => data.published === true);

  return entries.sort((a, b) => {
    const orderDiff = (a.data.order ?? 999) - (b.data.order ?? 999);
    if (orderDiff !== 0) {
      return orderDiff;
    }
    return b.data.publishedAt.getTime() - a.data.publishedAt.getTime();
  });
}

export async function hasPublishedProjects(): Promise<boolean> {
  const projects = await getPublishedProjects();
  return projects.length > 0;
}
