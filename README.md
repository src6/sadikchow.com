# sadikchow.com

Personal website built with Astro and Markdown, focused on:

- concise project write-ups with verifiable results
- a lightweight professional profile
- occasional technical notes

## Tech

- Astro
- TypeScript
- Markdown content collections

## Local development (pnpm)

```bash
pnpm install
pnpm dev
```

## Build

```bash
pnpm build
pnpm preview
```

## Content editing

- Add projects in `src/content/projects/*.md`
- Add posts in `src/content/notes/*.md` when ready to publish notes
- Resume is intentionally not published on this site
- Project and note URLs strip the `.md` extension from content filenames

If removed content still appears in local dev, clear Astro caches and restart:

```bash
rm -rf node_modules/.astro .astro dist
pnpm astro sync
pnpm dev
```

## Cloudflare Pages deployment

Create a new Pages project and connect the GitHub repository.

- Framework preset: `Astro`
- Build command: `pnpm build`
- Build output directory: `dist`
- Install command: `pnpm install --frozen-lockfile`
- Root directory: `/` (default)

Set environment variable only if needed:

- `NODE_VERSION` to match your local Node LTS version.

After first successful deployment, map your custom domain in:

`Cloudflare Dashboard -> Workers & Pages -> your project -> Custom domains`

## Personalization checklist

- Update identity and links in `src/data/site.ts`
- Edit project content in `src/content/projects/`
- Add note entries in `src/content/notes/` when ready to publish
- Social preview image is `public/social-card.png` (source: `public/social-card.svg`)
