import { Button, Checkbox, ChoiceGroup, Radio, Select, Switch, Textarea, TextInput, VARIANTS } from '@careylin/crystals'
import type { PaneDefinition } from '../Pane'
import styles from './panes.module.css'
import { CHOICE } from './variants'

export const fieldNotes: PaneDefinition = {
  id: 'field-notes',
  name: 'Field notes',
  kind: 'Forms',
  note: 'A specimen record: text fields, a choice or two, and the buttons that file it.',
  render: ({ size, variant }) => (
    <div className={styles.form}>
      <TextInput size={size} variant={variant('TextInput', VARIANTS)} label="Common name" defaultValue="Moss agate" />
      <Select size={size} variant={variant('Select', VARIANTS)} label="Habitat" defaultValue="riverbed">
        <option value="riverbed">Riverbeds</option>
        <option value="cave">Caves</option>
        <option value="geode">Inside a geode</option>
      </Select>
      <Textarea
        size={size}
        variant={variant('Textarea', VARIANTS)}
        label="Observations"
        rows={3}
        defaultValue="Found under a fern. Glows faintly when nobody is looking."
      />
      <ChoiceGroup size={size} label="Lustre">
        <Radio size={size} variant={variant('Radio', CHOICE)} name="lustre" value="vitreous" defaultChecked>
          Vitreous
        </Radio>
        <Radio size={size} variant={variant('Radio', CHOICE)} name="lustre" value="waxy">
          Waxy
        </Radio>
        <Radio size={size} variant={variant('Radio', CHOICE)} name="lustre" value="dull">
          Dull
        </Radio>
      </ChoiceGroup>
      <Checkbox size={size} variant={variant('Checkbox', CHOICE)} defaultChecked>
        Handle with gloves
      </Checkbox>
      <Switch size={size} defaultChecked>
        Visible to visitors
      </Switch>
      <div className={styles.row}>
        <Button size={size} variant={variant('Button', VARIANTS, 'primary')}>
          File it
        </Button>
        <Button size={size} variant={variant('Button', VARIANTS, 'ghost')}>
          Discard
        </Button>
      </div>
    </div>
  ),
}
