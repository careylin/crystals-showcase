import { Snowflake } from 'lucide-react'
import { useState } from 'react'
import { Demo, Row, Specimen } from './kit'
import { Button, SIZES, Tag, type TagVariant } from '@careylin/crystals'

const TAG_VARIANTS = ['base', 'tertiary', 'custom'] as const satisfies readonly TagVariant[]

const CUSTOM_BGCOLOR = 'var(--cry-color-berry-200)'

const CITIES = ['Vancouver', 'Seattle', 'Portland', 'San Francisco', 'Los Angeles']

const PR_LABELS = [
  { label: 'bug', bgColor: 'var(--cry-color-berry-200)' },
  { label: 'enhancement', bgColor: 'var(--cry-color-moss-200)' },
  { label: 'docs', bgColor: 'var(--cry-color-cornflower-200)' },
  { label: 'blocked', bgColor: 'var(--cry-color-berry-600)' },
]

export default function TagShowcase() {
  const [cities, setCities] = useState(CITIES)

  return (
    <Specimen
      eyebrow="No. 022 · Signals / Labels / Rounded"
      name="Tag"
      binomial="Tagus appositus"
      note="A label for an added value or a category. Not selectable: that's Chip. The X is styled like a Toast's."
    >
      <Demo title="Sizes">
        <Row>
          {SIZES.map((size) => (
            <Tag key={size} size={size} variant="base">
              {size}
            </Tag>
          ))}
        </Row>
      </Demo>

      <Demo title="Variants" note="Custom uses a token fill.">
        <Row>
          {TAG_VARIANTS.map((variant) => (
            <Tag key={variant} size="md" variant={variant} bgColor={CUSTOM_BGCOLOR}>
              {variant}
            </Tag>
          ))}
        </Row>
      </Demo>

      <Demo title="Options" note="Each one alone, at md and base.">
        <Row>
          <Tag size="md" variant="base" icon={<Snowflake />}>
            Icon
          </Tag>
          <Tag size="md" variant="base" onDismiss={() => {}}>
            Dismiss
          </Tag>
          <Tag size="md" variant="base" dirty>
            Dirty
          </Tag>
        </Row>
      </Demo>

      <Demo
        title="Combinations"
        note="Dirty replaces the variant's colors with the brand's weak fill and vivid purple text, and the X takes on the purple too."
      >
        <Row>
          <Tag size="md" variant="base" icon={<Snowflake />} onDismiss={() => {}}>
            Icon and dismiss
          </Tag>
          <Tag size="md" variant="base" icon={<Snowflake />} dirty>
            Icon, dirty
          </Tag>
          <Tag size="md" variant="base" onDismiss={() => {}} dirty>
            Dismiss, dirty
          </Tag>
          <Tag size="md" variant="base" icon={<Snowflake />} onDismiss={() => {}} dirty>
            Icon, dismiss, dirty
          </Tag>
        </Row>
        <div className="showcase-grid choice-list">
          <Tag size="md" variant="base" icon={<Snowflake />} onDismiss={() => {}}>
            A label long enough to be cut off with an ellipsis
          </Tag>
        </div>
      </Demo>

      <Demo title="In a group" note="Each X removes its tag. Reset brings them all back.">
        <Row>
          {cities.map((city) => (
            <Tag
              key={city}
              size="md"
              variant="base"
              onDismiss={() => setCities((current) => current.filter((c) => c !== city))}
            >
              {city}
            </Tag>
          ))}
          <Button size="md" variant="ghost" disabled={cities.length === CITIES.length} onClick={() => setCities(CITIES)}>
            Reset
          </Button>
        </Row>
      </Demo>

      <Demo title="In context" note="Category labels at xs, each with a custom fill from a color token. Dark fills get light text.">
        <Row>
          {PR_LABELS.map(({ label, bgColor }) => (
            <Tag key={label} size="xs" variant="custom" bgColor={bgColor}>
              {label}
            </Tag>
          ))}
        </Row>
      </Demo>
    </Specimen>
  )
}
