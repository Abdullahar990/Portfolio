import type { MetadataRoute } from 'next';
import { projectsData } from '@/data/projects';
import { isIndexable, publicUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isIndexable) return [];
  const paths = ['/', '/notebooks', ...projectsData.map((project) => `/projects/${project.slug}`)];
  return paths.map((path) => ({ url: publicUrl(path)! }));
}
