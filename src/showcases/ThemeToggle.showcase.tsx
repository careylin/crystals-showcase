import { Demo, Row, Specimen } from './kit'
import { SIZES, ThemeToggle } from '@careylin/crystals'

const TOGGLE_VARIANTS = ['base', 'tertiary', 'ghost'] as const

export default function ThemeToggleShowcase() {
  return (
    <Specimen
      eyebrow="No. 043 · Controls / Selection / Rounded"
      name="ThemeToggle"
      binomial="Lumina duplex"
      note="Switches the whole page between light and dark and remembers the choice. Every toggle here changes the same page, so they all move together."
    >
      <Demo title="Sizes">
        <Row>
          {SIZES.map((size) => (
            <ThemeToggle key={size} size={size} variant="base" aria-label={`Theme, ${size}`} />
          ))}
        </Row>
      </Demo>

      <Demo title="Variants">
        <Row>
          {TOGGLE_VARIANTS.map((variant) => (
            <ThemeToggle key={variant} size="md" variant={variant} aria-label={`Theme, ${variant}`} />
          ))}
        </Row>
      </Demo>
    </Specimen>
  )
}
