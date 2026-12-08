import { Sparkles } from 'lucide-react'
import { useState } from 'react'
import { Demo, Row, Specimen } from './kit'
import { TONE_MESSAGES } from './kit/copy'
import {
  Button,
  SIZES,
  Toast,
  TONES,
  useToast,
} from '@careylin/crystals'

const UNDO = { label: 'Undo', onClick: () => {} }

const MESSAGE = 'Moved 3 items to the trash. They stay there for 30 days before they’re deleted for good.'

export default function ToastShowcase() {
  const toast = useToast()
  const [open, setOpen] = useState(true)

  return (
    <Specimen
      eyebrow="No. 013 · Signals / Messages / Rounded"
      name="Toast"
      binomial="Toastus evanescens"
      note="A brief floating message. Strong emphasis is the default. useToast stacks toasts at the bottom center and dismisses each after five seconds, pausing while it's hovered or focused."
    >
      <Demo title="Sizes">
        {SIZES.map((size) => (
          <Toast key={size} size={size} tone="base" emphasis="strong">
            Size {size}
          </Toast>
        ))}
      </Demo>

      <Demo title="Tones" note="Each tone at base emphasis.">
        {TONES.map((tone) => (
          <Toast key={tone} size="md" tone={tone} emphasis="base">
            {TONE_MESSAGES[tone]}
          </Toast>
        ))}
      </Demo>

      <Demo title="Strong emphasis" note="The default: a solid fill. Base tone is the inverse surface.">
        {TONES.map((tone) => (
          <Toast key={tone} size="md" tone={tone} emphasis="strong">
            {TONE_MESSAGES[tone]}
          </Toast>
        ))}
      </Demo>

      <Demo title="Options" note="Each one alone, at md, base tone and strong emphasis.">
        <Toast size="md" tone="positive" emphasis="strong" title="Title">
          A bold first line, with the message under it.
        </Toast>
        <Toast size="md" tone="base" emphasis="strong" icon={false}>
          No icon
        </Toast>
        <Toast size="md" tone="base" emphasis="strong" icon={<Sparkles />}>
          Custom icon
        </Toast>
        <Toast size="md" tone="base" emphasis="strong" action={UNDO}>
          Action
        </Toast>
        {open ? (
          <Toast size="md" tone="base" emphasis="strong" onDismiss={() => setOpen(false)}>
            Dismissible: the X hides this one.
          </Toast>
        ) : (
          <Row>
            <Button size="md" variant="base" onClick={() => setOpen(true)}>
              Show toast
            </Button>
          </Row>
        )}
      </Demo>

      <Demo title="Combinations">
        <Toast size="md" tone="base" emphasis="strong" title="Title and dismiss" onDismiss={() => {}}>
          A bold first line, with the message under it.
        </Toast>
        <Toast size="md" tone="base" emphasis="strong" action={UNDO} onDismiss={() => {}}>
          Action and dismiss
        </Toast>
        <Toast size="md" tone="base" emphasis="strong" title="Title, action and dismiss" action={UNDO} onDismiss={() => {}}>
          {MESSAGE}
        </Toast>
        <Toast size="md" tone="base" emphasis="strong" icon={false} title="No icon and title" onDismiss={() => {}}>
          Without an icon, the title and message start at the padding edge.
        </Toast>
      </Demo>

      <Demo
        title="Shown with useToast"
        note="Each button calls toast.show(). Choosing the action also dismisses the toast."
      >
        <Row>
          {TONES.map((tone) => (
            <Button
              key={tone}
              size="sm"
              variant="base"
              onClick={() => toast.show({ tone, message: TONE_MESSAGES[tone] })}
            >
              {tone}
            </Button>
          ))}
        </Row>
        <Row>
          <Button
            size="sm"
            variant="base"
            onClick={() => toast.show({ tone: 'positive', emphasis: 'base', message: TONE_MESSAGES.positive })}
          >
            Base emphasis
          </Button>
          <Button
            size="sm"
            variant="base"
            onClick={() => toast.show({ tone: 'base', message: 'Moved 3 items to the trash.', action: UNDO })}
          >
            With action
          </Button>
          <Button
            size="sm"
            variant="base"
            onClick={() =>
              toast.show({ tone: 'info', title: 'Update ready', message: 'Restart to finish installing.', duration: Infinity })
            }
          >
            Until dismissed
          </Button>
        </Row>
      </Demo>
    </Specimen>
  )
}
