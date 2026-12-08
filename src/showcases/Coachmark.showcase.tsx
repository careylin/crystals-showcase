import { Hammer, Layers, Settings } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Demo, Row, Specimen } from './kit'
import {
  Button,
  Coachmark,
  type CoachmarkAlign,
  CoachmarkAnchor,
  CoachmarkContent,
  type CoachmarkContentProps,
  type CoachmarkSide,
  type CoachmarkSize,
  SideNav,
  SideNavItem,
} from '@careylin/crystals'

const COACHMARK_SIZES: readonly CoachmarkSize[] = ['sm', 'md', 'lg']
const SIDES: readonly CoachmarkSide[] = ['top', 'right', 'bottom', 'left']
const ALIGNS: readonly Exclude<CoachmarkAlign, 'center'>[] = ['start', 'end']

const MESSAGE = 'A short message about the thing it points at.'

/** A Button that shows and hides one coachmark, so the page doesn't open with all of them showing. */
function Toggle({ label, children, ...content }: { label: string; children?: ReactNode } & CoachmarkContentProps) {
  const [open, setOpen] = useState(false)
  return (
    <Coachmark open={open} onOpenChange={setOpen}>
      <CoachmarkAnchor>
        <Button size="md" variant="base" aria-pressed={open} onClick={() => setOpen(!open)}>
          {label}
        </Button>
      </CoachmarkAnchor>
      <CoachmarkContent {...content}>{children ?? MESSAGE}</CoachmarkContent>
    </Coachmark>
  )
}

export default function CoachmarkShowcase() {
  const [showTip, setShowTip] = useState(false)

  return (
    <Specimen
      eyebrow="No. 031 · Signals / Messages / Tabular"
      name="Coachmark"
      binomial="Coachmarkia monstrans"
      note="Press a button to show or hide each one. It points at part of the page to introduce it, and stays until it's dismissed with the X or Escape. It doesn't flip when there's no room, so its arrow always points the right way."
    >
      <Demo title="Sizes" note="Size sets the maximum width, padding and type scale.">
        <Row>
          {COACHMARK_SIZES.map((size) => (
            <Toggle key={size} label={size} size={size} title={`Size ${size}`} />
          ))}
        </Row>
      </Demo>

      <Demo
        title="Options"
        note="Each one alone, at md. Side defaults to bottom and align to center; the arrow follows both. Without a title, a coachmark is named with aria-label."
      >
        <Row>
          {SIDES.map((side) => (
            <Toggle key={side} label={`Side ${side}`} size="md" side={side} title={`Side ${side}`} />
          ))}
        </Row>
        <Row>
          {ALIGNS.map((align) => (
            <Toggle key={align} label={`Align ${align}`} size="md" align={align} title={`Align ${align}`} />
          ))}
          <Toggle label="No title" size="md" aria-label="No title">
            With no title, the message moves up beside the close button.
          </Toggle>
        </Row>
      </Demo>

      <Demo title="Combinations">
        <Row>
          <Toggle label="Right, start" size="md" side="right" align="start" title="Right, start" />
          <Toggle label="Top, end" size="md" side="top" align="end" title="Top, end" />
          <Toggle label="No title, side right" size="md" side="right" aria-label="No title, side right" />
          <Toggle
            label="Long title"
            size="md"
            title="A title long enough to wrap beside the close button"
          />
        </Row>
      </Demo>

      <Demo title="In context" note="Pointing at a SideNav item to say where something now lives. In an app it would show itself, once.">
        <Row>
          <Button size="md" variant="base" disabled={showTip} onClick={() => setShowTip(true)}>
            Show coachmark
          </Button>
        </Row>
        <div className="showcase-app showcase-app-short">
          <SideNav size="md">
            <SideNavItem icon={<Layers />}>Collection</SideNavItem>
            <Coachmark open={showTip} onOpenChange={setShowTip}>
              <CoachmarkAnchor>
                <SideNavItem icon={<Hammer />}>Workshop</SideNavItem>
              </CoachmarkAnchor>
              <CoachmarkContent size="md" side="right" align="start" title="Specimens live in Workshop">
                The rest of the catalog is shared with your whole organization.
              </CoachmarkContent>
            </Coachmark>
            <SideNavItem icon={<Settings />}>Settings</SideNavItem>
          </SideNav>
        </div>
      </Demo>
    </Specimen>
  )
}
