import { Bike, Car, Footprints } from 'lucide-react'
import { FieldRow, NumberInput, SegmentedControl, Select, Switch, VARIANTS } from '@careylin/crystals'
import type { PaneDefinition } from '../Pane'
import { OpacitySlider } from './OpacitySlider'
import styles from './panes.module.css'
import { CHOICE } from './variants'

const ROUTING_OPTIONS = [
  { value: 'driving', label: <Car />, 'aria-label': 'Driving' },
  { value: 'cycling', label: <Bike />, 'aria-label': 'Cycling' },
  { value: 'walking', label: <Footprints />, 'aria-label': 'Walking' },
] as const

export const inspector: PaneDefinition = {
  id: 'inspector',
  name: 'Inspector',
  kind: 'Settings',
  note: 'Label-and-value rows, as in a property panel. The controls are ghosts until you reach for them.',
  render: ({ size, variant }) => (
    <div className={styles.panel}>
      <FieldRow size={size} label="Routing">
        <SegmentedControl
          size={size}
          variant={variant('SegmentedControl', CHOICE, 'ghost')}
          aria-label="Routing"
          options={ROUTING_OPTIONS}
          defaultValue="walking"
        />
      </FieldRow>
      <FieldRow size={size} label="Opacity">
        <OpacitySlider size={size} />
      </FieldRow>
      <FieldRow size={size} label="Width">
        <NumberInput size={size} variant={variant('NumberInput', VARIANTS, 'ghost')} aria-label="Width" defaultValue={4} />
      </FieldRow>
      <FieldRow size={size} label="Style">
        <Select size={size} variant={variant('Select', VARIANTS, 'ghost')} aria-label="Style" defaultValue="solid">
          <option value="solid">Solid</option>
          <option value="dashed">Dashed</option>
          <option value="dotted">Dotted</option>
        </Select>
      </FieldRow>
      <FieldRow size={size} label="Visible">
        <Switch size={size} aria-label="Visible" defaultChecked />
      </FieldRow>
    </div>
  ),
}
