import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { games } from '../data/games';

export async function GET(context: APIContext) {
  const site = context.site ?? new URL('https://mohamedraslan.github.io');
  const base = site.href.replace(/\/$/, '');

  const projects = await getCollection('projects');

  const paths = [
    '/',
    '/projects/',
    '/games/',
    '/cv/',
    ...projects.map((project) => `/projects/${project.id}/`),
    ...games.map((game) => `/games/${game.slug}/`),
  ];

  const body = paths
    .map((path) => `  <url><loc>${base}${path}</loc></url>`)
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
