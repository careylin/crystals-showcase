import { Demo, Specimen } from './kit'
import { SIZES, Textarea, VARIANTS } from '@careylin/crystals'

const CODE = '{\n  "Green": {\n    "50": "#eef7ed",\n    "500": "#4da330"\n  }\n}'

export default function TextareaShowcase() {
  return (
    <Specimen
      eyebrow="No. 041 · Controls / Entry / Rounded"
      name="Textarea"
      binomial="Textarea prolixa"
      note="Ghost has no fill or border at rest; hover or focus it to show them."
    >
      <Demo title="Sizes" className="choice-list">
        {SIZES.map((size) => (
          <Textarea key={size} size={size} variant="base" rows={2} aria-label={size} placeholder={size} />
        ))}
      </Demo>

      <Demo title="Variants" className="choice-list">
        {VARIANTS.map((variant) => (
          <Textarea key={variant} size="md" variant={variant} rows={2} aria-label={variant} placeholder={variant} />
        ))}
      </Demo>

      <Demo
        title="Options"
        className="choice-list"
        note="Each one alone, at md and base. Description and left-aligned label need a label, so they come with one."
      >
        <Textarea size="md" variant="base" label="Label" placeholder="Tell us what you saw." />
        <Textarea
          size="md"
          variant="base"
          label="Description"
          description="Sits directly under the label."
          placeholder="Tell us what you saw."
        />
        <Textarea
          size="md"
          variant="base"
          aria-label="Helper text"
          placeholder="Helper text"
          helperText="Always sits under the field."
        />
        <Textarea size="md" variant="base" labelPosition="left" label="Left label" placeholder="Tell us what you saw." />
        <Textarea
          size="md"
          variant="base"
          aria-label="Mono"
          mono
          wrap="off"
          defaultValue={CODE}
          helperText="Mono, with wrap off."
        />
        <Textarea
          size="md"
          variant="base"
          aria-label="Fixed height"
          resize="none"
          rows={2}
          placeholder="Fixed height"
          helperText="No drag handle."
        />
        <Textarea size="md" variant="base" aria-label="Disabled" defaultValue="Disabled" disabled />
        <Textarea
          size="md"
          variant="base"
          aria-label="Invalid"
          defaultValue="Too short."
          helperText="Write at least two sentences."
          invalid
        />
      </Demo>

      <Demo title="Combinations" className="choice-list">
        <Textarea
          size="md"
          variant="base"
          label="Label and helper"
          placeholder="Tell us what you saw."
          helperText="A sentence or two is plenty."
        />
        <Textarea
          size="md"
          variant="base"
          label="Description and helper"
          description="Shown on the public record."
          placeholder="Tell us what you saw."
          helperText="Up to 500 characters."
        />
        <Textarea
          size="md"
          variant="base"
          labelPosition="left"
          label="Left label and helper"
          placeholder="Tell us what you saw."
          helperText="A sentence or two is plenty."
        />
        <Textarea
          size="md"
          variant="base"
          labelPosition="left"
          label="Left, description, helper"
          description="Shown on the public record."
          placeholder="Tell us what you saw."
          helperText="Up to 500 characters."
        />
        <Textarea
          size="md"
          variant="base"
          label="Mono with label and helper"
          mono
          wrap="off"
          defaultValue={CODE}
          helperText="Paste JSON, TypeScript or CSS."
        />
        <Textarea
          size="md"
          variant="base"
          label="Disabled with helper"
          defaultValue="Managed by your organization."
          helperText="Contact an admin to change it."
          disabled
        />
      </Demo>
    </Specimen>
  )
}
