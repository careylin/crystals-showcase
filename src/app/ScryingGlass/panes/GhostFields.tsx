import { Snowflake } from 'lucide-react'
import { Dropdown, FieldRow, Select, VARIANTS } from '@careylin/crystals'
import type { PaneDefinition } from '../Pane'
import styles from './panes.module.css'

const STYLE_OPTIONS = (
  <>
    <option value="regular">Regular</option>
    <option value="italic">Italic</option>
    <option value="condensed">Condensed</option>
  </>
)

export const ghostFields: PaneDefinition = {
  id: 'ghost-fields',
  name: 'Ghost fields',
  kind: 'Fields',
  note: 'Two fields at rest, then the same two as ghosts. A ghost hugs its content; hover or focus it to show the border and fill the row.',
  render: ({ size, variant }) => (
    <div className={styles.panel}>
      <FieldRow size={size} label="Style">
        <Dropdown size={size} variant={variant('Dropdown', VARIANTS)} icon={<Snowflake />}>
          Regular
        </Dropdown>
      </FieldRow>
      <FieldRow size={size} label="Style">
        <Select size={size} variant={variant('Select', VARIANTS)} aria-label="Style" defaultValue="regular">
          {STYLE_OPTIONS}
        </Select>
      </FieldRow>
      <FieldRow size={size} label="Display">
        <Dropdown size={size} variant={variant('Dropdown', VARIANTS, 'ghost')}>
          Standard
        </Dropdown>
      </FieldRow>
      <FieldRow size={size} label="Style">
        <Select size={size} variant={variant('Select', VARIANTS, 'ghost')} aria-label="Style" defaultValue="regular">
          {STYLE_OPTIONS}
        </Select>
      </FieldRow>
    </div>
  ),
}
