import { Fish, Mountain, Snowflake, Tent } from 'lucide-react'
import { useState } from 'react'
import { Demo, Row, Specimen } from './kit'
import { Button, InsetButton, SIZES } from '@careylin/crystals'

const INSET_VARIANTS = ['secondary'] as const

const FILTERS = [
  { label: 'Hiking', icon: <Mountain /> },
  { label: 'Camping', icon: <Tent /> },
  { label: 'Fishing', icon: <Fish /> },
]

export default function InsetButtonShowcase() {
  const [filters, setFilters] = useState(FILTERS)

  return (
    <Specimen
      eyebrow="No. 015 · Controls / Actions / Rounded"
      name="InsetButton"
      binomial="Insetia tessellata"
      note="The leading graphic sits on a light tile and isn't clickable on its own. With a dismiss button, the X is a separate click target."
    >
      <Demo title="Sizes">
        <Row>
          {SIZES.map((size) => (
            <InsetButton key={size} size={size} variant="secondary" icon={<Snowflake />}>
              {size}
            </InsetButton>
          ))}
        </Row>
      </Demo>

      <Demo title="Variants" note="Only secondary is defined so far.">
        <Row>
          {INSET_VARIANTS.map((variant) => (
            <InsetButton key={variant} size="md" variant={variant} icon={<Snowflake />}>
              {variant}
            </InsetButton>
          ))}
        </Row>
      </Demo>

      <Demo title="Options" note="Each one alone, at md and secondary. The icon is required, so every button has one.">
        <Row>
          <InsetButton size="md" variant="secondary" icon={<Snowflake />} onDismiss={() => {}}>
            Dismiss
          </InsetButton>
          <InsetButton size="md" variant="secondary" icon={<Snowflake />} disabled>
            Disabled
          </InsetButton>
        </Row>
      </Demo>

      <Demo title="Combinations">
        <Row>
          <InsetButton size="md" variant="secondary" icon={<Snowflake />} onDismiss={() => {}} disabled>
            Disabled with dismiss
          </InsetButton>
        </Row>
        <div className="showcase-grid choice-list">
          <InsetButton size="md" variant="secondary" icon={<Snowflake />}>
            A label long enough to be cut off with an ellipsis
          </InsetButton>
          <InsetButton size="md" variant="secondary" icon={<Snowflake />} onDismiss={() => {}}>
            A label long enough to be cut off with an ellipsis, beside a dismiss
          </InsetButton>
        </div>
      </Demo>

      <Demo title="In context" note="Each X removes its filter. Reset brings them all back.">
        <Row>
          {filters.map(({ label, icon }) => (
            <InsetButton
              key={label}
              size="md"
              variant="secondary"
              icon={icon}
              dismissLabel={`Remove ${label}`}
              onDismiss={() => setFilters((current) => current.filter((filter) => filter.label !== label))}
            >
              {label}
            </InsetButton>
          ))}
          <Button size="md" variant="base" disabled={filters.length === FILTERS.length} onClick={() => setFilters(FILTERS)}>
            Reset
          </Button>
        </Row>
      </Demo>
    </Specimen>
  )
}
