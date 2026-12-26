# ismailvali

Ismail Vali's personal website: one static page (client work). Built with Next.js (App Router), React, TypeScript and Tailwind CSS.

- `src/app/`: the page, its layout and metadata.
- `src/components/sections/`: one component per section of the page.
- `src/data/`: the lists shown on the page (media, press). Most content changes happen here.
- `public/`: images, logos, `sitemap.xml` and `robots.txt`.

Any agent may be used on this repo.

## Check command

```sh
npm ci          # once, to install packages
npm run check   # lint, typecheck, then a production build
```

`npm run check` must pass before a change is done. It runs `npm run lint` (ESLint), `npm run typecheck` (`tsc --noEmit`) and `npm run build` (`next build`). Lint warnings don't fail it; errors do.

There are no automated tests: the site is a single static page, and the build proves it still renders.

## File names for new records

Records HQ writes into this repo (docs, ADRs, notes) start their file name with a time-based ID: the UTC time the record was made, then four random lowercase letters or digits, for example `20261226-1432-k3f9-image-sizes.md`. IDs sort by age, and two agents or branches won't pick the same one. Existing files keep their names.
