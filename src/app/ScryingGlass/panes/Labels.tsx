import { Badge, Button, Callout, Chip, PagedProgress, Progress, Spinner, Tag, Toast } from '@careylin/crystals'
import type { PaneDefinition } from '../Pane'
import styles from './panes.module.css'

// The toast only shows its dismiss button; there's nothing on the plate to dismiss.
const dismiss = () => {}

export const labels: PaneDefinition = {
  id: 'labels',
  name: 'Labels and messages',
  kind: 'Labels',
  note: 'Chips and tags, then the components that take a tone: badges, callouts, a toast, progress bars and spinners. As composed, each wears a tone of its own; turn the tone dial to put them all in one.',
  dial: 'tone',
  render: ({ size, tone }) => (
    <div className={styles.stack}>
      <div className={styles.row}>
        <Chip size={size} defaultChecked>
          Quartz
        </Chip>
        <Chip size={size}>Amethyst</Chip>
        <Chip size={size}>Obsidian</Chip>
        <Tag size={size}>Igneous</Tag>
        <Tag size={size}>Sedimentary</Tag>
      </div>
      <div className={styles.row}>
        <Badge size={size} tone={tone('base')}>
          Unsorted
        </Badge>
        <Badge size={size} tone={tone('muted')}>
          Archived
        </Badge>
        <Badge size={size} tone={tone('positive')}>
          Catalogued
        </Badge>
        <Badge size={size} tone={tone('caution')}>
          Fragile
        </Badge>
        <Badge size={size} tone={tone('negative')}>
          Lost
        </Badge>
        <Badge size={size} tone={tone('info')}>
          On loan
        </Badge>
      </div>
      <Callout
        size={size}
        tone={tone('info')}
        title="Freshly unearthed"
        actions={
          <Button size={size} variant="tertiary">
            Start labelling
          </Button>
        }
      >
        Three specimens are waiting for labels.
      </Callout>
      <Callout size={size} tone={tone('caution')} title="Handle with care">
        Two of them have hairline fractures.
      </Callout>
      <Toast size={size} tone={tone('positive')} title="Specimen catalogued" onDismiss={dismiss}>
        Quartz was added to the collection.
      </Toast>
      <div className={styles.stack}>
        <Progress size={size} tone={tone('positive')} aria-label="Catalogued" value={90} />
        <Progress size={size} tone={tone('caution')} aria-label="Cleaned" value={60} />
        <Progress size={size} tone={tone('negative')} aria-label="Photographed" value={25} />
        <PagedProgress size={size} tone={tone('info')} aria-label="Gallery tour" count={5} current={2} value={0.5} />
      </div>
      <div className={styles.row}>
        <Spinner size={size} tone={tone('info')} aria-label="Scanning" />
        <Spinner size={size} tone={tone('positive')} aria-label="Saving" />
        <Spinner size={size} tone={tone('caution')} aria-label="Waiting" />
        <Spinner size={size} tone={tone('negative')} aria-label="Retrying" />
      </div>
    </div>
  ),
}
