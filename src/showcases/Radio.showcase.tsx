import { useState } from 'react'
import { Demo, Row, Specimen } from './kit'
import { ChoiceGroup, Radio, SIZES } from '@careylin/crystals'

const RADIO_VARIANTS = ['base', 'tertiary', 'ghost'] as const

const SORT_ORDERS = [
  { value: 'updated', label: 'Last updated' },
  { value: 'created', label: 'Date created' },
  {
    value: 'wrapped',
    label: 'A label long enough to wrap onto a second line, to show the circle staying level with the first line',
  },
]

export default function RadioShowcase() {
  const [sort, setSort] = useState('updated')

  return (
    <Specimen
      eyebrow="No. 020 · Controls / Selection / Rounded"
      name="Radio"
      binomial="Radiola exclusiva"
      note="Same anatomy as Checkbox. Radios with the same name form a group; every radio outside a group here has a name of its own. Tertiary adds a light grey fill behind the row; ghost shows that fill only on hover."
    >
      <Demo title="Sizes">
        <Row>
          {SIZES.map((size) => (
            <Radio key={size} size={size} variant="base" name={`radio-size-${size}`}>
              {size}
            </Radio>
          ))}
        </Row>
      </Demo>

      <Demo title="Variants">
        <Row>
          {RADIO_VARIANTS.map((variant) => (
            <Radio key={variant} size="md" variant={variant} name={`radio-variant-${variant}`}>
              {variant}
            </Radio>
          ))}
        </Row>
      </Demo>

      <Demo
        title="Options"
        note="Each one alone, at md and base. A description needs a label, so it comes with one."
      >
        <Row>
          <Radio size="md" variant="base" name="radio-checked" defaultChecked>
            Checked
          </Radio>
          <Radio size="md" variant="base" name="radio-disabled" disabled>
            Disabled
          </Radio>
          <Radio size="md" variant="base" name="radio-unlabeled" aria-label="No visible label" />
        </Row>
        <div className="showcase-grid choice-list">
          <Radio size="md" variant="base" name="radio-description" description="Set of guidelines and resources">
            Description
          </Radio>
        </div>
      </Demo>

      <Demo title="Combinations">
        <Row>
          <Radio size="md" variant="base" name="radio-checked-disabled" defaultChecked disabled>
            Checked and disabled
          </Radio>
        </Row>
        <div className="showcase-grid choice-list">
          <Radio
            size="md"
            variant="base"
            name="radio-checked-description"
            defaultChecked
            description="Set of guidelines and resources"
          >
            Checked with description
          </Radio>
          <Radio
            size="md"
            variant="base"
            name="radio-disabled-description"
            disabled
            description="Managed by your organization"
          >
            Disabled with description
          </Radio>
          <Radio
            size="md"
            variant="base"
            name="radio-checked-disabled-description"
            defaultChecked
            disabled
            description="Managed by your organization"
          >
            Checked, disabled, with description
          </Radio>
          <Radio
            size="md"
            variant="base"
            name="radio-wrapped"
            description="A description long enough to wrap onto a second line under the label"
          >
            A label long enough to wrap onto a second line
          </Radio>
        </div>
      </Demo>

      <Demo
        title="In a group"
        note={`A group label and description on top, helper text under the items. Selected: ${sort}.`}
      >
        <ChoiceGroup
          className="choice-list"
          label="Sort order"
          description="How the list is ordered when you open it."
          helperText="You can change this at any time."
        >
          {SORT_ORDERS.map(({ value, label }) => (
            <Radio
              key={value}
              size="md"
              variant="tertiary"
              name="radio-sort"
              value={value}
              checked={sort === value}
              onChange={() => setSort(value)}
            >
              {label}
            </Radio>
          ))}
        </ChoiceGroup>
      </Demo>
    </Specimen>
  )
}
