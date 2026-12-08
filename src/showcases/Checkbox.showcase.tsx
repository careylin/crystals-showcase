import { useState } from 'react'
import { Demo, Row, Specimen } from './kit'
import { Checkbox, ChoiceGroup, SIZES } from '@careylin/crystals'

const CHECKBOX_VARIANTS = ['base', 'tertiary', 'ghost'] as const

const DATE_RANGES = ['Last 7 days', 'Last month', 'Last year']

export default function CheckboxShowcase() {
  const [ranges, setRanges] = useState(['Last month'])

  const toggleRange = (range: string) =>
    setRanges((current) => (current.includes(range) ? current.filter((r) => r !== range) : [...current, range]))

  return (
    <Specimen
      eyebrow="No. 005 · Controls / Selection / Rounded"
      name="Checkbox"
      binomial="Checkboxia binaria"
      note="Tertiary adds a light grey fill behind the row; ghost shows that fill only on hover."
    >
      <Demo title="Sizes">
        <Row>
          {SIZES.map((size) => (
            <Checkbox key={size} size={size} variant="base">
              {size}
            </Checkbox>
          ))}
        </Row>
      </Demo>

      <Demo title="Variants">
        <Row>
          {CHECKBOX_VARIANTS.map((variant) => (
            <Checkbox key={variant} size="md" variant={variant}>
              {variant}
            </Checkbox>
          ))}
        </Row>
      </Demo>

      <Demo title="Options" note="Each one alone, at md and base.">
        <Row>
          <Checkbox size="md" variant="base" defaultChecked>
            Checked
          </Checkbox>
          <Checkbox size="md" variant="base" indeterminate>
            Indeterminate
          </Checkbox>
          <Checkbox size="md" variant="base" disabled>
            Disabled
          </Checkbox>
          <Checkbox size="md" variant="base" aria-label="No visible label" />
        </Row>
        <div className="showcase-grid choice-list">
          <Checkbox size="md" variant="base" description="Set of guidelines and resources">
            Description
          </Checkbox>
          <Checkbox
            size="md"
            variant="base"
            description="A description long enough to wrap onto a second line under the label"
          >
            A label long enough to wrap onto a second line
          </Checkbox>
        </div>
      </Demo>

      <Demo title="Combinations">
        <Row>
          <Checkbox size="md" variant="base" defaultChecked disabled>
            Checked and disabled
          </Checkbox>
          <Checkbox size="md" variant="base" indeterminate disabled>
            Indeterminate and disabled
          </Checkbox>
        </Row>
        <div className="showcase-grid choice-list">
          <Checkbox size="md" variant="base" defaultChecked description="Set of guidelines and resources">
            Checked with description
          </Checkbox>
          <Checkbox size="md" variant="base" indeterminate description="Set of guidelines and resources">
            Indeterminate with description
          </Checkbox>
          <Checkbox size="md" variant="base" disabled description="Managed by your organization">
            Disabled with description
          </Checkbox>
          <Checkbox size="md" variant="base" defaultChecked disabled description="Managed by your organization">
            Checked, disabled, with description
          </Checkbox>
        </div>
      </Demo>

      <Demo
        title="In a group"
        note={'A group label on top, helper text under the items. "All time" is indeterminate while only some ranges are picked.'}
      >
        <ChoiceGroup className="choice-list" label="Date ranges" helperText="Pick one or more ranges to include.">
          <Checkbox
            variant="tertiary"
            checked={ranges.length === DATE_RANGES.length}
            indeterminate={ranges.length > 0 && ranges.length < DATE_RANGES.length}
            onChange={() => setRanges(ranges.length === DATE_RANGES.length ? [] : DATE_RANGES)}
          >
            All time
          </Checkbox>
          {DATE_RANGES.map((range) => (
            <Checkbox key={range} variant="tertiary" checked={ranges.includes(range)} onChange={() => toggleRange(range)}>
              {range}
            </Checkbox>
          ))}
        </ChoiceGroup>
      </Demo>
    </Specimen>
  )
}
