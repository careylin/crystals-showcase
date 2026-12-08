import { Rocket, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { Demo, Row, Specimen } from './kit'
import {
  Badge,
  Button,
  SELECTED_EMPHASES,
  SIZES,
  VARIANTS,
} from '@careylin/crystals'

export default function ButtonShowcase() {
  const [bold, setBold] = useState(false)

  return (
    <Specimen
      eyebrow="No. 003 · Controls / Actions / Rounded"
      name="Button"
      binomial="Buttonus pressabilis"
      note="Pass selected to make it a toggle. Selected replaces the variant's colors, so any variant can show it, and the variant comes back when it's off."
    >
      <Demo title="Sizes">
        <Row>
          {SIZES.map((size) => (
            <Button key={size} size={size} variant="base">
              {size}
            </Button>
          ))}
        </Row>
      </Demo>

      <Demo title="Variants">
        <Row>
          {VARIANTS.map((variant) => (
            <Button key={variant} size="md" variant={variant}>
              {variant}
            </Button>
          ))}
        </Row>
      </Demo>

      <Demo title="Options" note="Each one alone, at md and base.">
        <Row>
          <Button size="md" variant="base">
            <Sparkles />
            Leading icon
          </Button>
          <Button size="md" variant="base">
            Trailing icon
            <Rocket />
          </Button>
          <Button size="md" variant="base" trailing={<Badge size="md" tone="positive" emphasis="strong" dot={false}>3</Badge>}>
            Trailing badge
          </Button>
          <Button size="md" variant="base" disabled>
            Disabled
          </Button>
          <Button size="md" variant="base" selected={false}>
            Selected off
          </Button>
          {SELECTED_EMPHASES.map((emphasis) => (
            <Button key={emphasis} size="md" variant="base" selected selectedEmphasis={emphasis}>
              Selected, {emphasis}
            </Button>
          ))}
        </Row>
      </Demo>

      <Demo title="Combinations">
        <Row>
          <Button size="md" variant="base">
            <Sparkles />
            Both icons
            <Rocket />
          </Button>
          <Button size="md" variant="base" trailing={<Badge size="md" tone="info" emphasis="strong" dot={false}>3</Badge>}>
            <Sparkles />
            Icon and badge
          </Button>
          <Button size="md" variant="base" disabled>
            <Sparkles />
            Disabled with icon
          </Button>
          <Button size="md" variant="base" disabled trailing={<Badge size="md" tone="info" emphasis="strong" dot={false}>3</Badge>}>
            Disabled with badge
          </Button>
          <Button size="md" variant="base" selected>
            <Sparkles />
            Selected with icon
          </Button>
          <Button size="md" variant="base" selected trailing={<Badge size="md" tone="info" emphasis="strong" dot={false}>3</Badge>}>
            Selected with badge
          </Button>
          <Button size="md" variant="base" selected disabled>
            Selected, disabled
          </Button>
          <Button size="md" variant="ghost" selected>
            Selected ghost
          </Button>
        </Row>
      </Demo>

      <Demo title="Controlled" note="State lives here. aria-pressed follows it, and strong turns the fill solid.">
        <Row>
          <Button
            size="md"
            variant="ghost"
            selected={bold}
            selectedEmphasis="strong"
            onClick={() => setBold((on) => !on)}
          >
            {bold ? 'On' : 'Off'}
          </Button>
        </Row>
      </Demo>
    </Specimen>
  )
}
