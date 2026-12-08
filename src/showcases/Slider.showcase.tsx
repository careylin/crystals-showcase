import { useState } from 'react'
import { Demo, Specimen } from './kit'
import { FieldRow, Select, SIZES, Slider } from '@careylin/crystals'

const STYLES = ['Solid', 'Dashed', 'Dotted']

export default function SliderShowcase() {
  const [sized, setSized] = useState(66)
  const [unit, setUnit] = useState(66)
  const [step, setStep] = useState(4.5)
  const [inset, setInset] = useState(40)
  const [unitAndStep, setUnitAndStep] = useState(2.5)
  const [insetAndUnit, setInsetAndUnit] = useState(66)
  const [opacity, setOpacity] = useState(66)
  const [width, setWidth] = useState(4)

  return (
    <Specimen
      eyebrow="No. 011 · Controls / Entry / Rounded"
      name="Slider"
      binomial="Sliderus graduatus"
      note="Drag the thumb, or type in the value field: Enter or leaving the field applies it, Escape puts the old value back, and ↑/↓ step (Shift for ×10). Controlled only, and it needs an aria-label or aria-labelledby."
    >
      <Demo title="Sizes" note="xs to xl, top to bottom. They share one value, so they move together." className="field-list">
        {SIZES.map((size) => (
          <Slider
            key={size}
            size={size}
            aria-label={`Opacity, ${size}`}
            unit="%"
            min={0}
            max={100}
            value={sized}
            onChange={setSized}
          />
        ))}
      </Demo>

      <Demo
        title="Options"
        note="Each one alone, at md, top to bottom: a unit (%), a 0.5 step, inset to line up with ghost field text, and disabled."
        className="field-list"
      >
        <Slider size="md" aria-label="Unit" unit="%" min={0} max={100} value={unit} onChange={setUnit} />
        <Slider size="md" aria-label="Step" step={0.5} min={0} max={12} value={step} onChange={setStep} />
        <Slider size="md" aria-label="Inset" inset min={0} max={100} value={inset} onChange={setInset} />
        <Slider size="md" aria-label="Disabled" min={0} max={100} value={40} onChange={() => {}} disabled />
      </Demo>

      <Demo
        title="Combinations"
        note="Top to bottom: a unit with a 0.5 step, inset with a unit, and disabled with an inset and a unit."
        className="field-list"
      >
        <Slider
          size="md"
          aria-label="Unit and step"
          unit="px"
          step={0.5}
          min={0}
          max={12}
          value={unitAndStep}
          onChange={setUnitAndStep}
        />
        <Slider
          size="md"
          aria-label="Inset and unit"
          inset
          unit="%"
          min={0}
          max={100}
          value={insetAndUnit}
          onChange={setInsetAndUnit}
        />
        <Slider
          size="md"
          aria-label="Disabled, inset and unit"
          inset
          unit="%"
          min={0}
          max={100}
          value={40}
          onChange={() => {}}
          disabled
        />
      </Demo>

      <Demo
        title="In a group"
        note="In a FieldRow, inset is on by default, so the track starts where a ghost Select's text does."
      >
        <div className="showcase-grid field-list">
          <FieldRow label="Style">
            <Select size="md" variant="ghost" aria-label="Style" defaultValue="Solid">
              {STYLES.map((style) => (
                <option key={style}>{style}</option>
              ))}
            </Select>
          </FieldRow>
          <FieldRow label="Opacity">
            <Slider size="md" aria-label="Opacity" unit="%" min={0} max={100} value={opacity} onChange={setOpacity} />
          </FieldRow>
          <FieldRow label="Width">
            <Slider size="md" aria-label="Width" min={1} max={12} value={width} onChange={setWidth} />
          </FieldRow>
        </div>
      </Demo>
    </Specimen>
  )
}
