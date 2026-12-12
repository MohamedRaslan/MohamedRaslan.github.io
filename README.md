# Mohamed Raslan — personal site

Static site built with Astro (static output, strict TypeScript), Tailwind CSS v4 via
`@tailwindcss/vite`, Motion for spring physics, pointer parallax and staggered reveals, and Astro
Content Collections with glob loaders and zod for the blog and the project case studies.

Nothing is deployed from this folder yet. No repository, no push, no publish.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview  # serve dist/
```

Node 20+.

## Structure

```
src/
  components/      Header, Footer, CompanionStage, ProjectCard, PostCard
  content/
    blog/          Markdown posts (3 starter drafts, marked sample: true)
    projects/      4 case studies
  content.config.ts  glob loaders + zod schemas
  data/cv.ts       every CV fact on the site
  layouts/         BaseLayout: SEO, OpenGraph, theme + reduce-motion bootstrap
  pages/           /, /projects, /projects/[slug], /blog, /blog/[slug], /cv, /lab, /404,
                   /rss.xml, /sitemap.xml
  scripts/         site.ts (theme, reduce motion, reveals, copy buttons, TOC spy)
  styles/          global.css (tokens, components, print stylesheet)
public/assets/     the six companion images, four project icons, the OG card
.github/workflows/deploy.yml   withastro/action + actions/deploy-pages
```

## The asset contract

Six PNGs in `public/assets/` and four SVGs in `public/assets/icons/`, referenced by exact filename.
Drop the real files in with the same names and they appear with no code change. The six PNGs are
currently **grey placeholder cards** carrying their own filename and pixel size; the four icons are
the real ones.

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

- `prefers-reduced-motion` is honoured on load, and the header's Reduce Motion toggle overrides it.
- With motion reduced, the companion stage keeps every state change (idle, scan, defect, verified)
  but stops the loops, the parallax and the auto-cycle; clicking the card or the Simulate Bug Catch
  button still drives it.
- The stage is keyboard reachable (Enter or Space simulates a bug catch).
- Focus rings are visible on every interactive element; the mobile drawer is a real disclosure
  button with `aria-expanded`.

## Deployment

Deployed by GitHub Actions: `.github/workflows/deploy.yml` builds the site with `withastro/action` and
publishes it with `actions/deploy-pages` on every push to `main`. Pages serves from the Actions
workflow, not from a branch, so the built output is not stored in the repository. The site is
configured with `site: 'https://mohamedraslan.github.io'`.
