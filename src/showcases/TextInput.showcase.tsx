import { Demo, Row, Column, Specimen } from './kit'
import { SIZES, TextInput, VARIANTS } from '@careylin/crystals'

export default function TextInputShowcase() {
  return (
    <Specimen
      eyebrow="No. 004 · Controls / Entry / Rounded"
      name="TextInput"
      binomial="Inputa scriptoria"
      note="Single-line text. Ghost has no fill or border at rest; hover or focus it to show them. Mark a wrong value with invalid and say why in helperText."
    >
      <Demo title="Sizes">
        <Row>
          {SIZES.map((size) => (
            <TextInput key={size} size={size} variant="base" aria-label={size} placeholder={size} />
          ))}
        </Row>
      </Demo>

      <Demo title="Variants">
        <Row>
          {VARIANTS.map((variant) => (
            <TextInput key={variant} size="md" variant={variant} aria-label={variant} placeholder={variant} />
          ))}
        </Row>
      </Demo>

      <Demo
        title="Options"
        note="Each one alone, at md and base. Description and left-aligned label need a label, so they come with one."
      >
        <Column>
          <TextInput size="md" variant="base" label="Label" placeholder="you@example.com" />
          <TextInput
            size="md"
            variant="base"
            label="Description"
            description="Sits directly under the label."
            placeholder="you@example.com"
          />
          <TextInput
            size="md"
            variant="base"
            aria-label="Helper text"
            placeholder="Helper text"
            helperText="Always sits under the field."
          />
          <TextInput size="md" variant="base" labelPosition="left" label="Left label" placeholder="you@example.com" />
          <TextInput size="md" variant="base" aria-label="Disabled" defaultValue="Disabled" disabled />
          <TextInput
            size="md"
            variant="base"
            aria-label="Invalid"
            defaultValue="moss.agate@"
            helperText="Enter a full email address."
            invalid
          />
        </Column>
      </Demo>

      <Demo
        title="Invalid"
        note="Every variant, with the message in helperText. The border stays negative on focus, and ghost shows it at rest."
      >
        <Row>
          {VARIANTS.map((variant) => (
            <TextInput
              key={variant}
              size="md"
              variant={variant}
              aria-label={`Invalid ${variant}`}
              defaultValue={variant}
              helperText="Not a valid value."
              invalid
            />
          ))}
        </Row>
      </Demo>

      <Demo title="Combinations">
        <Column>
          <TextInput
            size="md"
            variant="base"
            label="Label and helper"
            placeholder="you@example.com"
            helperText="We'll never share your email."
          />
          <TextInput
            size="md"
            variant="base"
            label="Description and helper"
            description="Can't be changed after you order."
            placeholder="(555) 555-5555"
            helperText="Include the area code."
          />
          <TextInput
            size="md"
            variant="base"
            labelPosition="left"
            label="Left label and helper"
            placeholder="(555) 555-5555"
            helperText="Include the area code."
          />
          <TextInput
            size="md"
            variant="base"
            labelPosition="left"
            label="Left, description, helper"
            description="Can't be changed after you order."
            placeholder="(555) 555-5555"
            helperText="Include the area code."
          />
          <TextInput
            size="md"
            variant="base"
            label="Disabled with helper"
            defaultValue="you@example.com"
            helperText="Managed by your organization."
            disabled
          />
        </Column>
      </Demo>
    </Specimen>
  )
}
