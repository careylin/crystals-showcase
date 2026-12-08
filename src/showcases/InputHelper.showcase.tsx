import { Demo, Row, Specimen } from './kit'
import { Checkbox, ChoiceGroup, NumberInput, TextInput } from '@careylin/crystals'


export default function InputHelperShowcase() {
  return (
    <Specimen
      eyebrow="No. 026 · Signals / Messages / Tabular"
      name="InputHelper"
      binomial="Helperia subtilis"
      note="Helper text under a field or a group of choices. It has no size prop. Its text follows the nearest data-size, which these demos set on a wrapper."
    >

      <Demo
        title="In context"
        note="TextInput, NumberInput and ChoiceGroup each take it as helperText. It always sits under the field or the last item, never under the label."
      >
        <Row>
          <TextInput
            size="md"
            variant="base"
            label="TextInput"
            placeholder="you@example.com"
            helperText="We'll never share your email."
          />
          <NumberInput
            size="md"
            variant="base"
            label="NumberInput"
            defaultValue={1}
            min={1}
            max={10}
            helperText="Between 1 and 10."
          />
        </Row>
        <div className="showcase-grid choice-list">
          <ChoiceGroup
            size="md"
            label="ChoiceGroup"
            helperText="A helper long enough to wrap onto a second line under the last item."
          >
            <Checkbox size="md" variant="base" defaultChecked>
              Option A
            </Checkbox>
            <Checkbox size="md" variant="base">
              Option B
            </Checkbox>
          </ChoiceGroup>
        </div>
      </Demo>

      <Demo
        title="Invalid"
        note="Every field that takes helperText also takes invalid, which turns the helper negative and marks the field. InputHelper takes the same prop for any other use."
      >
        <Row>
          <TextInput
            size="md"
            variant="base"
            label="TextInput"
            defaultValue="moss.agate@"
            helperText="Enter a full email address."
            invalid
          />
          <NumberInput
            size="md"
            variant="base"
            label="NumberInput"
            defaultValue={120}
            min={1}
            max={10}
            helperText="Between 1 and 10."
            invalid
          />
        </Row>
      </Demo>
    </Specimen>
  )
}
