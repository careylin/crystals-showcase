import { useState } from 'react'
import { Demo, Specimen } from './kit'
import {
  FieldRow,
  SegmentedControl,
  Select,
  SIZES,
  Slider,
} from '@careylin/crystals'

const STYLES = ['Regular', 'Italic', 'Condensed']

const SPACINGS = ['Tight', 'Normal', 'Loose']

const ALIGNMENTS = [
  { value: 'left', label: 'Left' },
  { value: 'center', label: 'Center' },
  { value: 'right', label: 'Right' },
] as const

type Alignment = (typeof ALIGNMENTS)[number]['value']

export default function FieldRowShowcase() {
  const [align, setAlign] = useState<Alignment>('left')
  const [opacity, setOpacity] = useState(66)
  const [width, setWidth] = useState(4)

  return (
    <Specimen
      eyebrow="No. 025 · Controls / Entry / Tabular"
      name="FieldRow"
      binomial="Fieldrowa ordinata"
      note="A property-panel row: a fixed-width label, then a control that fills the rest. Controls with an inset prop (Slider, SegmentedControl) turn it on inside a row."
    >
      <Demo
        title="Sizes"
        note="xs to xl, top to bottom. The size sets the label's text. The control inside keeps its own size, so pass both."
        className="field-list"
      >
        {SIZES.map((size) => (
          <FieldRow key={size} size={size} label={size}>
            <Select size={size} variant="ghost" aria-label={`Style, ${size}`} defaultValue="Regular">
              {STYLES.map((style) => (
                <option key={style}>{style}</option>
              ))}
            </Select>
          </FieldRow>
        ))}
      </Demo>

      <Demo
        title="In a group"
        note="A ghost Select, a SegmentedControl and two Sliders stacked as rows. Every control starts where the Select's text does, and the long label wraps inside its column."
      >
        <div className="showcase-grid field-list">
          <FieldRow size="md" label="Style">
            <Select size="md" variant="ghost" aria-label="Style" defaultValue="Regular">
              {STYLES.map((style) => (
                <option key={style}>{style}</option>
              ))}
            </Select>
          </FieldRow>
          <FieldRow size="md" label="Align">
            <SegmentedControl
              size="md"
              variant="base"
              aria-label="Align"
              options={ALIGNMENTS}
              value={align}
              onChange={setAlign}
            />
          </FieldRow>
          <FieldRow size="md" label="Opacity">
            <Slider size="md" aria-label="Opacity" unit="%" min={0} max={100} value={opacity} onChange={setOpacity} />
          </FieldRow>
          <FieldRow size="md" label="Width">
            <Slider size="md" aria-label="Width" min={1} max={12} value={width} onChange={setWidth} />
          </FieldRow>
          <FieldRow size="md" label="Line spacing">
            <Select size="md" variant="ghost" aria-label="Line spacing" defaultValue="Normal">
              {SPACINGS.map((spacing) => (
                <option key={spacing}>{spacing}</option>
              ))}
            </Select>
          </FieldRow>
        </div>
      </Demo>
    </Specimen>
  )
}
