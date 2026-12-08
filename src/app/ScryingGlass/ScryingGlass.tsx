import { ArrowLeft } from 'lucide-react'
import { Heading, SideNavItem, SideNavSection, Text } from '@careylin/crystals'
import { PageShell } from '../shared/PageShell'
import { PAGES } from '../shared/pages'
import { useActiveSection } from '../shared/useActiveSection'
import { Pane } from './Pane'
import { PANES } from './panes'
import styles from './ScryingGlass.module.css'

const PANE_IDS = PANES.map((pane) => pane.id)

/** A page of curated panes, each with its own theme, size and variant (or tone) dials. */
export function ScryingGlass() {
  const activePane = useActiveSection(PANE_IDS)

  return (
    <PageShell
      navLabel="Scrying Glass"
      nav={
        <>
          <SideNavSection title="Catalog">
            <SideNavItem href={PAGES.catalog} icon={<ArrowLeft />}>
              All components
            </SideNavItem>
          </SideNavSection>
          <SideNavSection title="Panes">
            {PANES.map(({ id, name }) => (
              <SideNavItem key={id} href={`#${id}`} current={activePane === id}>
                {name}
              </SideNavItem>
            ))}
          </SideNavSection>
        </>
      }
    >
      <header className={styles.intro}>
        <Text as="p" catalog>
          <a href={PAGES.catalog}>Catalog</a> / Apparatus No. 001
        </Text>
        <Heading as="h1" size={800} family="display">
          The Scrying Glass
        </Heading>
        <Text as="p" size={300} family="serif">
          Each pane holds a few specimens behind glass. Turn its dials to see them in another light, at another size, or
          all in one variant or tone.
        </Text>
      </header>

      {PANES.map((pane, index) => (
        <Pane key={pane.id} pane={pane} number={index + 1} />
      ))}
    </PageShell>
  )
}
