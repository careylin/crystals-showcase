import type { PaneDefinition } from '../Pane'
import { fieldNotes } from './FieldNotes'
import { ghostFields } from './GhostFields'
import { inspector } from './Inspector'
import { labels } from './Labels'
import { workbench } from './Workbench'

/** The panes, in page order. Their numbers (Pane I, II…) follow this order. */
export const PANES: readonly PaneDefinition[] = [fieldNotes, workbench, ghostFields, inspector, labels]
