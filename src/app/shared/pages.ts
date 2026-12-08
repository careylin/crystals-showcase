/** The site's pages, for links between them. Each has its own HTML entry; see vite.config.ts. */
export const PAGES = {
  catalog: import.meta.env.BASE_URL,
  scryingGlass: `${import.meta.env.BASE_URL}scrying-glass/`,
} as const
