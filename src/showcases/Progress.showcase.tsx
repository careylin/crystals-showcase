import { useState, type ReactNode } from 'react'
import { Demo, Specimen } from './kit'
import {
  Button,
  Progress,
  SIZES,
  Stack,
  Text,
  TONES,
} from '@careylin/crystals'

/** A catalog caption above a bar, since a bar has no text to label it. */
function Captioned({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <Stack gap={50}>
      <Text catalog>{caption}</Text>
      {children}
    </Stack>
  )
}

export default function ProgressShowcase() {
  const [value, setValue] = useState(40)
  const step = (delta: number) => setValue((current) => Math.min(100, Math.max(0, current + delta)))

  return (
    <Specimen
      eyebrow="No. 038 · Signals / Progress / Rounded"
      name="Progress"
      binomial="Progressia linearis"
      note="Fills from 0 to max. With no value it's indeterminate. It has no text of its own: put a label or a percentage beside it."
    >
      <Demo title="Sizes" note="The brand color, at 60%." className="choice-list">
        {SIZES.map((size) => (
          <Captioned key={size} caption={size}>
            <Progress size={size} value={60} aria-label={`Size ${size}`} />
          </Captioned>
        ))}
      </Demo>

      <Demo title="Tones" note="The fill is the tone's strong color." className="choice-list">
        {TONES.map((tone) => (
          <Captioned key={tone} caption={tone}>
            <Progress size="md" tone={tone} value={60} aria-label={`Tone ${tone}`} />
          </Captioned>
        ))}
      </Demo>

      <Demo title="Options" note="Each one alone, at md." className="choice-list">
        <Captioned caption="Indeterminate">
          <Progress size="md" aria-label="Indeterminate" />
        </Captioned>
        <Captioned caption="Empty">
          <Progress size="md" value={0} aria-label="Empty" />
        </Captioned>
        <Captioned caption="Full">
          <Progress size="md" value={100} aria-label="Full" />
        </Captioned>
        <Captioned caption="Max 5, value 3">
          <Progress size="md" value={3} max={5} aria-label="Three of five" />
        </Captioned>
      </Demo>

      <Demo title="Controlled" note="The value lives in the showcase. The bar eases between values." className="choice-list">
        <Progress size="md" value={value} aria-label="Controlled value" />
        <Stack direction="row" gap={100} align="center">
          <Button size="sm" variant="base" onClick={() => step(-20)}>
            −20
          </Button>
          <Button size="sm" variant="base" onClick={() => step(20)}>
            +20
          </Button>
          <Text catalog>Value {value}</Text>
        </Stack>
      </Demo>

      <Demo title="In context" note="The label names the bar through aria-labelledby." className="choice-list">
        <Stack gap={50}>
          <Stack direction="row" justify="between">
            <Text id="progress-upload-label" size={100}>
              Uploading trail photos
            </Text>
            <Text catalog>62%</Text>
          </Stack>
          <Progress size="md" tone="info" value={62} aria-labelledby="progress-upload-label" />
        </Stack>
      </Demo>
    </Specimen>
  )
}
