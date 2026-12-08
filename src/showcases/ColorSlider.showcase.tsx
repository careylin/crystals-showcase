import { useId, useState } from 'react'
import {
  Card,
  ColorPicker,
  ColorSlider,
  type Oklch,
  Text,
} from '@careylin/crystals'
import { Demo, Specimen } from './kit'

const SLATE: Oklch = { l: 0.295, c: 0.026, h: 293.6 }

/** A three-stop gradient from palette tokens, stretched to fill the track. */
function GradientTrack() {
  const id = `colorslider-${useId().replace(/\W/g, '')}`
  return (
    <svg viewBox="0 0 1 1" preserveAspectRatio="none">
      <defs>
        <linearGradient id={id}>
          <stop offset="0" stopColor="var(--cry-color-ochre-300)" />
          <stop offset="0.5" stopColor="var(--cry-color-berry-400)" />
          <stop offset="1" stopColor="var(--cry-color-heather-600)" />
        </linearGradient>
      </defs>
      <rect width="1" height="1" fill={`url(#${id})`} />
    </svg>
  )
}

export default function ColorSliderShowcase() {
  const [tracked, setTracked] = useState(40)
  const [stepped, setStepped] = useState(50)
  const [trackAndStep, setTrackAndStep] = useState(50)
  const [controlled, setControlled] = useState(200)
  const [color, setColor] = useState(SLATE)

  return (
    <Specimen
      eyebrow="No. 024 · Controls / Entry / Rounded"
      name="ColorSlider"
      binomial="Colorsliderus gradiens"
      note="A range input over a track that shows what you're choosing, with a tall pill thumb. Controlled only. Name it with an aria-label or aria-labelledby."
    >
      <Demo
        title="Options"
        note="Each one alone, at md, top to bottom: a custom track, a step of 25, and disabled."
        className="field-list"
      >
        <ColorSlider
          size="md"
          aria-label="Track"
          min={0}
          max={100}
          value={tracked}
          onChange={setTracked}
          track={<GradientTrack />}
        />
        <ColorSlider
          size="md"
          aria-label="Step"
          step={25}
          min={0}
          max={100}
          value={stepped}
          onChange={setStepped}
        />
        <ColorSlider size="md" aria-label="Disabled" min={0} max={100} value={40} onChange={() => {}} disabled />
      </Demo>

      <Demo
        title="Combinations"
        note="Top to bottom: a custom track with a step of 25, a custom track and disabled, and all three."
        className="field-list"
      >
        <ColorSlider
          size="md"
          aria-label="Track and step"
          step={25}
          min={0}
          max={100}
          value={trackAndStep}
          onChange={setTrackAndStep}
          track={<GradientTrack />}
        />
        <ColorSlider
          size="md"
          aria-label="Track and disabled"
          min={0}
          max={100}
          value={40}
          onChange={() => {}}
          track={<GradientTrack />}
          disabled
        />
        <ColorSlider
          size="md"
          aria-label="Track, step and disabled"
          step={25}
          min={0}
          max={100}
          value={50}
          onChange={() => {}}
          track={<GradientTrack />}
          disabled
        />
      </Demo>

      <Demo title="Controlled" note="The value lives outside the control, and the slider reports a number." className="field-list">
        <ColorSlider
          size="md"
          aria-label="Hue"
          min={0}
          max={360}
          value={controlled}
          onChange={setControlled}
          track={<GradientTrack />}
        />
        <Text as="p" catalog>
          Value · {controlled}
        </Text>
      </Demo>

      <Demo
        title="In context"
        note="ColorPicker uses one for each channel, with a canvas gradient as the track."
        className="field-list"
      >
        <Card>
          <ColorPicker size="md" title="Slate 900" color={color} onChange={setColor} gamut="srgb" />
        </Card>
      </Demo>
    </Specimen>
  )
}
