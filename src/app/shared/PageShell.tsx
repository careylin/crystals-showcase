import type { ReactNode } from 'react'
import { SideNav } from '@careylin/crystals'
import styles from './PageShell.module.css'

interface PageShellProps {
  /** The side nav's accessible name. */
  navLabel: string
  /** The side nav's sections. */
  nav: ReactNode
  children: ReactNode
}

/** The frame every page shares: a sticky side nav beside a centered content column. */
export function PageShell({ navLabel, nav, children }: PageShellProps) {
  return (
    <div className={styles.page}>
      <SideNav className={styles.nav} aria-label={navLabel}>
        {nav}
      </SideNav>
      <main className={styles.main}>{children}</main>
    </div>
  )
}
