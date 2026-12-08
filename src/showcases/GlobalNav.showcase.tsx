import { Bell, Compass, Map, Mountain, Search, Trees } from 'lucide-react'
import { useState, type ComponentProps, type ReactNode } from 'react'
import { Demo, Specimen } from './kit'
import {
  Button,
  Dropdown,
  GlobalNav,
  type GlobalNavLink,
  IconButton,
  Menu,
  MenuContent,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
  SegmentedControl,
  Text,
  TextInput,
  type Variant,
} from '@careylin/crystals'

const VARIANT_OPTIONS = ['base', 'tertiary'] as const satisfies readonly Variant[]

const PAGES = ['Parks', 'Trails', 'Guides', 'Map editor', 'SEO testing', 'Moderation', 'Alerts', 'Signage', 'Reports']

/** The links, with the one called `current` marked as the page showing. */
function links(current?: string): GlobalNavLink[] {
  return PAGES.map((label) => ({ value: label, label, href: '#', current: label === current }))
}

/** Stops the demo links from jumping the page, and reports the pick. */
function plainLink(props: ComponentProps<'a'>, onPick?: (value: string) => void, value?: string) {
  return (
    <a
      {...props}
      onClick={(event) => {
        props.onClick?.(event)
        event.preventDefault()
        if (value) onPick?.(value)
      }}
    />
  )
}

const logo = (
  <>
    <Mountain aria-hidden="true" />
    <Text size={500} family="serif">
      Crystals
    </Text>
  </>
)

const actions = (
  <>
    <IconButton size="md" variant="ghost" aria-label="Notifications">
      <Bell />
    </IconButton>
    <Button size="md" variant="base">
      Share
    </Button>
  </>
)

/** A bar in a frame, so its edges show, under a catalog label. */
function Bar({ label, resizable, children }: { label: string; resizable?: boolean; children: ReactNode }) {
  return (
    <div>
      <Text as="p" catalog>
        {label}
      </Text>
      <div className={resizable ? 'showcase-bar-frame showcase-resizable' : 'showcase-bar-frame'}>{children}</div>
    </div>
  )
}

function ProjectPicker() {
  const [project, setProject] = useState('Yosemite National Park')
  return (
    <Menu>
      <MenuTrigger>
        <Dropdown size="md" variant="ghost" icon={<Trees />}>
          {project}
        </Dropdown>
      </MenuTrigger>
      <MenuContent size="md">
        <MenuRadioGroup aria-label="Project" value={project} onValueChange={setProject}>
          <MenuRadioItem value="Yosemite National Park">Yosemite National Park</MenuRadioItem>
          <MenuRadioItem value="Zion National Park">Zion National Park</MenuRadioItem>
          <MenuRadioItem value="Acadia National Park">Acadia National Park</MenuRadioItem>
        </MenuRadioGroup>
      </MenuContent>
    </Menu>
  )
}

function ThemeToggle() {
  return (
    <SegmentedControl
      size="md"
      variant="tertiary"
      aria-label="Theme"
      defaultValue="light"
      options={[
        { value: 'light', label: 'Light' },
        { value: 'dark', label: 'Dark' },
      ]}
    />
  )
}

export default function GlobalNavShowcase() {
  const [current, setCurrent] = useState('Moderation')

  return (
    <Specimen
      eyebrow="No. 034 · Controls / Navigation / Tabular"
      name="GlobalNav"
      binomial="Globalnavia horizontalis"
      note="A 64px bar with four zones, all optional: start, links, center and end. There's no size prop, since everything in it is md. It has no fill, so it takes on the surface behind it. Links that don't fit move into a More menu."
    >
      <Demo
        title="Variants"
        note="How the current link shows: an underline on the bar's bottom edge, or a pill. The first link is current."
      >
        {VARIANT_OPTIONS.map((variant) => (
          <Bar key={variant} label={variant}>
            <GlobalNav
              variant={variant}
              start={logo}
              links={links('Parks').slice(0, 5)}
              renderLink={(props) => plainLink(props)}
              end={actions}
            />
          </Bar>
        ))}
      </Demo>

      <Demo title="Options" note="Each zone alone, at base. Links are plain anchors; a render function swaps in a router's link.">
        <Bar label="Start">
          <GlobalNav start={logo} />
        </Bar>
        <Bar label="Start, as a picker">
          <GlobalNav start={<ProjectPicker />} />
        </Bar>
        <Bar label="Links">
          <GlobalNav links={links('Trails').slice(0, 5)} renderLink={(props) => plainLink(props)} />
        </Bar>
        <Bar label="Link icons">
          <GlobalNav
            links={[
              { value: 'explore', label: 'Explore', href: '#', icon: <Compass />, current: true },
              { value: 'maps', label: 'Maps', href: '#', icon: <Map /> },
              { value: 'parks', label: 'Parks', href: '#', icon: <Trees /> },
            ]}
            renderLink={(props) => plainLink(props)}
          />
        </Bar>
        <Bar label="Disabled link">
          <GlobalNav
            links={[
              { value: 'parks', label: 'Parks', href: '#', current: true },
              { value: 'trails', label: 'Trails', href: '#' },
              { value: 'guides', label: 'Guides', href: '#', disabled: true },
            ]}
            renderLink={(props) => plainLink(props)}
          />
        </Bar>
        <Bar label="Center, on its own">
          <GlobalNav
            center={<TextInput size="md" variant="tertiary" placeholder="Search" aria-label="Search" />}
          />
        </Bar>
        <Bar label="End">
          <GlobalNav end={actions} />
        </Bar>
      </Demo>

      <Demo
        title="Combinations"
        note="Beside links, the center slot keeps its own width, so the search field is given one. Links give up room before it does."
      >
        <Bar label="Start, links, end">
          <GlobalNav
            start={<ProjectPicker />}
            links={links('Guides').slice(0, 5)}
            renderLink={(props) => plainLink(props)}
            end={
              <>
                <ThemeToggle />
                {actions}
              </>
            }
          />
        </Bar>
        <Bar label="Start, center, end">
          <GlobalNav
            start={logo}
            center={<TextInput size="md" variant="tertiary" placeholder="Search" aria-label="Search" />}
            end={<Search aria-hidden="true" />}
          />
        </Bar>
        <Bar label="Links, center">
          <GlobalNav
            start={logo}
            links={links('Parks').slice(0, 3)}
            renderLink={(props) => plainLink(props)}
            center={
              <div className="showcase-nav-search">
                <TextInput size="md" variant="tertiary" placeholder="Search" aria-label="Search" />
              </div>
            }
            end={actions}
          />
        </Bar>
      </Demo>

      <Demo
        title="In context"
        note="Drag the lower-right corner of the frame to narrow it. Links that don't fit move into More, last first, and the bar never wraps. Pick a link, then narrow the frame until it moves into More: the menu takes the current style."
      >
        {VARIANT_OPTIONS.map((variant) => (
          <Bar key={variant} label={variant} resizable>
            <GlobalNav
              variant={variant}
              start={logo}
              links={links(current)}
              renderLink={(props, link) => plainLink(props, setCurrent, link.value)}
              end={actions}
            />
          </Bar>
        ))}
      </Demo>
    </Specimen>
  )
}
