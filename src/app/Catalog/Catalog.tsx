import { Eye } from 'lucide-react'
import { Heading, SideNavItem, SideNavSection, Stack, ThemeToggle, Text } from '@careylin/crystals'
import { PageShell } from '../shared/PageShell'
import { PAGES } from '../shared/pages'
import { useActiveSection } from '../shared/useActiveSection'
import { SHOWCASES } from './registry'

const SHOWCASE_IDS = SHOWCASES.map((showcase) => showcase.id)

/** The living style guide: a side nav of components beside every showcase. */
export function Catalog() {
  const activeShowcase = useActiveSection(SHOWCASE_IDS)

  return (
    <PageShell
      navLabel="Components"
      nav={
        <>
          <SideNavSection title="Apparatus">
            <SideNavItem href={PAGES.scryingGlass} icon={<Eye />}>
              Scrying Glass
            </SideNavItem>
          </SideNavSection>
          <SideNavSection title="Components">
            {SHOWCASES.map(({ id, name }) => (
              <SideNavItem key={id} href={`#${id}`} current={activeShowcase === id}>
                {name}
              </SideNavItem>
            ))}
          </SideNavSection>
        </>
      }
    >
      <div className="showcase-row">
        <Heading as="h1" size={800} family="display">
          Crystals: Witchy Design System
        </Heading>
        <Text as="p" size={300} family="serif">
          Preview the wonders found within our crystals
        </Text>
        <ThemeToggle />
      </div>


      {/* MARK: Component showcases */}
      {/* Found by file name (src/showcases/<Name>.showcase.tsx) and sorted by name, so there's nothing to register. Sections that span several components are panes in the Scrying Glass. */}
      {SHOWCASES.map(({ id, Component }) => (
        <Component key={id} />
      ))}
    </PageShell>
  )
}
