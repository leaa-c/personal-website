# personal-website

My personal website and blog, built with [Astro](https://astro.build).

Live at: https://personal-website-plum-eta-82.vercel.app/

## Writing a blog post

Add a Markdown file to `src/content/blog/`, e.g. `src/content/blog/my-first-post.md`:

```markdown
---
title: 'My first post'
description: 'A short summary shown in the post list'
pubDate: 'Nov 27 2026'
---

Write the post here using **Markdown**.
```

Commit and push to `main`, and Vercel rebuilds and publishes the site in about a minute.

## Running it locally

```bash
npm install
npm run dev
```

Then open http://localhost:4321/

## Project layout

- `src/content/blog/` – blog posts (Markdown / MDX)
- `src/pages/` – pages such as Home (`index.astro`) and About (`about.astro`)
- `src/consts.ts` – site title and description
- `public/` – static files (favicon, images) served as-is

## Hosting

The site is hosted on [Vercel](https://vercel.com), which builds and publishes every push to `main`.

## Using a custom domain later

1. Add the domain to the project in the Vercel dashboard (Settings → Domains) and follow its DNS instructions.
2. In `astro.config.mjs`, set `site` to `https://yourdomain.com`.
