import { Plus, Settings } from 'lucide-react'
import { Demo, Row, Specimen } from './kit'
import { Button, IconButton, Tooltip } from '@careylin/crystals'

export default function TooltipShowcase() {
  return (
    <Specimen
      eyebrow="No. 014 · Signals / Messages / Tabular"
      name="Tooltip"
      binomial="Tooltipia transiens"
      note="Hover or tab to a trigger to see it. It shows after a short hover, or at once on keyboard focus, and Escape dismisses it. It flips to the other side when there's no room."
    >
      <Demo title="Options" note="Each one alone, on a md base Button.">
        <Row>
          <Tooltip label="Above the trigger">
            <Button size="md" variant="base">
              Top
            </Button>
          </Tooltip>
          <Tooltip label="Below the trigger" placement="bottom">
            <Button size="md" variant="base">
              Bottom
            </Button>
          </Tooltip>
          <Tooltip label="Shown as soon as the pointer arrives" delay={0}>
            <Button size="md" variant="base">
              No delay
            </Button>
          </Tooltip>
          <Tooltip label="Shown after a full second" delay={1000}>
            <Button size="md" variant="base">
              Long delay
            </Button>
          </Tooltip>
          <Tooltip label="A longer hint wraps once it reaches the maximum width, and stays centered over its trigger.">
            <Button size="md" variant="base">
              Long label
            </Button>
          </Tooltip>
        </Row>
      </Demo>

      <Demo title="Combinations">
        <Row>
          <Tooltip label="Below the trigger, with no delay" placement="bottom" delay={0}>
            <Button size="md" variant="base">
              Bottom, no delay
            </Button>
          </Tooltip>
          <Tooltip
            label="A longer hint below the trigger wraps once it reaches the maximum width."
            placement="bottom"
          >
            <Button size="md" variant="base">
              Bottom, long label
            </Button>
          </Tooltip>
        </Row>
      </Demo>

      <Demo
        title="In context"
        note="IconButton shows its aria-label as a tooltip by default. Pass tooltip to say something else, or false for none."
      >
        <Row>
          <IconButton size="md" variant="base" aria-label="Add">
            <Plus />
          </IconButton>
          <IconButton size="md" variant="base" aria-label="Settings" tooltip="Open settings">
            <Settings />
          </IconButton>
          <IconButton size="md" variant="base" aria-label="Add, no tooltip" tooltip={false}>
            <Plus />
          </IconButton>
        </Row>
      </Demo>
    </Specimen>
  )
}
