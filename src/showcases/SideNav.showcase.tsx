import { Briefcase, Calendar, Layers, PanelLeft, Palette, Plus, Search, Shapes } from 'lucide-react'
import { useState } from 'react'
import { Demo, Row, Specimen } from './kit'
import {
  Badge,
  Heading,
  IconButton,
  SideNav,
  SideNavItem,
  SideNavSection,
  SIZES,
  TabBar,
  Text,
} from '@careylin/crystals'

const NAV_ITEMS = [
  { value: 'projects', label: 'Projects', icon: <Layers /> },
  { value: 'meetings', label: 'Meetings', icon: <Calendar /> },
  { value: 'artifacts', label: 'Artifacts', icon: <Shapes /> },
  { value: 'design', label: 'Design', icon: <Palette /> },
  { value: 'customize', label: 'Customize', icon: <Briefcase /> },
]

const PROJECT_TABS = [
  { value: 'yours', label: 'Your projects' },
  { value: 'organization', label: 'Organization' },
  { value: 'shared', label: 'Shared with you' },
  { value: 'archived', label: 'Archived', disabled: true },
] as const

const PINNED = ['Trail map tokens', 'Spring palette']

const CHATS = [
  'Explore trailheads near Squamish',
  'Tab bar and side navigation',
  'Dark mode slate ramp',
  'A chat title long enough to be cut off with an ellipsis',
]

const addAction = (
  <IconButton size="xs" variant="ghost" aria-label="Add">
    <Plus />
  </IconButton>
)

export default function SideNavShowcase() {
  const [collapsed, setCollapsed] = useState(false)
  const [current, setCurrent] = useState('projects')

  return (
    <Specimen
      eyebrow="No. 019 · Controls / Navigation / Rounded"
      name="SideNav"
      binomial="Sidenavia columnaris"
      note="Items are links or buttons. The current item is filled, and its action (the +) shows on hover, focus, or while current. Sections can collapse. It has no fill or border, so it takes on the surface it sits on."
    >
      <Demo title="Sizes" note="The size sets every item and section heading inside. The first item is current.">
        <Row>
          {SIZES.map((size) => (
            <SideNav key={size} size={size} aria-label={`Size ${size}`}>
              <SideNavItem icon={<Layers />} current>
                {size}
              </SideNavItem>
              <SideNavItem icon={<Calendar />}>Second</SideNavItem>
              <SideNavSection title="Section">
                <SideNavItem icon={<Shapes />}>Third</SideNavItem>
              </SideNavSection>
            </SideNav>
          ))}
        </Row>
      </Demo>

      <Demo
        title="Options"
        note="Each one alone, at md. Items first, then sections, then the collapsed rail. Hover or tab to an item to see its action."
      >
        <Row>
          <SideNav size="md" aria-label="Item options">
            <SideNavItem icon={<Layers />}>Leading icon</SideNavItem>
            <SideNavItem>No icon</SideNavItem>
            <SideNavItem icon={<Layers />} current>
              Current
            </SideNavItem>
            <SideNavItem icon={<Layers />} trailing={<Badge tone="muted">Beta</Badge>}>
              Trailing
            </SideNavItem>
            <SideNavItem icon={<Layers />} action={addAction}>
              Action
            </SideNavItem>
            <SideNavItem icon={<Layers />} href="#" onClick={(event) => event.preventDefault()}>
              Link
            </SideNavItem>
            <SideNavItem icon={<Layers />} disabled>
              Disabled
            </SideNavItem>
          </SideNav>
          <SideNav size="md" aria-label="Section options">
            <SideNavSection title="Section">
              <SideNavItem>Plain heading</SideNavItem>
            </SideNavSection>
            <SideNavSection title="Collapsible" collapsible>
              <SideNavItem>Open</SideNavItem>
            </SideNavSection>
            <SideNavSection title="Collapsed section" collapsible defaultOpen={false}>
              <SideNavItem>Closed</SideNavItem>
            </SideNavSection>
          </SideNav>
          <SideNav size="md" aria-label="Collapsed rail" collapsed>
            <SideNavItem icon={<Layers />}>Projects</SideNavItem>
            <SideNavItem icon={<Calendar />}>Meetings</SideNavItem>
            <SideNavItem icon={<Shapes />}>Artifacts</SideNavItem>
          </SideNav>
        </Row>
      </Demo>

      <Demo
        title="Combinations"
        note="A collapsed rail hides section headings, trailing elements and actions, and shows each label as a tooltip."
      >
        <Row>
          <SideNav size="md" aria-label="Current with trailing and action">
            <SideNavItem
              icon={<Layers />}
              current
              trailing={<Badge tone="muted">Beta</Badge>}
              action={addAction}
            >
              Current, trailing, action
            </SideNavItem>
            <SideNavItem icon={<Layers />} trailing={<Badge tone="muted">Beta</Badge>} disabled>
              Disabled with trailing
            </SideNavItem>
            <SideNavItem icon={<Layers />} trailing={<Badge tone="muted">Beta</Badge>} action={addAction}>
              A label long enough to be cut off with an ellipsis
            </SideNavItem>
          </SideNav>
          <SideNav size="md" aria-label="Collapsed rail with extras" collapsed>
            <SideNavItem icon={<Layers />} current action={addAction}>
              Current with action
            </SideNavItem>
            <SideNavItem icon={<Calendar />} trailing={<Badge tone="muted">Beta</Badge>}>
              Trailing
            </SideNavItem>
            <SideNavItem icon={<Shapes />} disabled>
              Disabled
            </SideNavItem>
            <SideNavSection title="Section">
              <SideNavItem>Hidden</SideNavItem>
            </SideNavSection>
          </SideNav>
        </Row>
      </Demo>

      <Demo
        title="In context"
        note="An app shell. The panel button collapses the whole nav to an icon rail with tooltips, and the items change the current page."
      >
        <div className="showcase-app">
          <SideNav size="md" collapsed={collapsed} aria-label="Main">
            <div className="showcase-app-header">
              {!collapsed && (
                <Text className="showcase-app-title" size={500} family="serif">
                  Crystals
                </Text>
              )}
              <IconButton
                size="md"
                variant="ghost"
                aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                onClick={() => setCollapsed((value) => !value)}
              >
                <PanelLeft />
              </IconButton>
            </div>
            <SideNavItem icon={<Plus />}>New</SideNavItem>
            <SideNavItem icon={<Search />}>Search</SideNavItem>
            {NAV_ITEMS.map((item) => (
              <SideNavItem
                key={item.value}
                icon={item.icon}
                current={current === item.value}
                onClick={() => setCurrent(item.value)}
                trailing={item.value === 'meetings' ? <Badge tone="muted">Beta</Badge> : undefined}
                action={
                  item.value === 'projects' ? (
                    <IconButton size="xs" variant="ghost" aria-label="New project">
                      <Plus />
                    </IconButton>
                  ) : undefined
                }
              >
                {item.label}
              </SideNavItem>
            ))}
            <SideNavSection title="Pinned" collapsible defaultOpen={false}>
              {PINNED.map((chat) => (
                <SideNavItem key={chat} href="#" onClick={(event) => event.preventDefault()}>
                  {chat}
                </SideNavItem>
              ))}
            </SideNavSection>
            <SideNavSection title="Chats" collapsible>
              {CHATS.map((chat) => (
                <SideNavItem key={chat} href="#" onClick={(event) => event.preventDefault()}>
                  {chat}
                </SideNavItem>
              ))}
            </SideNavSection>
          </SideNav>
          <div className="showcase-app-main">
            <Heading as="h3" size={600}>
              {NAV_ITEMS.find((item) => item.value === current)?.label}
            </Heading>
            <TabBar size="md" variant="tertiary" items={PROJECT_TABS} defaultValue="yours" aria-label="Project filter" />
          </div>
        </div>
      </Demo>
    </Specimen>
  )
}
