import { ChartSpline, Heart, List, Map as MapIcon, Sparkles } from 'lucide-react'
import type { ReactNode } from 'react'
import { Demo, Specimen } from './kit'
import { Badge, SIZES, TabBar, type TabBarItem } from '@careylin/crystals'

const TABBAR_VARIANTS = ['base', 'tertiary'] as const

/** The selected first tab carries the caption; two plain tabs follow it. */
function tabs(first: Omit<TabBarItem<string>, 'value'>): TabBarItem<string>[] {
  return [
    { value: 'first', ...first },
    { value: 'second', label: 'Second' },
    { value: 'third', label: 'Third' },
  ]
}

const count = (n: number): ReactNode => (
  <Badge size="md" tone="info" dot={false}>
    {n}
  </Badge>
)

const OVERFLOW_TABS = [
  { value: 'photos', label: 'Photos' },
  { value: 'activities', label: 'Activities' },
  { value: 'maps', label: 'Maps', icon: <MapIcon /> },
  { value: 'lists', label: 'Lists', icon: <List /> },
  { value: 'favorites', label: 'Favorites', icon: <Heart /> },
  { value: 'statistics', label: 'Statistics', icon: <ChartSpline /> },
] as const

export default function TabBarShowcase() {
  return (
    <Specimen
      eyebrow="No. 012 · Controls / Navigation / Rounded"
      name="TabBar"
      binomial="Tabbaria navigans"
      note="Arrow keys, Home and End move between tabs and select as they go. When the tabs don't fit, the row scrolls and a chevron appears at the edge with more."
    >
      <Demo title="Sizes">
        {SIZES.map((size) => (
          <TabBar
            key={size}
            size={size}
            variant="base"
            items={tabs({ label: size })}
            defaultValue="first"
            aria-label={size}
          />
        ))}
      </Demo>

      <Demo title="Variants" note="Base is an underline on a full-width baseline. Tertiary is a filled pill with no baseline.">
        {TABBAR_VARIANTS.map((variant) => (
          <TabBar
            key={variant}
            size="md"
            variant={variant}
            items={tabs({ label: variant })}
            defaultValue="first"
            aria-label={variant}
          />
        ))}
      </Demo>

      <Demo title="Options" note="Each one alone, at md and base. Options are set per tab.">
        <TabBar
          size="md"
          variant="base"
          items={tabs({ label: 'Leading icon', icon: <Sparkles /> })}
          defaultValue="first"
          aria-label="Leading icon"
        />
        <TabBar
          size="md"
          variant="base"
          items={tabs({ label: 'Trailing badge', trailing: count(12) })}
          defaultValue="first"
          aria-label="Trailing badge"
        />
        <TabBar
          size="md"
          variant="base"
          items={[
            { value: 'first', label: 'First' },
            { value: 'disabled', label: 'Disabled', disabled: true },
            { value: 'third', label: 'Third' },
          ]}
          defaultValue="first"
          aria-label="Disabled"
        />
      </Demo>

      <Demo title="Combinations">
        <TabBar
          size="md"
          variant="base"
          items={tabs({ label: 'Icon and badge', icon: <Sparkles />, trailing: count(12) })}
          defaultValue="first"
          aria-label="Icon and badge"
        />
        <TabBar
          size="md"
          variant="base"
          items={[
            { value: 'first', label: 'First' },
            { value: 'icon', label: 'Disabled with icon', icon: <Sparkles />, disabled: true },
            { value: 'badge', label: 'Disabled with badge', trailing: count(48), disabled: true },
          ]}
          defaultValue="first"
          aria-label="Disabled with icon or badge"
        />
      </Demo>

      <Demo title="In context" note="In a narrow container the tabs overflow: the row scrolls, and a chevron appears at the edge with more.">
        <div className="showcase-narrow">
          <TabBar size="md" variant="base" items={OVERFLOW_TABS} defaultValue="maps" aria-label="Overflowing tabs" />
        </div>
      </Demo>
    </Specimen>
  )
}
