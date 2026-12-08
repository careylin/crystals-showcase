import { useState, type ReactNode } from 'react'
import { Demo, Row, Specimen } from './kit'
import {
  Button,
  PagedProgress,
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

const COUNT = 5

export default function PagedProgressShowcase() {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const [round, setRound] = useState(0)

  const go = (index: number) => setCurrent((index + COUNT) % COUNT)

  return (
    <Specimen
      eyebrow="No. 039 · Signals / Progress / Rounded"
      name="PagedProgress"
      binomial="Paginata temporalis"
      note="One segment per page, with the current one filling: the timer bar of a stories viewer. Fill it by hand with value, or let it run over a duration. It only shows where you are: changing the page is up to you."
    >
      <Demo title="Sizes" note="Five segments, the third filling by hand to 50%." className="choice-list">
        {SIZES.map((size) => (
          <Captioned key={size} caption={size}>
            <PagedProgress size={size} count={5} current={2} value={0.5} aria-label={`Size ${size}`} />
          </Captioned>
        ))}
      </Demo>

      <Demo title="Tones" className="choice-list">
        {TONES.map((tone) => (
          <Captioned key={tone} caption={tone}>
            <PagedProgress size="md" tone={tone} count={5} current={2} value={0.5} aria-label={`Tone ${tone}`} />
          </Captioned>
        ))}
      </Demo>

      <Demo title="Options" note="Each one alone, at md." className="choice-list">
        <Captioned caption="Count 3">
          <PagedProgress size="md" count={3} current={1} value={0.5} aria-label="Three segments" />
        </Captioned>
        <Captioned caption="Count 12">
          <PagedProgress size="md" count={12} current={4} value={0.5} aria-label="Twelve segments" />
        </Captioned>
        <Captioned caption="First, empty">
          <PagedProgress size="md" count={5} current={0} value={0} aria-label="First page, empty" />
        </Captioned>
        <Captioned caption="All complete">
          <PagedProgress size="md" count={5} current={5} aria-label="All pages complete" />
        </Captioned>
      </Demo>

      <Demo
        title="Timed"
        note="The current segment fills over 3 seconds, then onComplete moves to the next page and wraps after the last. Pause holds the fill where it is. Restart gives the bar a new key, which replays the page."
        className="choice-list"
      >
        <PagedProgress
          key={round}
          size="md"
          count={COUNT}
          current={current}
          duration={3000}
          paused={paused}
          onComplete={() => go(current + 1)}
          aria-label="Page timer"
        />
        <Row>
          <Button size="sm" variant="base" onClick={() => go(current - 1)}>
            Previous
          </Button>
          <Button size="sm" variant="base" onClick={() => go(current + 1)}>
            Next
          </Button>
          <Button size="sm" variant="base" onClick={() => setPaused((p) => !p)}>
            {paused ? 'Resume' : 'Pause'}
          </Button>
          <Button size="sm" variant="base" onClick={() => setRound((r) => r + 1)}>
            Restart
          </Button>
          <Text catalog>
            Page {current + 1} of {COUNT}
          </Text>
        </Row>
      </Demo>
    </Specimen>
  )
}
