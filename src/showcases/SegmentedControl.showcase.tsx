import { Bike, Car, Footprints, Plane, Snowflake, Sun } from 'lucide-react'
import { useState } from 'react'
import { Demo, Row, Specimen } from './kit'
import {
  FieldRow,
  SegmentedControl,
  type SegmentedControlOption,
  Select,
  SIZES,
} from '@careylin/crystals'

const SEGMENTED_VARIANTS = ['base', 'tertiary', 'ghost'] as const

const VIEW_OPTIONS = [
  { value: 'form', label: 'Form' },
  { value: 'code', label: 'Code' },
] as const

const ROUTING_OPTIONS = [
  { value: 'driving', label: <Car />, 'aria-label': 'Driving' },
  { value: 'cycling', label: <Bike />, 'aria-label': 'Cycling' },
  { value: 'walking', label: <Footprints />, 'aria-label': 'Walking' },
  { value: 'flying', label: <Plane />, 'aria-label': 'Flying' },
] as const

const STYLES = ['Solid', 'Dashed', 'Dotted']

/** The selected first segment carries the caption; a plain one follows it. */
function segments(first: Omit<SegmentedControlOption<string>, 'value'>): SegmentedControlOption<string>[] {
  return [
    { value: 'first', ...first },
    { value: 'second', label: 'Second' },
  ]
}

const ICON_AND_TEXT: SegmentedControlOption<string>[] = [
  { value: 'sun', label: <><Sun />Light</> },
  { value: 'snow', label: <><Snowflake />Cold</> },
]

const DISABLED_SEGMENT: SegmentedControlOption<string>[] = [
  { value: 'first', label: 'First' },
  { value: 'disabled', label: 'Disabled', disabled: true },
  { value: 'third', label: 'Third' },
]

const ICON_ONLY_DISABLED_SEGMENT: SegmentedControlOption<string>[] = [
  { value: 'driving', label: <Car />, 'aria-label': 'Driving' },
  { value: 'cycling', label: <Bike />, 'aria-label': 'Cycling', disabled: true },
  { value: 'walking', label: <Footprints />, 'aria-label': 'Walking' },
]

export default function SegmentedControlShowcase() {
  const [view, setView] = useState<'form' | 'code'>('form')

  return (
    <Specimen
      eyebrow="No. 018 · Controls / Selection / Rounded"
      name="SegmentedControl"
      binomial="Segmentia unica"
      note="A single-select radio group with a sliding indicator. Tertiary is the inverse of base: a light track and a slightly darker selected segment. Ghost has no track fill, so it blends into the surface; its border shows on hover or focus. Icon-only segments show their aria-label as a tooltip."
    >
      <Demo title="Sizes">
        <Row>
          {SIZES.map((size) => (
            <SegmentedControl
              key={size}
              size={size}
              variant="base"
              options={segments({ label: size })}
              defaultValue="first"
              aria-label={size}
            />
          ))}
        </Row>
      </Demo>

      <Demo title="Variants">
        <Row>
          {SEGMENTED_VARIANTS.map((variant) => (
            <SegmentedControl
              key={variant}
              size="md"
              variant={variant}
              options={segments({ label: variant })}
              defaultValue="first"
              aria-label={variant}
            />
          ))}
        </Row>
      </Demo>

      <Demo
        title="Options"
        note="Each one alone, at md and base. An icon-only segment needs an aria-label, and its tooltip is that label."
      >
        <Row>
          <SegmentedControl
            size="md"
            variant="base"
            options={ROUTING_OPTIONS}
            defaultValue="driving"
            aria-label="Icon only"
          />
          <SegmentedControl
            size="md"
            variant="base"
            options={ICON_AND_TEXT}
            defaultValue="sun"
            aria-label="Leading icon"
          />
          <SegmentedControl
            size="md"
            variant="base"
            options={segments({ label: 'Custom tooltip', tooltip: 'Shown on hover and focus' })}
            defaultValue="first"
            aria-label="Custom tooltip"
          />
          <SegmentedControl
            size="md"
            variant="base"
            options={segments({ label: 'Disabled' })}
            defaultValue="first"
            aria-label="Disabled"
            disabled
          />
          <SegmentedControl
            size="md"
            variant="base"
            options={DISABLED_SEGMENT}
            defaultValue="first"
            aria-label="Disabled segment"
          />
        </Row>
      </Demo>

      <Demo title="Combinations">
        <Row>
          <SegmentedControl
            size="md"
            variant="base"
            options={ROUTING_OPTIONS}
            defaultValue="cycling"
            aria-label="Icon only, disabled"
            disabled
          />
          <SegmentedControl
            size="md"
            variant="base"
            options={ICON_ONLY_DISABLED_SEGMENT}
            defaultValue="driving"
            aria-label="Icon only, disabled segment"
          />
          <SegmentedControl
            size="md"
            variant="base"
            options={ICON_AND_TEXT}
            defaultValue="sun"
            aria-label="Leading icon, disabled"
            disabled
          />
        </Row>
      </Demo>

      <Demo title="Controlled" note={`The value lives outside the control. Current value: ${view}.`}>
        <Row>
          <SegmentedControl size="md" variant="base" options={VIEW_OPTIONS} value={view} onChange={setView} aria-label="View" />
        </Row>
      </Demo>

      <Demo
        title="In a group"
        note="In a FieldRow, inset is on by default, so the track starts where a ghost Select's text does."
      >
        <div className="showcase-grid field-list">
          <FieldRow label="Routing">
            <SegmentedControl
              size="md"
              variant="ghost"
              options={ROUTING_OPTIONS}
              defaultValue="driving"
              aria-label="Routing"
            />
          </FieldRow>
          <FieldRow label="Style">
            <Select size="md" variant="ghost" aria-label="Style" defaultValue="Solid">
              {STYLES.map((style) => (
                <option key={style}>{style}</option>
              ))}
            </Select>
          </FieldRow>
        </div>
      </Demo>
    </Specimen>
  )
}
