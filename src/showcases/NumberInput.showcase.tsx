import { useState } from 'react'
import { Demo, Row, Specimen } from './kit'
import { NumberInput, SIZES, VARIANTS } from '@careylin/crystals'

export default function NumberInputShowcase() {
  const [quantity, setQuantity] = useState('3')
  const [committed, setCommitted] = useState('3')

  return (
    <Specimen
      eyebrow="No. 009 · Controls / Entry / Rounded"
      name="NumberInput"
      binomial="Numerus gradatus"
      note="The steppers and the arrow keys change the value by its step, within min and max. Ghost has no fill or border at rest; hover or focus it to show them."
    >
      <Demo
        title="Sizes"
        note="Stacked, then inline. The inline stepper changes shape with size: xs and sm use full-height segments, md and up nest small buttons inside the field."
      >
        <Row>
          {SIZES.map((size) => (
            <NumberInput key={size} size={size} variant="base" aria-label={size} placeholder={size} />
          ))}
        </Row>
        <Row>
          {SIZES.map((size) => (
            <NumberInput
              key={size}
              size={size}
              variant="base"
              stepper="inline"
              aria-label={`${size}, inline stepper`}
              placeholder={size}
            />
          ))}
        </Row>
      </Demo>

      <Demo title="Variants">
        <Row>
          {VARIANTS.map((variant) => (
            <NumberInput key={variant} size="md" variant={variant} aria-label={variant} placeholder={variant} />
          ))}
        </Row>
      </Demo>

      <Demo
        title="Options"
        note="Each one alone, at md and base. Description and left-aligned label need a label, so they come with one."
      >
        <Row>
          <NumberInput size="md" variant="base" label="Label" defaultValue={1} min={0} max={99} />
          <NumberInput
            size="md"
            variant="base"
            label="Description"
            description="Sits directly under the label."
            defaultValue={1}
            min={0}
            max={99}
          />
          <NumberInput
            size="md"
            variant="base"
            aria-label="Helper text"
            placeholder="Helper text"
            helperText="Always sits under the field."
          />
          <NumberInput size="md" variant="base" labelPosition="left" label="Left label" defaultValue={1} min={0} max={99} />
          <NumberInput size="md" variant="base" stepper="inline" aria-label="Inline stepper" placeholder="Inline stepper" />
          <NumberInput size="md" variant="base" label="Commit on blur" defaultValue={1} min={0} max={99} commitOnBlur />
          <NumberInput size="md" variant="base" aria-label="Disabled" placeholder="Disabled" disabled />
          <NumberInput
            size="md"
            variant="base"
            aria-label="Invalid"
            defaultValue={120}
            min={0}
            max={99}
            helperText="Up to 99 per order."
            invalid
          />
        </Row>
      </Demo>

      <Demo title="Combinations">
        <Row>
          <NumberInput
            size="md"
            variant="base"
            label="Label and helper"
            helperText="Up to 99 per order."
            defaultValue={1}
            min={0}
            max={99}
          />
          <NumberInput
            size="md"
            variant="base"
            label="Description and helper"
            description="Counted per person."
            helperText="Up to 99 per order."
            defaultValue={1}
            min={0}
            max={99}
          />
          <NumberInput
            size="md"
            variant="base"
            labelPosition="left"
            label="Left label and helper"
            helperText="Up to 99 per order."
            defaultValue={1}
            min={0}
            max={99}
          />
          <NumberInput
            size="md"
            variant="base"
            stepper="inline"
            label="Inline with label"
            defaultValue={11}
            min={2}
            max={24}
          />
          <NumberInput
            size="md"
            variant="base"
            label="Disabled with helper"
            helperText="Managed by your organization."
            defaultValue={1}
            disabled
          />
          <NumberInput
            size="md"
            variant="base"
            stepper="inline"
            label="Disabled inline"
            defaultValue={11}
            disabled
          />
        </Row>
      </Demo>

      <Demo title="Controlled" note="Type, step or use the arrow keys. The helper text shows the live value.">
        <Row>
          <NumberInput
            size="md"
            variant="base"
            label="Quantity"
            helperText={`Value: ${quantity}`}
            value={quantity}
            onChange={(event) => setQuantity(event.target.value)}
            min={0}
            max={10}
          />
        </Row>
      </Demo>

      <Demo
        title="Commit on blur"
        note="Type a number: the helper text doesn't change until you press Enter or leave the field. Escape puts the last value back. The steppers and arrow keys commit at once."
      >
        <Row>
          <NumberInput
            size="md"
            variant="base"
            label="Quantity"
            helperText={`Committed: ${committed}`}
            value={committed}
            onChange={(event) => setCommitted(event.target.value)}
            min={0}
            max={99}
            commitOnBlur
          />
        </Row>
      </Demo>
    </Specimen>
  )
}
