import { Badge, Callout, Chip, Progress, Tag } from '@careylin/crystals'
import type { PaneDefinition } from '../Pane'
import styles from './panes.module.css'
import { CHOICE, TABULAR } from './variants'

export const labels: PaneDefinition = {
  id: 'labels',
  name: 'Labels and messages',
  kind: 'Labels',
  note: 'Chips, tags and badges, with a callout and a progress bar. Most of these take a tone, not a variant, so they answer to size alone.',
  render: ({ size, variant }) => (
    <div className={styles.stack}>
      <div className={styles.row}>
        <Chip size={size} variant={variant('Chip', CHOICE)} defaultChecked>
          Quartz
        </Chip>
        <Chip size={size} variant={variant('Chip', CHOICE)}>
          Amethyst
        </Chip>
        <Chip size={size} variant={variant('Chip', CHOICE)}>
          Obsidian
        </Chip>
      </div>
      <div className={styles.row}>
        <Tag size={size} variant={variant('Tag', TABULAR)}>
          Igneous
        </Tag>
        <Tag size={size} variant={variant('Tag', TABULAR)}>
          Sedimentary
        </Tag>
        <Badge size={size} tone="positive">
          Catalogued
        </Badge>
        <Badge size={size} tone="caution">
          Fragile
        </Badge>
      </div>
      <Callout size={size} tone="info" title="Freshly unearthed">
        Three specimens are waiting for labels.
      </Callout>
      <Progress size={size} aria-label="Labelled so far" value={60} />
    </div>
  ),
}
