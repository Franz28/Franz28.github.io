# franz28.github.io

Source for the personal research website of Franz Mayr, PhD — <https://franz28.github.io>.

Built with [Astro](https://astro.build) (static output), TypeScript (strictest) and
[Tailwind CSS](https://tailwindcss.com) v4. Deployed to GitHub Pages with GitHub Actions.
No backend, no database; the only client-side JavaScript is the color-theme toggle.

## Requirements

- Node.js 24 (see `.nvmrc`; Astro requires ≥ 22.23.4)
- npm

## Local development

```bash
npm install        # install dependencies
npm run dev        # dev server at http://localhost:4321
npm run check      # type-check .astro and .ts files (astro check)
npm run build      # production build into dist/
npm run preview    # serve the production build locally
```

## Project structure

```text
.github/workflows/deploy.yml   CI: type-check, build and deploy to GitHub Pages
public/                        Static files copied as-is (favicon, future OG image, CV PDF)
src/
  components/                  Reusable UI (BaseHead, Header, Footer, Section, …)
  content/                     Site content, one Markdown file per entry
    research/                  Research areas
    publications/              Publications
    projects/                  Projects
    news/                      News items
  content.config.ts            Content collection schemas (validated at build time)
  data/site.ts                 Site metadata, navigation and profile links
  layouts/BaseLayout.astro     Document shell: <head>, header, main, footer
  lib/                         Content queries and helpers
  pages/                       Routes (one file per page) and robots.txt
  styles/global.css            Design tokens and base styles
astro.config.mjs               Astro config (site URL, sitemap, Tailwind)
```

## Editing content

Content lives in `src/content/` and is validated against the schemas in
`src/content.config.ts`; the build fails with a clear message if a field is missing or
malformed (including references from publications to unknown research areas).

Markdown collections contain a `_template.md` describing their fields. Files whose name
starts with `_` are never published. To add an entry, copy the template to a new file
(e.g. `src/content/publications/2026-short-title.md`) and fill in the front matter.

| What                                              | Where                                 |
| ------------------------------------------------- | ------------------------------------- |
| Name, role, statement, site description           | `src/data/site.ts` → `site`           |
| Navigation                                        | `src/data/site.ts` → `navigation`     |
| Scholar / GitHub / LinkedIn links                 | `src/data/site.ts` → `profiles`       |
| Homepage biography                                | `src/content/profile/bio.md`          |
| Research directions (`principal: true` → homepage) | `src/content/research/*.md`          |
| Publications (`selected: true` → homepage)        | `src/content/publications/*.md`       |
| Funded projects and software                      | `src/content/projects/*.md`           |
| News (latest four on homepage)                    | `src/content/news/*.md`               |
| Distinctions (`highlight: true` → homepage)       | `src/content/distinctions.yaml`       |
| Academic service (`highlight: true` → homepage)   | `src/content/service.yaml`            |
| Courses and thesis supervision                    | `src/content/courses.yaml`, `supervision.yaml` |
| Experience, education, affiliations, visits       | `src/content/{experience,education,affiliations,visits}.yaml` |

Entries in the YAML files are listed by their numeric `sort` key, highest first; `period`
is the text displayed.

### Portrait

Add `src/assets/portrait.jpg` (or `.png`, `.webp`, `.avif`), ideally 4:5 and at least
528 px wide. It replaces the placeholder automatically and is optimized at build time.

## Design tokens

All tokens are defined in the `@theme` block of `src/styles/global.css` and exposed as
Tailwind utilities:

- **Color** — `paper`, `paper-raised`, `ink`, `ink-muted`, `ink-subtle`, `rule`, `accent`
  (e.g. `bg-paper`, `text-ink-muted`, `border-rule`). Each is declared once with
  `light-dark()`, so light and dark mode share the same class names. Tailwind's default
  palette is disabled to keep the palette restrained.
- **Typography** — `font-serif` (Source Serif 4, reading text and headings), `font-sans`
  (Inter, interface), `font-mono` (system monospace, metadata); type scale `text-2xs` …
  `text-4xl`. Fonts are self-hosted via Fontsource.
- **Layout** — `max-w-page` (page width), `max-w-measure` (comfortable line length),
  `px-gutter` and `py-section` (fluid spacing).

The theme follows the operating-system preference until the visitor uses the toggle; the
choice is stored in `localStorage`. Without JavaScript the site still follows the OS
preference.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which installs dependencies, runs
`astro check`, builds the site and publishes `dist/` to GitHub Pages. Pull requests run
the check and build only.

One-time repository setup:

1. On GitHub, open **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.

The site is served from the domain root (`https://franz28.github.io`), so no `base` path
is configured. The sitemap (`/sitemap-index.xml`) and `robots.txt` are generated at build
time from the `site` value in `astro.config.mjs`.

## Private material

Do not place CVs, drafts or other reference documents in `public/` or `src/` unless they
are meant to be published: everything in `public/` is deployed verbatim. Keep local
reference material in `reference/` or `private/`, which are git-ignored.
