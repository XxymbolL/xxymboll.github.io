# portfolio and blog

A single repo powers the landing page, lab notebook, and CTF writeups. Most of
the recent stories focus on blockchain bridges and rollups, but the structure
works for any category. Everything is pure MDX, rendered by Next.js + Fumadocs,
then exported to static HTML and deployed to GitHub Pages.

## Requirements

- Node.js 20 (see `.nvmrc`) – enables Next.js 16 and the MDX build tooling.
- npm 10+ (ships with Node 20)

## Run locally

```bash
npm install
npm run dev
```

Visit http://localhost:3000 to see the landing page, or `/docs` for the writing
workspace.

### Useful scripts

| Command              | Purpose                                        |
| -------------------- | ---------------------------------------------- |
| `npm run dev`        | Start the dev server with hot reload           |
| `npm run lint`       | ESLint using Next.js config                    |
| `npm run build`      | Static export into `out/` (used by deployment) |
| `npm run postinstall`| Regenerate `.source` after editing MDX files   |

## Content model

All writing lives in `content/docs`. The schema is defined in
`source.config.ts` so every MDX file shares consistent frontmatter.

```
content/docs/
├── index.mdx          # Welcome page
├── blog/
│   ├── index.mdx      # Blog landing page
│   ├── *.mdx          # Long-form lab notes
└── ctf/
    ├── index.mdx
    └── *.mdx          # CTF writeups
```

Frontmatter fields used across the site:

```yaml
---
title: Merkle Mayhem
description: Forging bridge proofs by abusing the queue contract.
type: ctf
publishedAt: '2025-09-14'
readingTime: '8 min'
difficulty: medium
tags:
  - bridge
  - merkle
---
```

Every time you add or rename an MDX file, run `npm run postinstall` so
`fumadocs-mdx` regenerates the `.source` cache that Next.js reads during the
build.

## Customising the landing page

- Hero + metrics live in `app/(home)/page.tsx`. It already pulls the latest blog
  posts and CTF writeups via `source.getPages()`.
- Navigation, theme toggles, and social links are controlled from
  `lib/layout.shared.tsx`.
- Update the featured project cards in `app/(home)/page.tsx` to point at real
  repos or MDX pages.

## Deployment (GitHub Pages)

The project uses static export mode (`next.config.mjs`) so `npm run build`
produces an `out/` directory that GitHub Pages can host.

1. Make sure your repository has GitHub Pages configured to use **GitHub
   Actions** as the source.
2. Push to `main`. The workflow defined in `.github/workflows/deploy.yml` will:
   - install Node 20
   - run `npm install` and `npm run build`
   - upload the `out/` folder as a Pages artifact
   - publish it via `actions/deploy-pages`
3. The action automatically sets `NEXT_PUBLIC_BASE_PATH` so the static site works
   when served from `https://<username>.github.io/<repo>/`.

To test the production build locally:

```bash
NEXT_PUBLIC_BASE_PATH=/myBlog npm run build
npx serve out
```

## Writing flow

1. Create a new MDX file under `content/docs/blog` or `content/docs/ctf`.
2. Update the frontmatter (especially `type`, `publishedAt`, and tags).
3. Run `npm run postinstall` to refresh `.source`.
4. Commit the MDX file — the landing page and docs navigation will update
   automatically on the next deploy.
