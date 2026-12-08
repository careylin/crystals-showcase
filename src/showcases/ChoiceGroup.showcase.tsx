import { useState } from 'react'
import { Demo, Specimen } from './kit'
import {
  Card,
  Checkbox,
  ChoiceGroup,
  Radio,
  type Size,
  SIZES,
  Switch,
} from '@careylin/crystals'

const PLANS = ['Free', 'Pro', 'Team']

/** Two Checkboxes to fill a group. The items take the same size as the group. */
function Items({ size }: { size: Size }) {
  return (
    <>
      <Checkbox size={size} variant="base" defaultChecked>
        Option A
      </Checkbox>
      <Checkbox size={size} variant="base">
        Option B
      </Checkbox>
    </>
  )
}

export default function ChoiceGroupShowcase() {
  const [plan, setPlan] = useState('Pro')

  return (
    <Specimen
      eyebrow="No. 023 · Controls / Selection / Tabular"
      name="ChoiceGroup"
      binomial="Choicea congregans"
      note="A fieldset for Checkboxes, Radios or Switches, with an optional description and helper text. Its size sets the group's label and helper text; each item keeps its own. Without a label, name it with an aria-label."
    >
      <Demo title="Sizes">
        {SIZES.map((size) => (
          <ChoiceGroup key={size} className="choice-list" size={size} label={size} helperText="Under the last item.">
            <Items size={size} />
          </ChoiceGroup>
        ))}
      </Demo>

      <Demo
        title="Options"
        note="Each one alone, at md. Description needs a label, so it comes with one. Disabled disables every item inside."
      >
        <ChoiceGroup className="choice-list" size="md" label="Label">
          <Items size="md" />
        </ChoiceGroup>
        <ChoiceGroup className="choice-list" size="md" label="Description" description="Sits directly under the label.">
          <Items size="md" />
        </ChoiceGroup>
        <ChoiceGroup className="choice-list" size="md" aria-label="Helper text" helperText="Sits under the last item.">
          <Items size="md" />
        </ChoiceGroup>
        <ChoiceGroup className="choice-list" size="md" aria-label="No visible label">
          <Items size="md" />
        </ChoiceGroup>
        <ChoiceGroup className="choice-list" size="md" label="Disabled" disabled>
          <Items size="md" />
        </ChoiceGroup>
      </Demo>

      <Demo title="Combinations" note="Disabled dims the items, but not the group's label or helper text.">
        <ChoiceGroup className="choice-list" size="md" label="Label and helper" helperText="You can change this later.">
          <Items size="md" />
        </ChoiceGroup>
        <ChoiceGroup
          className="choice-list"
          size="md"
          label="Label, description and helper"
          description="Sits directly under the label."
          helperText="You can change this later."
        >
          <Items size="md" />
        </ChoiceGroup>
        <ChoiceGroup
          className="choice-list"
          size="md"
          label="Disabled with helper"
          helperText="Managed by your organization."
          disabled
        >
          <Items size="md" />
        </ChoiceGroup>
        <ChoiceGroup
          className="choice-list"
          size="md"
          label="A label long enough to wrap onto a second line"
          description="A description long enough to wrap onto a second line under the label"
          helperText="A helper long enough to wrap onto a second line under the last item"
        >
          <Items size="md" />
        </ChoiceGroup>
      </Demo>

      <Demo
        title="Controlled"
        note="Radios in a group share a name. The helper text shows the live value."
      >
        <ChoiceGroup className="choice-list" size="md" label="Plan" helperText={`Selected: ${plan}.`}>
          {PLANS.map((name) => (
            <Radio
              key={name}
              size="md"
              variant="tertiary"
              name="choicegroup-plan"
              value={name}
              checked={plan === name}
              onChange={() => setPlan(name)}
            >
              {name}
            </Radio>
          ))}
        </ChoiceGroup>
      </Demo>

      <Demo title="In context" note="Two groups of different kinds in one Card: Switches, then Checkboxes." className="choice-list">
        <Card>
          <ChoiceGroup size="md" label="Notify me by" description="Pick every channel you use.">
            <Switch size="md" defaultChecked>
              Email
            </Switch>
            <Switch size="md">SMS</Switch>
          </ChoiceGroup>
          <ChoiceGroup size="md" label="Include" helperText="You can change this later.">
            <Checkbox size="md" variant="base" defaultChecked>
              Mentions
            </Checkbox>
            <Checkbox size="md" variant="base">
              Replies
            </Checkbox>
          </ChoiceGroup>
        </Card>
      </Demo>
    </Specimen>
  )
}
