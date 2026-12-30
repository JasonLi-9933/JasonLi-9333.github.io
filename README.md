# jasonli-9333.github.io

Personal website of Jason (Haotian) Li — built with Next.js, statically
exported to GitHub Pages.

**Style:** "Plastic Love" — city pop minimalism. Warm cream background, pastel
sunset accents (coral, peach, soft teal), Swiss-clean layout with a touch of
Japanese 80s editorial design.

## Structure

- `/` — hero, explore tiles, about, contact
- `/projects` — open-source projects + skills
- `/work` — professional projects
- `/blog` — Markdown-powered blog

## Editing content

- **Projects, work, skills:** edit `data/projects.ts` (currently placeholders)
- **Card artwork:** drop an SVG into `public/art/` and set `art: "/art/<name>.svg"`
  on a project — it renders full-bleed at the top of the card. Keep art in the
  site palette (cream `#FAF5EC`/`#F6EEDF`, ink `#2B2B33`, coral `#FF7E6B`,
  peach `#FFC59E`, teal `#6FB7B7`); 480×270 viewBox recommended
- **Hero avatar:** `components/Avatar.tsx` (hand-drawn SVG cartoon)
- **Blog posts:** add Markdown files to `content/blog/` with `title`, `date`,
  and `summary` frontmatter
- **Bio / contact:** edit `app/page.tsx`

## Development

```bash
npm install
npm run dev     # local dev server
npm run build   # static export to ./out
```

## Deployment

Pushes to `master` trigger `.github/workflows/deploy.yml`, which builds the
site and deploys `./out` to GitHub Pages. In the repo settings, set
**Pages → Source** to **GitHub Actions** (one-time setup).
