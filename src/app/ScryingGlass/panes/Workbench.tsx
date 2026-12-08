import { ArrowDownWideNarrow, Filter, LayoutGrid, List, Search } from 'lucide-react'
import { Badge, Button, Dropdown, IconButton, SegmentedControl, TabBar, VARIANTS } from '@careylin/crystals'
import type { PaneDefinition } from '../Pane'
import styles from './panes.module.css'
import { CHOICE, TABULAR } from './variants'

const TABS = [
  { value: 'specimens', label: 'Specimens' },
  { value: 'notes', label: 'Notes' },
  { value: 'map', label: 'Map' },
] as const

const LAYOUT_OPTIONS = [
  { value: 'grid', label: <LayoutGrid />, 'aria-label': 'Grid' },
  { value: 'list', label: <List />, 'aria-label': 'List' },
] as const

export const workbench: PaneDefinition = {
  id: 'workbench',
  name: 'Workbench',
  kind: 'Actions',
  note: 'Tabs, a layout switch, a sort menu and icon buttons sharing one bar.',
  render: ({ size, variant }) => (
    <div className={styles.stack}>
      <TabBar size={size} variant={variant('TabBar', TABULAR)} aria-label="Collection" items={TABS} defaultValue="specimens" />
      <div className={styles.row}>
        <SegmentedControl
          size={size}
          variant={variant('SegmentedControl', CHOICE)}
          aria-label="Layout"
          options={LAYOUT_OPTIONS}
          defaultValue="grid"
        />
        <Dropdown size={size} variant={variant('Dropdown', VARIANTS)} icon={<ArrowDownWideNarrow />}>
          Newest first
        </Dropdown>
        <span className={styles.spacer} />
        <IconButton size={size} variant={variant('IconButton', VARIANTS, 'ghost')} aria-label="Search">
          <Search />
        </IconButton>
        <IconButton size={size} variant={variant('IconButton', VARIANTS, 'ghost')} aria-label="Filter">
          <Filter />
        </IconButton>
        <Button
          size={size}
          variant={variant('Button', VARIANTS, 'base')}
          trailing={
            <Badge size={size} tone="info" emphasis="strong" dot={false}>
              12
            </Badge>
          }
        >
          Collect
        </Button>
      </div>
    </div>
  ),
}
