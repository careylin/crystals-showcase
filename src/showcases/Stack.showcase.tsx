import type { ReactNode } from 'react'
import { Demo, Row, Specimen } from './kit'
import { SPACES, Stack, Text } from '@careylin/crystals'

const ALIGNS = ['start', 'center', 'end', 'stretch', 'baseline'] as const
const JUSTIFIES = ['start', 'center', 'end', 'between'] as const

function Cells({ count = 3, tall = false }: { count?: number; tall?: boolean }) {
  return (
    <>
      {Array.from({ length: count }, (_, index) => (
        <span key={index} className={tall && index === 1 ? 'showcase-cell showcase-cell-tall' : 'showcase-cell'}>
          {index + 1}
        </span>
      ))}
    </>
  )
}

function Labeled({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <Text as="p" catalog>
        {label}
      </Text>
      {children}
    </div>
  )
}

export default function StackShowcase() {
  return (
    <Specimen
      eyebrow="No. 035 · Surfaces / Layout / Tabular"
      name="Stack"
      binomial="Stackus ordinarius"
      note="A flex container that spaces its children from the space scale. It has no look of its own: no fill, border or radius. The dashed boxes in the demos are only there to show its edges."
    >
      <Demo title="Options" note="Each one alone. Column is the default direction.">
        <Row>
          <Labeled label="Column">
            <Stack direction="column" gap={100}>
              <Cells />
            </Stack>
          </Labeled>
          <Labeled label="Row">
            <Stack direction="row" gap={100}>
              <Cells />
            </Stack>
          </Labeled>
        </Row>
        <Text as="p" catalog>
          Gap
        </Text>
        <Row>
          {SPACES.map((space) => (
            <Labeled key={space} label={String(space)}>
              <Stack gap={space}>
                <Cells />
              </Stack>
            </Labeled>
          ))}
        </Row>
        <Text as="p" catalog>
          Align, in a row
        </Text>
        <Row>
          {ALIGNS.map((align) => (
            <Labeled key={align} label={align}>
              <Stack direction="row" gap={100} align={align} className="showcase-stack-box">
                <Cells tall />
              </Stack>
            </Labeled>
          ))}
        </Row>
        <Text as="p" catalog>
          Justify, in a row
        </Text>
        <Row>
          {JUSTIFIES.map((justify) => (
            <Labeled key={justify} label={justify}>
              <Stack direction="row" gap={100} justify={justify} className="showcase-stack-box">
                <Cells />
              </Stack>
            </Labeled>
          ))}
        </Row>
        <Text as="p" catalog>
          Padding
        </Text>
        <Row>
          <Labeled label="Padding">
            <Stack direction="row" gap={100} padding={200} className="showcase-stack-box">
              <Cells count={2} />
            </Stack>
          </Labeled>
          <Labeled label="Padding X">
            <Stack direction="row" gap={100} paddingX={400} className="showcase-stack-box">
              <Cells count={2} />
            </Stack>
          </Labeled>
          <Labeled label="Padding Y">
            <Stack direction="row" gap={100} paddingY={400} className="showcase-stack-box">
              <Cells count={2} />
            </Stack>
          </Labeled>
        </Row>
        <Text as="p" catalog>
          Wrap
        </Text>
        <Row>
          <Labeled label="Wrap">
            <Stack direction="row" gap={100} wrap className="showcase-stack-box">
              <Cells count={8} />
            </Stack>
          </Labeled>
          <Labeled label="No wrap">
            <Stack direction="row" gap={100} className="showcase-stack-box">
              <Cells count={8} />
            </Stack>
          </Labeled>
        </Row>
        <Text as="p" catalog>
          As
        </Text>
        <Row>
          <Labeled label="ul, with li children">
            <Stack as="ul" gap={50}>
              {[1, 2, 3].map((item) => (
                <li key={item} className="showcase-cell">
                  {item}
                </li>
              ))}
            </Stack>
          </Labeled>
        </Row>
      </Demo>

      <Demo
        title="Combinations"
        note="Padding on one axis beats padding on both, on that axis only. A row with wrap lets the gap apply to both axes."
      >
        <Row>
          <Labeled label="Padding, Padding X">
            <Stack direction="row" gap={100} padding={100} paddingX={400} className="showcase-stack-box">
              <Cells count={2} />
            </Stack>
          </Labeled>
          <Labeled label="Row, wrap, gap, justify">
            <Stack direction="row" gap={150} wrap justify="between" padding={100} className="showcase-stack-box">
              <Cells count={8} />
            </Stack>
          </Labeled>
        </Row>
      </Demo>
    </Specimen>
  )
}
