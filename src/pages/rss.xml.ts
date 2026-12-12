import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';

export async function GET(context: APIContext) {
  const projects = (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);

  return rss({
    title: 'Mohamed Raslan — Projects',
    description:
      'Public test automation and CI projects by Mohamed Raslan, software test automation engineer.',
    site: context.site ?? 'https://mohamedraslan.github.io',
    items: projects.map((project) => ({
      title: project.data.title,
      description: project.data.summary,
      link: `/projects/${project.id}/`,
      categories: project.data.tags,
    })),
    customData: '<language>en</language>',
  });
}
