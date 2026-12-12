# Mohamed Raslan — personal site

Static site built with Astro (static output, strict TypeScript), Tailwind CSS v4 via
`@tailwindcss/vite`, Motion for spring physics, pointer parallax and staggered reveals, and Astro
Content Collections with glob loaders and zod for the blog and the project case studies.

Live at <https://mohamedraslan.github.io/>. Every push to `main` deploys it; pull requests build it
without deploying.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview  # serve dist/
```

Node 22.23.4+ (Astro 7's engine floor).

## Structure

```
src/
  components/      Header, Footer, CompanionStage, CompanionGuide, ProjectCard, PostCard
  content/
    blog/          Markdown posts (3 drafts, marked sample: true)
    projects/      5 case studies
  content.config.ts  glob loaders + zod schemas
  data/cv.ts       every CV fact on the site
  layouts/         BaseLayout: SEO, OpenGraph, theme + reduce-motion bootstrap
  pages/           /, /cv, /games, /games/[slug], /projects/[slug], /404, /rss.xml, /sitemap.xml
  pages/_parked/   blog index, blog post, lab and the project index: kept, not routed
  scripts/         site.ts (theme, reduce motion, reveals, copy buttons, TOC spy)
  styles/          global.css (tokens, components, print stylesheet)
public/assets/     the logo, four companion sprites, the OG card, five project icons
.github/workflows/deploy.yml   withastro/action + actions/deploy-pages
```

## The asset contract

Six PNGs in `public/assets/` (the logo, four companion sprites and the social card) and five SVGs in
`public/assets/icons/`, referenced by exact filename. Replace a file and keep the name, and it
appears with no code change. All of them are the real artwork.

See `public/assets/README.md` for the filenames, retina sizes, display boxes and pivots.

## The CV

`src/data/cv.ts` is the only source of CV content. Roles carry `showOrganisation`; set it to `false`
on a role and the employer name disappears from that role's meta line without moving the layout.
Recommendations are in the data and are not rendered on the page.

## What is generated at build time

- `/rss.xml` from the blog collection (`@astrojs/rss`)
- `/sitemap.xml` from the page list and both collections
- OpenGraph and Twitter tags on every page, with `public/assets/og-default.png` as the card

## Accessibility notes

- `prefers-reduced-motion` is honoured on load. There is no in-page toggle; the site follows the
  OS setting.
- With motion reduced, the companion stage keeps every state change (idle, scan, defect, verified)
  but stops the loops, the parallax and the auto-cycle. Clicking the stage, or pressing Enter or
  Space on it, still steps through the states.
- The stage is keyboard reachable and announced as a button.
- Focus rings are visible on every interactive element; the mobile drawer is a real disclosure
  button with `aria-expanded`.

## Deployment

Deployed by GitHub Actions: `.github/workflows/deploy.yml` builds the site with `withastro/action` and
publishes it with `actions/deploy-pages` on every push to `main`. Pages serves from the Actions
workflow, not from a branch, so the built output is not stored in the repository. The site is
configured with `site: 'https://mohamedraslan.github.io'`.
