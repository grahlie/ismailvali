# ismailvali

Ismail Vali's personal website: one static page. Built with Next.js (App Router), React, TypeScript and Tailwind CSS.

- `src/app/`: the page, its layout and metadata.
- `src/components/sections/`: one component per section of the page; `ui/` and `icons/` hold the small shared parts.
- `src/data/`: the lists shown on the page (media, press), typed by `src/types/`. Most content changes happen here.
- `src/lib/`: small helpers.
- `public/`: images, logos, `sitemap.xml` and `robots.txt`.

Code is grouped by layer (components, data, types), not by feature: the site is too small to need more.

Any AI coding agent may work on this repo.

## Check command

```sh
npm ci          # once, to install packages
npm run check   # lint, typecheck, then a production build
```

`npm run check` must pass before a change is done. It runs `npm run lint` (ESLint), `npm run typecheck` (`tsc --noEmit`) and `npm run build` (`next build`). Lint warnings don't fail it; errors do. The build downloads Google Fonts, so it needs a network connection.

There are no automated tests: the site is a single static page, and the build proves it still renders.

## File names for new records

A record is a file written once about one moment, such as an ADR or a note. An agent that adds one starts its file name with a time-based ID: `YYYYMMDD-HHMM` in UTC, a dash, then four random characters (lowercase letters or digits), for example `20261226-1432-k3f9-image-sizes.md`. IDs sort by age, and two agents or branches won't pick the same one. Docs that are kept up to date (such as a README) keep plain names, and existing files keep their names.
