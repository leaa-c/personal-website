# personal-website

My personal website and blog, built with [Astro](https://astro.build).

Live at: https://leaa-c.github.io/personal-website/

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

Commit and push to `main`, and GitHub Actions rebuilds and publishes the site in a minute or two.

## Running it locally

```bash
npm install
npm run dev
```

Then open http://localhost:4321/personal-website/

## Project layout

- `src/content/blog/` – blog posts (Markdown / MDX)
- `src/pages/` – pages such as Home (`index.astro`) and About (`about.astro`)
- `src/consts.ts` – site title and description
- `public/` – static files (favicon, images) served as-is
- `.github/workflows/deploy.yml` – publishes to GitHub Pages on every push to `main`

## Using a custom domain later

1. Buy the domain and add GitHub Pages DNS records at your registrar.
2. In `astro.config.mjs`, set `site` to `https://yourdomain.com` and `base` to `'/'`.
3. Add `public/CNAME` containing just `yourdomain.com`.
4. In the repo's Settings → Pages, enter the custom domain and enable HTTPS.
