import { useState } from 'react'
import { Demo, Row, Specimen } from './kit'
import { SIZES, Switch } from '@careylin/crystals'

export default function SwitchShowcase() {
  const [email, setEmail] = useState(true)
  const [sms, setSms] = useState(false)

  return (
    <Specimen
      eyebrow="No. 010 · Controls / Selection / Rounded"
      name="Switch"
      binomial="Switchia alternans"
      note="On its own it's just the switch, named with an aria-label. With a label it becomes a full-width row: the text on the left, the switch on the right, and the whole row toggles it."
    >
      <Demo title="Sizes" note="The track is sized from the control's icon size, and the label follows the size too.">
        <div className="showcase-grid choice-list">
          {SIZES.map((size) => (
            <Switch key={size} size={size}>
              {size}
            </Switch>
          ))}
        </div>
      </Demo>

      <Demo title="Options" note="Each one alone, at md. Description needs a label, so it comes with one.">
        <Row>
          <Switch size="md" aria-label="No visible label" />
        </Row>
        <div className="showcase-grid choice-list">
          <Switch size="md" defaultChecked>
            Checked
          </Switch>
          <Switch size="md" disabled>
            Disabled
          </Switch>
          <Switch size="md" description="Sits directly under the label.">
            Description
          </Switch>
        </div>
      </Demo>

      <Demo title="Combinations">
        <Row>
          <Switch size="md" aria-label="No visible label, checked" defaultChecked />
          <Switch size="md" aria-label="No visible label, disabled" disabled />
          <Switch size="md" aria-label="No visible label, checked and disabled" defaultChecked disabled />
        </Row>
        <div className="showcase-grid choice-list">
          <Switch size="md" defaultChecked disabled>
            Checked and disabled
          </Switch>
          <Switch size="md" defaultChecked description="Sits directly under the label.">
            Checked with description
          </Switch>
          <Switch size="md" disabled defaultChecked description="Managed by your organization.">
            Disabled with description
          </Switch>
          <Switch size="md" description="A description long enough to wrap onto a second line under the label.">
            A label long enough to wrap onto a second line beside the switch
          </Switch>
        </div>
      </Demo>

      <Demo title="Controlled" note="Each row's description shows its live value.">
        <div className="showcase-grid choice-list">
          <Switch size="md" checked={email} onChange={(event) => setEmail(event.target.checked)} description={email ? 'On' : 'Off'}>
            Email
          </Switch>
          <Switch size="md" checked={sms} onChange={(event) => setSms(event.target.checked)} description={sms ? 'On' : 'Off'}>
            SMS
          </Switch>
        </div>
      </Demo>
    </Specimen>
  )
}
