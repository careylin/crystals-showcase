import { Info, Settings, Shield } from 'lucide-react'
import { useState } from 'react'
import { Demo, Row, Specimen } from './kit'
import {
  Accordion,
  AccordionItem,
  Button,
  SIZES,
  Text,
} from '@careylin/crystals'

const PANEL = 'Panel content. It can hold any elements, and it grows to fit them.'
const LONG_TITLE = 'A title long enough that it has to wrap onto a second line to fit'
const ALL = ['one', 'two', 'three']

export default function AccordionShowcase() {
  const [open, setOpen] = useState<string[]>(['two'])

  return (
    <Specimen
      eyebrow="No. 040 · Controls / Disclosure / Tabular"
      name="Accordion"
      binomial="Accordionia revelans"
      note="Sections divided by rules, each opened by its title. Every title is a button inside a heading, and a closed panel is out of the tab order."
    >
      <Demo title="Sizes" note="The first item is open.">
        {SIZES.map((size) => (
          <Accordion key={size} size={size} defaultValue={['a']}>
            <AccordionItem value="a" title={`Size ${size}`}>
              {PANEL}
            </AccordionItem>
            <AccordionItem value="b" title="Second">
              {PANEL}
            </AccordionItem>
          </Accordion>
        ))}
      </Demo>

      <Demo title="Options" note="Each one alone, at md. Heading level only changes the page outline, so there's nothing to see.">
        <Accordion size="md">
          <AccordionItem value="icon" title="Leading icon" icon={<Info />}>
            {PANEL}
          </AccordionItem>
        </Accordion>
        <Accordion size="md">
          <AccordionItem value="disabled" title="Disabled" disabled>
            {PANEL}
          </AccordionItem>
        </Accordion>
        <Accordion size="md" defaultValue={['open']}>
          <AccordionItem value="open" title="Open by default">
            {PANEL}
          </AccordionItem>
        </Accordion>
        <Accordion size="md" type="single" defaultValue={['a']}>
          <AccordionItem value="a" title="Single: opening one">
            {PANEL}
          </AccordionItem>
          <AccordionItem value="b" title="closes the other">
            {PANEL}
          </AccordionItem>
        </Accordion>
        <Accordion size="md" type="multiple" defaultValue={['a']}>
          <AccordionItem value="a" title="Multiple: each item">
            {PANEL}
          </AccordionItem>
          <AccordionItem value="b" title="opens on its own">
            {PANEL}
          </AccordionItem>
        </Accordion>
      </Demo>

      <Demo title="Combinations">
        <Accordion size="md" defaultValue={['a']}>
          <AccordionItem value="a" title="Icon, open" icon={<Settings />}>
            {PANEL}
          </AccordionItem>
          <AccordionItem value="b" title="Icon, disabled" icon={<Shield />} disabled>
            {PANEL}
          </AccordionItem>
          <AccordionItem value="c" title={LONG_TITLE} icon={<Info />}>
            {PANEL}
          </AccordionItem>
        </Accordion>
      </Demo>

      <Demo title="Controlled" note="The open items live in the showcase.">
        <Accordion size="md" value={open} onValueChange={setOpen}>
          {ALL.map((value) => (
            <AccordionItem key={value} value={value} title={`Section ${value}`}>
              {PANEL}
            </AccordionItem>
          ))}
        </Accordion>
        <Row>
          <Button size="sm" variant="base" onClick={() => setOpen(ALL)}>
            Open all
          </Button>
          <Button size="sm" variant="base" onClick={() => setOpen([])}>
            Close all
          </Button>
          <Text catalog>Open: {open.length > 0 ? open.join(', ') : 'none'}</Text>
        </Row>
      </Demo>
    </Specimen>
  )
}
