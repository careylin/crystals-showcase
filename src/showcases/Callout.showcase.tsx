import { useState } from 'react'
import { Demo, Row, Specimen } from './kit'
import { TONE_MESSAGES } from './kit/copy'
import { Button, Callout, SIZES, TONES } from '@careylin/crystals'

const STRONG_TONES = ['positive', 'negative', 'caution', 'info'] as const

const MESSAGE = 'Query, chart and explain your data: SQL, spreadsheets and dashboards in one place.'

const ACTIONS = (
  <Button size="sm" variant="base">
    Add
  </Button>
)

export default function CalloutShowcase() {
  const [open, setOpen] = useState(true)

  return (
    <Specimen
      eyebrow="No. 006 · Signals / Messages / Rounded"
      name="Callout"
      binomial="Calloutia admonitoria"
      note="A section message. Base emphasis is tone-on-tone; strong is a solid fill."
    >
      <Demo title="Sizes">
        {SIZES.map((size) => (
          <Callout key={size} size={size}>
            Size {size}
          </Callout>
        ))}
      </Demo>

      <Demo title="Tones" note="Each tone at base emphasis.">
        {TONES.map((tone) => (
          <Callout key={tone} size="md" tone={tone}>
            {TONE_MESSAGES[tone]}
          </Callout>
        ))}
      </Demo>

      <Demo title="Strong emphasis" note="A solid fill, for the four tones that carry a status.">
        {STRONG_TONES.map((tone) => (
          <Callout key={tone} size="md" tone={tone} emphasis="strong">
            {TONE_MESSAGES[tone]}
          </Callout>
        ))}
      </Demo>

      <Demo title="Options" note="Each one alone, at md and base.">
        <Callout size="md" title="Title">
          A bold first line, with the message under it.
        </Callout>
        <Callout size="md" icon={false}>
          Without an icon, the message starts at the padding edge.
        </Callout>
        <Callout size="md" actions={ACTIONS}>
          Actions sit under the message.
        </Callout>
        {open ? (
          <Callout size="md" onDismiss={() => setOpen(false)}>
            Dismissible: the X hides this one.
          </Callout>
        ) : (
          <Row>
            <Button variant="base" onClick={() => setOpen(true)}>
              Show callout
            </Button>
          </Row>
        )}
      </Demo>

      <Demo title="Combinations">
        <Callout size="md" title="Title and actions" actions={ACTIONS}>
          {MESSAGE}
        </Callout>
        <Callout size="md" title="Title and dismiss" onDismiss={() => {}}>
          {MESSAGE}
        </Callout>
        <Callout size="md" actions={ACTIONS} onDismiss={() => {}}>
          Actions and dismiss.
        </Callout>
        <Callout size="md" title="Title, actions and dismiss" actions={ACTIONS} onDismiss={() => {}}>
          {MESSAGE}
        </Callout>
        <Callout size="md" icon={false} title="No icon and title">
          Without an icon, the title and message start at the padding edge. Long text wraps under the title.
        </Callout>
      </Demo>
    </Specimen>
  )
}
