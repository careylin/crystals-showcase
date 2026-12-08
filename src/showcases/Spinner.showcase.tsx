import { Demo, Row, Specimen } from './kit'
import { Button, SIZES, Spinner, TONES } from '@careylin/crystals'

export default function SpinnerShowcase() {
  return (
    <Specimen
      eyebrow="No. 037 · Signals / Progress / Rounded"
      name="Spinner"
      binomial="Spinnera perpetua"
      note="Activity with no known length. It's as wide as an icon of the same size. For work you can measure, use Progress."
    >
      <Demo title="Sizes" note="No tone, so each takes the text color.">
        <Row>
          {SIZES.map((size) => (
            <Spinner key={size} size={size} aria-label={`Loading, size ${size}`} />
          ))}
        </Row>
      </Demo>

      <Demo title="Tones">
        <Row>
          {TONES.map((tone) => (
            <Spinner key={tone} size="md" tone={tone} aria-label={`Loading, ${tone}`} />
          ))}
        </Row>
      </Demo>

      <Demo title="In context" note="With no tone it follows the button's text color. The button names the state, so the spinner is hidden from assistive tech.">
        <Row>
          <Button size="md" variant="primary" disabled>
            <Spinner size="md" aria-hidden="true" />
            Saving
          </Button>
          <Button size="md" variant="base" disabled>
            <Spinner size="md" aria-hidden="true" />
            Saving
          </Button>
        </Row>
      </Demo>
    </Specimen>
  )
}
