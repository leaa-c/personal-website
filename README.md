# personal-website

My personal website and blog, built with [Astro](https://astro.build).

Live at: https://personal-website-plum-eta-82.vercel.app/

## Site sections

| Section | Page | Add an entry by creating a file in |
| --- | --- | --- |
| Projects | `/projects` | `src/content/projects/` |
| Experience | `/experience` | `src/content/experience/` |
| About me | `/about` | edit `src/pages/about.astro` |
| Hobbies | `/hobbies` | `src/content/hobbies/<hobby>/` (e.g. `blog/`, `cooking/`, `songs/`) |

Each folder has an `example-*.md` file showing which fields to fill in. Copy it, rename it, and edit it.

**Drafts:** put `draft: true` in an entry's front matter to keep it off the live site. Drafts still
show when you run `npm run dev`, so you can preview them. The example files are drafts.

**Adding a hobby:** add it to the list in `src/hobbies.ts` (name, emoji, description), then create
a folder with the same `slug` in `src/content/hobbies/`.

### Writing a blog post

Add a Markdown file to `src/content/hobbies/blog/`, e.g. `my-first-post.md`:

```markdown
---
title: 'My first post'
description: 'A short summary shown in the post list'
pubDate: '2026-11-27'
---

Write the post here using **Markdown**.
```

Commit and push to `main`, and Vercel rebuilds and publishes the site in about a minute.

## Look and feel (winter theme)

- Colors live at the top of `src/styles/global.css` (`--slate`, `--accent`, `--accent-soft`, ...).
- Fonts: **Fraunces** for your name and page titles, **Atkinson Hyperlegible** for everything else (set in `astro.config.mjs`).
- **Your own background painting:** save it as `public/images/winter-bg.jpg`, then uncomment the `url('/images/winter-bg.jpg')` line in the `html { ... }` block of `src/styles/global.css`.
- **Snow leopard:** save it as `public/images/snow-leopard.png` (transparent background works best) and set `SHOW_LEOPARD = true` in `src/components/Decorations.astro`.
- The snowflake and snow leopard only show on wide screens, in the margins beside the content.

## Running it locally

```bash
npm install
npm run dev
```

Then open http://localhost:4321/

## Project layout

- `src/content/` – projects, experience and hobby entries (Markdown / MDX)
- `src/hobbies.ts` – the list of hobbies shown on the Hobbies page
- `src/pages/` – pages such as Home (`index.astro`) and About (`about.astro`)
- `src/consts.ts` – site title and description
- `public/` – static files (favicon, images) served as-is

## Hosting

The site is hosted on [Vercel](https://vercel.com), which builds and publishes every push to `main`.

## Using a custom domain later

1. Add the domain to the project in the Vercel dashboard (Settings → Domains) and follow its DNS instructions.
2. In `astro.config.mjs`, set `site` to `https://yourdomain.com`.
