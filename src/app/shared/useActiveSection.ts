import { useEffect, useState } from 'react'

/** How far from the top of the viewport (px) a section's top edge counts as "reached". */
const REACHED_OFFSET = 120

/**
 * The id of the section the reader is in: the last one whose top edge has
 * scrolled past the top of the viewport. At the very bottom of the page it's
 * the last id, since a short final section may never reach the top.
 */
export function useActiveSection(ids: readonly string[]): string | undefined {
  const [active, setActive] = useState<string | undefined>(ids[0])

  useEffect(() => {
    const update = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      let current = ids[0]
      for (const id of ids) {
        const element = document.getElementById(id)
        if (element && element.getBoundingClientRect().top <= REACHED_OFFSET) current = id
      }
      setActive(atBottom ? ids[ids.length - 1] : current)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [ids])

  return active
}
