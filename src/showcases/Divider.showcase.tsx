import type { ReactNode } from 'react'
import { Demo, Specimen } from './kit'
import { Divider, Stack, Text } from '@careylin/crystals'

const STRENGTHS = ['weak', 'base', 'strong'] as const

/** A catalog caption above a demo, since a divider has no text to label it. */
function Captioned({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <Stack gap={50}>
      <Text catalog>{caption}</Text>
      {children}
    </Stack>
  )
}

/** Two stand-in blocks with a vertical divider between them. */
function Beside({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <Captioned caption={caption}>
      <Stack direction="row" gap={200} align="stretch">
        <div className="showcase-cell showcase-cell-tall">Left</div>
        {children}
        <div className="showcase-cell showcase-cell-tall">Right</div>
      </Stack>
    </Captioned>
  )
}

export default function DividerShowcase() {
  return (
    <Specimen
      eyebrow="No. 036 · Surfaces / Layout / Tabular"
      name="Divider"
      binomial="Dividera separatrix"
      note="A line with no margin of its own: space it with the layout around it. A vertical divider stretches to the height of its row."
    >
      <Demo title="Options" note="Each one alone, on a base line." className="choice-list">
        <Captioned caption="Horizontal">
          <Divider orientation="horizontal" strength="base" />
        </Captioned>
        <Beside caption="Vertical">
          <Divider orientation="vertical" strength="base" />
        </Beside>
        {STRENGTHS.map((strength) => (
          <Captioned key={strength} caption={`Strength ${strength}`}>
            <Divider orientation="horizontal" strength={strength} />
          </Captioned>
        ))}
        <Captioned caption="Dashed">
          <Divider orientation="horizontal" strength="base" dashed />
        </Captioned>
        <Captioned caption="Label">
          <Divider orientation="horizontal" strength="base">
            or
          </Divider>
        </Captioned>
      </Demo>

      <Demo title="Combinations" className="choice-list">
        <Captioned caption="Dashed, label">
          <Divider orientation="horizontal" strength="base" dashed>
            or
          </Divider>
        </Captioned>
        <Captioned caption="Strong, label">
          <Divider orientation="horizontal" strength="strong">
            Section two
          </Divider>
        </Captioned>
        <Beside caption="Vertical, dashed">
          <Divider orientation="vertical" strength="base" dashed />
        </Beside>
        <Beside caption="Vertical, label">
          <Divider orientation="vertical" strength="base">
            or
          </Divider>
        </Beside>
      </Demo>
    </Specimen>
  )
}
