import { Link, Settings } from 'lucide-react'
import { useState } from 'react'
import { Demo, Row, Specimen } from './kit'
import { IconButton, SELECTED_EMPHASES, SIZES, VARIANTS } from '@careylin/crystals'

export default function IconButtonShowcase() {
  const [linked, setLinked] = useState(false)

  return (
    <Specimen
      eyebrow="No. 016 · Controls / Actions / Rounded"
      name="IconButton"
      binomial="Iconbuttus mutus"
      note="No visible text, so it needs an aria-label. That label is also its tooltip: hover or tab to a button to read it. Each button here is named for what it shows. Pass selected to make it a toggle: it replaces the variant's colors, and the variant comes back when it's off."
    >
      <Demo title="Sizes">
        <Row>
          {SIZES.map((size) => (
            <IconButton key={size} size={size} variant="secondary" aria-label={size}>
              <Settings />
            </IconButton>
          ))}
        </Row>
      </Demo>

      <Demo title="Variants">
        <Row>
          {VARIANTS.map((variant) => (
            <IconButton key={variant} size="md" variant={variant} aria-label={variant}>
              <Settings />
            </IconButton>
          ))}
        </Row>
      </Demo>

      <Demo title="Options" note="Each one alone, at md and base.">
        <Row>
          <IconButton size="md" variant="base" aria-label="Disabled" disabled>
            <Settings />
          </IconButton>
          <IconButton size="md" variant="base" aria-label="Custom tooltip" tooltip="Shown instead of the aria-label">
            <Settings />
          </IconButton>
          <IconButton size="md" variant="base" aria-label="No tooltip" tooltip={false}>
            <Settings />
          </IconButton>
          <IconButton size="md" variant="base" aria-label="Selected off" selected={false}>
            <Settings />
          </IconButton>
          {SELECTED_EMPHASES.map((emphasis) => (
            <IconButton
              key={emphasis}
              size="md"
              variant="base"
              aria-label={`Selected, ${emphasis}`}
              selected
              selectedEmphasis={emphasis}
            >
              <Settings />
            </IconButton>
          ))}
        </Row>
      </Demo>

      <Demo
        title="Combinations"
        note="The tooltip doesn't change how the button looks, so the first two look like a plain disabled button."
      >
        <Row>
          <IconButton
            size="md"
            variant="base"
            aria-label="Disabled, custom tooltip"
            tooltip="Shown instead of the aria-label"
            disabled
          >
            <Settings />
          </IconButton>
          <IconButton size="md" variant="base" aria-label="Disabled, no tooltip" tooltip={false} disabled>
            <Settings />
          </IconButton>
          <IconButton size="md" variant="base" aria-label="Selected, disabled" selected disabled>
            <Settings />
          </IconButton>
          <IconButton size="md" variant="ghost" aria-label="Selected ghost" selected>
            <Settings />
          </IconButton>
        </Row>
      </Demo>

      <Demo title="Controlled" note="State lives here. The label stays the same and aria-pressed carries the state.">
        <Row>
          <IconButton
            size="md"
            variant="ghost"
            aria-label="Link"
            selected={linked}
            onClick={() => setLinked((on) => !on)}
          >
            <Link />
          </IconButton>
        </Row>
      </Demo>
    </Specimen>
  )
}
