import { Sparkles } from 'lucide-react'
import { useState } from 'react'
import { Demo, Specimen } from './kit'
import { Badge, ChoiceCard, ChoiceGroup, SIZES } from '@careylin/crystals'

const CARD_VARIANTS = ['base', 'tertiary'] as const

const SPLITS = [
  {
    value: 'suggested',
    label: 'Suggested split',
    description: 'Divide based on distance, elevation, and points of interest.',
  },
  { value: 'custom', label: 'Describe your ideal route', description: 'Divide based on your unique specifications.' },
]

const ASSISTANT = (
  <>
    <Badge icon={<Sparkles />} dot={false}>
      Route Assistant
    </Badge>
    <Badge tone="muted" dot={false}>
      Beta
    </Badge>
  </>
)

export default function ChoiceCardShowcase() {
  const [split, setSplit] = useState('suggested')

  return (
    <Specimen
      eyebrow="No. 042 · Controls / Selection / Rounded"
      name="ChoiceCard"
      binomial="Choicea tabularis"
      note="A Radio or Checkbox as a card. The whole card is the target, and a checked card takes the dark ring a selected Chip does. Radios with the same name form a group; every card outside a group here has a name of its own. Tertiary swaps the outline for a light grey fill."
    >
      <Demo title="Sizes">
        <div className="showcase-grid choice-cards">
          {SIZES.map((size) => (
            <ChoiceCard
              key={size}
              type="radio"
              size={size}
              variant="base"
              name={`choicecard-size-${size}`}
              label={size}
              description="Set of guidelines and resources"
            />
          ))}
        </div>
      </Demo>

      <Demo title="Variants">
        <div className="showcase-grid choice-cards">
          {CARD_VARIANTS.map((variant) => (
            <ChoiceCard
              key={variant}
              type="radio"
              size="md"
              variant={variant}
              name={`choicecard-variant-${variant}`}
              label={variant}
              description="Set of guidelines and resources"
            />
          ))}
        </div>
      </Demo>

      <Demo
        title="Options"
        note="Each one alone, at md and base. Radio and checkbox are the two types. Extra content sits under the description."
      >
        <div className="showcase-grid choice-cards">
          <ChoiceCard type="radio" size="md" variant="base" name="choicecard-radio" label="Radio" />
          <ChoiceCard type="checkbox" size="md" variant="base" label="Checkbox" />
          <ChoiceCard type="radio" size="md" variant="base" name="choicecard-checked" label="Checked" defaultChecked />
          <ChoiceCard type="radio" size="md" variant="base" name="choicecard-disabled" label="Disabled" disabled />
          <ChoiceCard
            type="radio"
            size="md"
            variant="base"
            name="choicecard-description"
            label="Description"
            description="Set of guidelines and resources"
          />
          <ChoiceCard type="radio" size="md" variant="base" name="choicecard-eyebrow" label="Eyebrow" eyebrow={ASSISTANT} />
          <ChoiceCard type="radio" size="md" variant="base" name="choicecard-children" label="Extra content">
            Anything non-interactive can go under the label.
          </ChoiceCard>
        </div>
      </Demo>

      <Demo title="Combinations">
        <div className="showcase-grid choice-cards">
          <ChoiceCard
            type="checkbox"
            size="md"
            variant="base"
            label="Checked checkbox"
            description="Set of guidelines and resources"
            defaultChecked
          />
          <ChoiceCard
            type="radio"
            size="md"
            variant="tertiary"
            name="choicecard-tertiary-checked"
            label="Checked, tertiary"
            description="Set of guidelines and resources"
            defaultChecked
          />
          <ChoiceCard
            type="radio"
            size="md"
            variant="base"
            name="choicecard-checked-disabled"
            label="Checked and disabled"
            description="Managed by your organization"
            defaultChecked
            disabled
          />
          <ChoiceCard
            type="radio"
            size="md"
            variant="base"
            name="choicecard-wrapped"
            label="A label long enough to wrap onto a second line, to show the box staying level with the first row"
            description="A description long enough to wrap onto a second line under the label"
            eyebrow={ASSISTANT}
          />
        </div>
      </Demo>

      <Demo
        title="In a group"
        note={`Cards with an eyebrow in a ChoiceGroup. Selected: ${split}.`}
      >
        <ChoiceGroup className="choice-cards" label="Split route" description="How the route is divided into days.">
          {SPLITS.map(({ value, label, description }) => (
            <ChoiceCard
              key={value}
              type="radio"
              size="md"
              variant="base"
              name="choicecard-split"
              value={value}
              checked={split === value}
              onChange={() => setSplit(value)}
              eyebrow={ASSISTANT}
              label={label}
              description={description}
            />
          ))}
        </ChoiceGroup>
      </Demo>
    </Specimen>
  )
}
