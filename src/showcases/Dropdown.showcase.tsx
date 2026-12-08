import { Snowflake } from 'lucide-react'
import { Demo, Row, Specimen } from './kit'
import {
  Dropdown,
  FieldRow,
  SIZES,
  Text,
  VARIANTS,
} from '@careylin/crystals'

export default function DropdownShowcase() {
  return (
    <Specimen
      eyebrow="No. 007 · Controls / Selection / Rounded"
      name="Dropdown"
      binomial="Dropdownia descendens"
      note="Only the trigger: wire it to a menu with onClick and aria-expanded. Ghost has no fill or border at rest; hover, focus or open it to show them, stretched to fill the row."
    >
      <Demo title="Sizes">
        <Row>
          {SIZES.map((size) => (
            <Dropdown key={size} size={size} variant="base">
              {size}
            </Dropdown>
          ))}
        </Row>
      </Demo>

      <Demo title="Variants">
        <Row>
          {VARIANTS.map((variant) => (
            <Dropdown key={variant} size="md" variant={variant}>
              {variant}
            </Dropdown>
          ))}
        </Row>
      </Demo>

      <Demo title="Options" note="Each one alone, at md and base.">
        <Row>
          <Dropdown size="md" variant="base" icon={<Snowflake />}>
            Leading icon
          </Dropdown>
          <Dropdown size="md" variant="base">
            <Text color="tertiary">Prefix</Text> Value
          </Dropdown>
          <Dropdown size="md" variant="base" disabled>
            Disabled
          </Dropdown>
        </Row>
      </Demo>

      <Demo title="Combinations">
        <Row>
          <Dropdown size="md" variant="base" icon={<Snowflake />}>
            <Text color="tertiary">Sort by</Text> Icon and prefix
          </Dropdown>
          <Dropdown size="md" variant="base" icon={<Snowflake />} disabled>
            Disabled with icon
          </Dropdown>
          <Dropdown size="md" variant="base" disabled>
            <Text color="tertiary">Sort by</Text> Disabled with prefix
          </Dropdown>
        </Row>
        <div className="showcase-grid choice-list">
          <Dropdown size="md" variant="base" icon={<Snowflake />}>
            A label long enough to be cut off with an ellipsis
          </Dropdown>
        </div>
      </Demo>

      <Demo
        title="In a group"
        note="Ghost in a FieldRow hugs its label at rest. Expanded shows the open look: the base fill and border, stretched to the row."
      >
        <div className="showcase-grid field-list">
          <FieldRow label="Display">
            <Dropdown size="md" variant="ghost">
              Resting
            </Dropdown>
          </FieldRow>
          <FieldRow label="Display">
            <Dropdown size="md" variant="ghost" aria-expanded="true">
              Expanded
            </Dropdown>
          </FieldRow>
          <FieldRow label="Style">
            <Dropdown size="md" variant="ghost" icon={<Snowflake />}>
              With icon
            </Dropdown>
          </FieldRow>
        </div>
      </Demo>
    </Specimen>
  )
}
