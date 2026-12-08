import type { ComponentType } from 'react'
import { showcaseId } from '../../showcases/kit/id'

const modules = import.meta.glob<{ default: ComponentType }>('../../showcases/*.showcase.tsx', { eager: true })

export interface ShowcaseEntry {
  /** From the file name: `Badge.showcase.tsx` is "Badge". Must match the `name` its `Specimen` is given. */
  name: string
  /** The section's anchor id, which the side nav links to. */
  id: string
  Component: ComponentType
}

/**
 * Every `<Name>.showcase.tsx` in `src/showcases/`, sorted by name. Adding a
 * showcase file is all it takes to add it to the page and the side nav.
 *
 * Eager, so all the sections exist for anchor links and the scroll spy. Switch
 * to lazy imports if the page gets slow to load.
 */
export const SHOWCASES: readonly ShowcaseEntry[] = Object.entries(modules)
  .map(([path, module]) => {
    const name = path.split('/').pop()!.replace('.showcase.tsx', '')
    return { name, id: showcaseId(name), Component: module.default }
  })
  .sort((a, b) => a.name.localeCompare(b.name))
