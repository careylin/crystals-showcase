import { Fish, Mountain, Snowflake, Tent } from 'lucide-react'
import { useState } from 'react'
import { Demo, Row, Specimen } from './kit'
import { Button, Chip, type ChipVariant, SIZES } from '@careylin/crystals'

const CHIP_VARIANTS = ['base', 'tertiary', 'ghost', 'custom'] as const satisfies readonly ChipVariant[]

const CUSTOM_BGCOLOR = 'var(--cry-color-berry-200)'
const CUSTOM_DARK_BGCOLOR = 'var(--cry-color-berry-600)'

const ACTIVITIES = [
  { value: 'hiking', label: 'Hiking', icon: <Mountain /> },
  { value: 'camping', label: 'Camping', icon: <Tent /> },
  { value: 'fishing', label: 'Fishing', icon: <Fish /> },
]

const DIFFICULTIES = ['Easy', 'Moderate', 'Hard']

export default function ChipShowcase() {
  const [activities, setActivities] = useState(['hiking'])
  const [savedActivities, setSavedActivities] = useState(['hiking'])

  const toggleActivity = (activity: string) =>
    setActivities((current) =>
      current.includes(activity) ? current.filter((a) => a !== activity) : [...current, activity],
    )

  const changed =
    activities.some((a) => !savedActivities.includes(a)) || savedActivities.some((a) => !activities.includes(a))

  return (
    <Specimen
      eyebrow="No. 021 · Controls / Selection / Rounded"
      name="Chip"
      binomial="Chipus selectus"
      note="A selectable chip backed by a checkbox. Selected chips get a dark ring. Custom takes any fill and works out its own text and border colors. Ghost has no fill or border at rest; hover it to show them."
    >
      <Demo title="Sizes">
        <Row>
          {SIZES.map((size) => (
            <Chip key={size} size={size} variant="base">
              {size}
            </Chip>
          ))}
        </Row>
      </Demo>

      <Demo
        title="Variants"
        note="Custom uses a token fill. The last chip is a dark custom fill, which gets light text."
      >
        <Row>
          {CHIP_VARIANTS.map((variant) => (
            <Chip key={variant} size="md" variant={variant} bgColor={CUSTOM_BGCOLOR}>
              {variant}
            </Chip>
          ))}
          <Chip size="md" variant="custom" bgColor={CUSTOM_DARK_BGCOLOR}>
            custom, dark fill
          </Chip>
        </Row>
      </Demo>

      <Demo
        title="Options"
        note="Each one alone, at md and base. Vertical stacks the icon above the label, so it comes with an icon. A radio chip looks the same as a checkbox chip alone, so it's under In a group."
      >
        <Row>
          <Chip size="md" variant="base" icon={<Snowflake />}>
            Icon
          </Chip>
          <Chip size="md" variant="base" defaultChecked>
            Selected
          </Chip>
          <Chip size="md" variant="base" dirty>
            Dirty
          </Chip>
          <Chip size="md" variant="base" icon={<Snowflake />} orientation="vertical">
            Vertical
          </Chip>
          <Chip size="md" variant="base" disabled>
            Disabled
          </Chip>
        </Row>
      </Demo>

      <Demo
        title="Combinations"
        note="Dirty replaces the variant's colors with the brand's weak fill and vivid purple text, and the selected ring follows the text."
      >
        <Row>
          <Chip size="md" variant="base" icon={<Snowflake />} defaultChecked>
            Icon, selected
          </Chip>
          <Chip size="md" variant="base" defaultChecked dirty>
            Selected, dirty
          </Chip>
          <Chip size="md" variant="base" icon={<Snowflake />} defaultChecked dirty>
            Icon, selected, dirty
          </Chip>
          <Chip size="md" variant="base" icon={<Snowflake />} orientation="vertical" defaultChecked>
            Vertical, selected
          </Chip>
          <Chip size="md" variant="base" icon={<Snowflake />} orientation="vertical" defaultChecked dirty>
            Vertical, selected, dirty
          </Chip>
          <Chip size="md" variant="base" icon={<Snowflake />} disabled>
            Icon, disabled
          </Chip>
          <Chip size="md" variant="base" dirty disabled>
            Dirty, disabled
          </Chip>
        </Row>
      </Demo>

      <Demo
        title="In a group"
        note="Multi-select checkboxes, then single-select radios sharing a name. A changed activity is dirty until you save."
      >
        <fieldset className="showcase-row">
          <legend className="visually-hidden">Activities</legend>
          {ACTIVITIES.map(({ value, label, icon }) => (
            <Chip
              key={value}
              size="md"
              variant="base"
              name="activity"
              value={value}
              icon={icon}
              checked={activities.includes(value)}
              dirty={activities.includes(value) !== savedActivities.includes(value)}
              onChange={() => toggleActivity(value)}
            >
              {label}
            </Chip>
          ))}
          <Button size="md" variant="ghost" disabled={!changed} onClick={() => setSavedActivities(activities)}>
            Save
          </Button>
        </fieldset>
        <fieldset className="showcase-row">
          <legend className="visually-hidden">Difficulty</legend>
          {DIFFICULTIES.map((difficulty) => (
            <Chip
              key={difficulty}
              size="md"
              variant="base"
              type="radio"
              name="difficulty"
              value={difficulty}
              defaultChecked={difficulty === 'Moderate'}
            >
              {difficulty}
            </Chip>
          ))}
        </fieldset>
      </Demo>
    </Specimen>
  )
}
