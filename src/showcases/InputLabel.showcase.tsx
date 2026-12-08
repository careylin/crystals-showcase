import { useId } from 'react'
import { Demo, Row, Specimen } from './kit'
import {
  Checkbox,
  InputLabel,
  SIZES,
  Switch,
  TextInput,
} from '@careylin/crystals'

export default function InputLabelShowcase() {
  const id = useId()
  const optionField = `${id}-option-field`
  const optionLabel = `${id}-option-label`
  const comboField = `${id}-combo-field`
  const comboLabel = `${id}-combo-label`
  const comboDescription = `${id}-combo-description`

  return (
    <Specimen
      eyebrow="No. 027 · Signals / Labels / Tabular"
      name="InputLabel"
      binomial="Labelia nominans"
      note="The text beside a field: a label, with an optional description under it. It has no size prop. Its text follows the nearest data-size, which these demos set on a wrapper."
    >
      <Demo title="Sizes">
        <Row>
          {SIZES.map((size) => (
            <div key={size} data-size={size}>
              <InputLabel>{size}</InputLabel>
            </div>
          ))}
        </Row>
      </Demo>

      <Demo
        title="Options"
        note="Each one alone, at md. A label element points at a field, so it comes with one."
      >
        <div className="showcase-grid choice-list" data-size="md">
          <InputLabel description="Sits directly under the label.">Description</InputLabel>
          <InputLabel as="label" htmlFor={optionField} id={optionLabel}>
            Label element
          </InputLabel>
          <TextInput
            id={optionField}
            size="md"
            variant="base"
            aria-labelledby={optionLabel}
            placeholder="you@example.com"
          />
        </div>
      </Demo>

      <Demo
        title="Combinations"
        note="The label element with a description, wired to its field by id. A long label and description wrap inside the column."
      >
        <div className="showcase-grid choice-list" data-size="md">
          <InputLabel description="A description long enough to wrap onto a second line under the label">
            A label long enough to wrap onto a second line
          </InputLabel>
          <InputLabel
            as="label"
            htmlFor={comboField}
            id={comboLabel}
            description="Can't be changed after you order."
            descriptionId={comboDescription}
          >
            Label element and description
          </InputLabel>
          <TextInput
            id={comboField}
            size="md"
            variant="base"
            aria-labelledby={comboLabel}
            aria-describedby={comboDescription}
            placeholder="(555) 555-5555"
          />
        </div>
      </Demo>

      <Demo
        title="In context"
        note="Checkbox and Switch wrap it in their own label. TextInput uses the label element."
      >
        <div className="showcase-grid choice-list">
          <Checkbox size="md" variant="base" description="Set of guidelines and resources">
            Checkbox
          </Checkbox>
          <Switch size="md" description="Sits directly under the label.">
            Switch
          </Switch>
          <TextInput
            size="md"
            variant="base"
            label="TextInput"
            description="Says more about what to enter."
            placeholder="you@example.com"
          />
        </div>
      </Demo>
    </Specimen>
  )
}
