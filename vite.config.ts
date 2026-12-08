import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, type Alias } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

const ROOT = import.meta.dirname

/**
 * `npm run dev:local` (mode `source`) runs the site on the crystals source in
 * ../crystals (or CRYSTALS_DIR) instead of the installed package, so unreleased
 * components and props show up, and edits there hot-reload here. Types still
 * come from the installed package, so `npm run build` can fail on a prop that
 * only exists in the source until crystals is released and updated here.
 */
function localCrystals(): { alias: Alias[]; allow: string[] } {
  const dir = resolve(process.env.CRYSTALS_DIR ?? resolve(ROOT, '../crystals'))
  const src = resolve(dir, 'src')
  if (!existsSync(resolve(src, 'index.ts'))) {
    throw new Error(`dev:local: no crystals source at ${dir}. Set CRYSTALS_DIR to its folder.`)
  }
  return {
    // Exact matches, so the bare import doesn't also catch the CSS subpaths.
    alias: [
      { find: /^@careylin\/crystals$/, replacement: resolve(src, 'index.ts') },
      // index.ts already imports the tokens and every component's CSS. This
      // is the file style.css starts with, so the import stays harmless.
      { find: /^@careylin\/crystals\/style\.css$/, replacement: resolve(src, 'tokens/index.css') },
      { find: /^@careylin\/crystals\/fonts\.css$/, replacement: resolve(src, 'assets/fonts/fonts.css') },
    ],
    allow: [ROOT, dir],
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const local = mode === 'source' ? localCrystals() : null

  return {
    // Served from https://careylin.github.io/crystals-showcase/, so emitted asset URLs
    // need the repo name prefixed. Must keep the repo's exact casing.
    base: '/crystals-showcase/',
    plugins: [
      react(),
      babel({ presets: [reactCompilerPreset()] })
    ],
    resolve: {
      alias: local?.alias ?? [],
      // The crystals source would otherwise load its own copy of React from
      // ../crystals/node_modules, and hooks break with two Reacts on the page.
      dedupe: ['react', 'react-dom'],
    },
    server: local ? { fs: { allow: local.allow } } : {},
    build: {
      // One HTML file per page. Each is served at its folder's URL, so the
      // Scrying Glass is /crystals-showcase/scrying-glass/.
      rolldownOptions: {
        input: {
          catalog: resolve(ROOT, 'index.html'),
          'scrying-glass': resolve(ROOT, 'scrying-glass/index.html'),
        },
      },
    },
  }
})
