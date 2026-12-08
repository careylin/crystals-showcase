# crystals-showcase

The living style guide for Crystals, a personal React design system, published at https://careylin.github.io/crystals-showcase/. It runs on the released `@careylin/crystals` package.

## Pages

- **Catalog** (`/`): every component's showcase, with a side nav.
- **Scrying Glass** (`/scrying-glass/`): curated panes of components, each with its own theme, size and variant (or tone) dials.

## Layout

```
index.html                  Catalog entry
scrying-glass/index.html    Scrying Glass entry
src/
  app/
    Catalog/                the Catalog page; registry.ts finds the showcases
    ScryingGlass/           the Scrying Glass page; Pane.tsx holds the dials
      panes/                one file per pane, listed in order in index.ts
    shared/                 used by both pages: setup (CSS, theme), page.css,
                            PageShell (side nav + column), page URLs, scroll spy
  showcases/
    <Name>.showcase.tsx     one per component, found by file name
    kit/                    Specimen, Demo, Row, Column and their CSS
```

To add a component's showcase, add `src/showcases/<Name>.showcase.tsx`. To add a pane, add a file in `src/app/ScryingGlass/panes/` and list it in `panes/index.ts`. To add a page, add `<page>/index.html`, list it in `vite.config.ts` and `src/app/shared/pages.ts`, and give it a folder in `src/app/`.

## Scripts

- `npm run dev`: the site on the installed package.
- `npm run dev:local`: the site on the crystals source in `../crystals` (or `CRYSTALS_DIR`), to try unreleased changes. Types still come from the installed package.
- `npm run build`: type-checks and builds to `dist/`. Pushing to `main` deploys it to GitHub Pages.
