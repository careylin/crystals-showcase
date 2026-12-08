import { useState } from 'react'
import {
  Card,
  ColorPicker,
  type Gamut,
  type Oklch,
  SegmentedControl,
} from '@careylin/crystals'
import { Demo, Specimen } from './kit'

const SLATE: Oklch = { l: 0.295, c: 0.026, h: 293.6 }

/** A green vivid enough to fall outside sRGB and P3, but not Rec. 2020. */
const VIVID: Oklch = { l: 0.7, c: 0.3, h: 145 }

const GAMUTS = [
  { value: 'srgb', label: 'sRGB' },
  { value: 'p3', label: 'P3' },
  { value: 'rec2020', label: 'Rec. 2020' },
] as const

export default function ColorPickerShowcase() {
  const [titled, setTitled] = useState(SLATE)
  const [resettable, setResettable] = useState(SLATE)
  const [vivid, setVivid] = useState(VIVID)
  const [combined, setCombined] = useState(SLATE)
  const [controlled, setControlled] = useState(SLATE)
  const [gamut, setGamut] = useState<Gamut>('p3')

  return (
    <Specimen
      eyebrow="No. 017 · Controls / Entry / Rounded"
      name="ColorPicker"
      binomial="Colorpickia spectralis"
      note="An OKLCH picker: a preview, a slider and number field for lightness, chroma and hue, and CSS and hex text fields. Controlled only. The text fields accept hex with or without the #, names, and anything the CSS color syntax does."
    >
      <Demo
        title="Options"
        note="Each one alone, at md. Title, then reset, then the same vivid green in each gamut: the preview says when the color falls outside it."
        className="field-list"
      >
        <Card>
          <ColorPicker size="md" title="Title" color={titled} onChange={setTitled} gamut="srgb" />
        </Card>
        <Card>
          <ColorPicker size="md" color={resettable} onChange={setResettable} gamut="srgb" onReset={() => setResettable(SLATE)} />
        </Card>
        {GAMUTS.map(({ value, label }) => (
          <Card key={value}>
            <ColorPicker size="md" title={label} color={vivid} onChange={setVivid} gamut={value} />
          </Card>
        ))}
      </Demo>

      <Demo title="Combinations" className="field-list">
        <Card>
          <ColorPicker
            size="md"
            title="Title and reset"
            color={combined}
            onChange={setCombined}
            gamut="srgb"
            onReset={() => setCombined(SLATE)}
            resetLabel="Reset to curve"
          />
        </Card>
      </Demo>

      <Demo title="Controlled" note="The gamut is chosen outside the picker and passed in." className="field-list">
        <SegmentedControl
          size="sm"
          variant="base"
          aria-label="Gamut"
          options={GAMUTS}
          value={gamut}
          onChange={setGamut}
        />
        <Card>
          <ColorPicker
            size="md"
            title="Slate 900"
            color={controlled}
            onChange={setControlled}
            gamut={gamut}
            onReset={() => setControlled(SLATE)}
            resetLabel="Reset to curve"
          />
        </Card>
      </Demo>
    </Specimen>
  )
}
