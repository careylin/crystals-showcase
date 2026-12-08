import { Demo, Row, Specimen } from './kit'
import { FieldRow, Select, SIZES, VARIANTS } from '@careylin/crystals'

const OTHER_OPTIONS = ['Option B', 'Option C']

const STYLES = ['Regular', 'Italic', 'Condensed']

/** The first option is the visible caption; the rest fill out the menu. */
function Options({ first }: { first: string }) {
  return (
    <>
      <option>{first}</option>
      {OTHER_OPTIONS.map((option) => (
        <option key={option}>{option}</option>
      ))}
    </>
  )
}

export default function SelectShowcase() {
  return (
    <Specimen
      eyebrow="No. 008 · Controls / Selection / Rounded"
      name="Select"
      binomial="Selectus nativus"
      note="A native select with a chevron. Without a label it needs an aria-label. Ghost has no fill or border at rest and hugs the chosen option; hover or focus it to show them, stretched to fill the row."
    >
      <Demo title="Sizes">
        <Row>
          {SIZES.map((size) => (
            <Select key={size} size={size} variant="base" aria-label={size}>
              <Options first={size} />
            </Select>
          ))}
        </Row>
      </Demo>

      <Demo title="Variants">
        <Row>
          {VARIANTS.map((variant) => (
            <Select key={variant} size="md" variant={variant} aria-label={variant}>
              <Options first={variant} />
            </Select>
          ))}
        </Row>
      </Demo>

      <Demo
        title="Options"
        note="Each one alone, at md and base. Description and left-aligned label need a label, so they come with one."
      >
        <Row>
          <Select size="md" variant="base" label="Label">
            <Options first="Option A" />
          </Select>
          <Select size="md" variant="base" label="Description" description="Sits directly under the label.">
            <Options first="Option A" />
          </Select>
          <Select size="md" variant="base" aria-label="Helper text" helperText="Always sits under the field.">
            <Options first="Helper text" />
          </Select>
          <Select size="md" variant="base" labelPosition="left" label="Left label">
            <Options first="Option A" />
          </Select>
          <Select size="md" variant="base" aria-label="Disabled" disabled>
            <Options first="Disabled" />
          </Select>
          <Select size="md" variant="base" aria-label="Invalid" helperText="Pick a style to continue." invalid>
            <Options first="Invalid" />
          </Select>
        </Row>
      </Demo>

      <Demo title="Combinations">
        <Row>
          <Select size="md" variant="base" label="Label and helper" helperText="You can change this later.">
            <Options first="Option A" />
          </Select>
          <Select
            size="md"
            variant="base"
            label="Description and helper"
            description="Applies to new items only."
            helperText="You can change this later."
          >
            <Options first="Option A" />
          </Select>
          <Select
            size="md"
            variant="base"
            labelPosition="left"
            label="Left label and helper"
            helperText="You can change this later."
          >
            <Options first="Option A" />
          </Select>
          <Select
            size="md"
            variant="base"
            labelPosition="left"
            label="Left, description, helper"
            description="Applies to new items only."
            helperText="You can change this later."
          >
            <Options first="Option A" />
          </Select>
          <Select
            size="md"
            variant="base"
            label="Disabled with helper"
            helperText="Managed by your organization."
            disabled
          >
            <Options first="Option A" />
          </Select>
        </Row>
      </Demo>

      <Demo
        title="In a group"
        note="In a FieldRow, named with an aria-label. Ghost hugs the chosen option at rest; base fills the row."
      >
        <div className="showcase-grid field-list">
          <FieldRow label="Style">
            <Select size="md" variant="ghost" aria-label="Style" defaultValue="Regular">
              {STYLES.map((style) => (
                <option key={style}>{style}</option>
              ))}
            </Select>
          </FieldRow>
          <FieldRow label="Style">
            <Select size="md" variant="base" aria-label="Style" defaultValue="Regular">
              {STYLES.map((style) => (
                <option key={style}>{style}</option>
              ))}
            </Select>
          </FieldRow>
        </div>
      </Demo>
    </Specimen>
  )
}
