import { MapPin } from 'lucide-react'
import { Demo, Row, Specimen } from './kit'
import {
  Button,
  FieldRow,
  IconButton,
  Popover,
  type PopoverAlign,
  PopoverContent,
  type PopoverSide,
  type PopoverSize,
  PopoverTrigger,
  Select,
} from '@careylin/crystals'

const POPOVER_SIZES: readonly PopoverSize[] = ['sm', 'md', 'lg']
const SIDES: readonly PopoverSide[] = ['top', 'right', 'bottom', 'left']
const ALIGNS: readonly Exclude<PopoverAlign, 'center'>[] = ['start', 'end']

const BODY = 'Body content sits here, under the title.'

export default function PopoverShowcase() {
  return (
    <Specimen
      eyebrow="No. 029 · Surfaces / Overlays / Tabular"
      name="Popover"
      binomial="Popoverus ancoratus"
      note="Press a button to open each one. It's anchored to its trigger and leaves the page usable. The X, Escape, the trigger and a click outside all close it, and it flips to the other side when there's no room."
    >
      <Demo title="Sizes" note="Size sets the width, padding and type scale.">
        <Row>
          {POPOVER_SIZES.map((size) => (
            <Popover key={size}>
              <PopoverTrigger>
                <Button size="md" variant="base">
                  {size}
                </Button>
              </PopoverTrigger>
              <PopoverContent size={size} title={`Size ${size}`}>
                <p>{BODY}</p>
              </PopoverContent>
            </Popover>
          ))}
        </Row>
      </Demo>

      <Demo title="Options" note="Each one alone, at md. Side defaults to bottom and align to center. Without a title, a popover is named with aria-label and has no close button.">
        <Row>
          {SIDES.map((side) => (
            <Popover key={side}>
              <PopoverTrigger>
                <Button size="md" variant="base">
                  Side {side}
                </Button>
              </PopoverTrigger>
              <PopoverContent size="md" side={side} title={`Side ${side}`}>
                <p>{BODY}</p>
              </PopoverContent>
            </Popover>
          ))}
        </Row>
        <Row>
          {ALIGNS.map((align) => (
            <Popover key={align}>
              <PopoverTrigger>
                <Button size="md" variant="base">
                  Align {align}
                </Button>
              </PopoverTrigger>
              <PopoverContent size="md" align={align} title={`Align ${align}`}>
                <p>{BODY}</p>
              </PopoverContent>
            </Popover>
          ))}
          <Popover>
            <PopoverTrigger>
              <Button size="md" variant="base">
                No title
              </Button>
            </PopoverTrigger>
            <PopoverContent size="md" aria-label="No title">
              <p>With no title there's no header or close button. Escape or a click outside closes it.</p>
            </PopoverContent>
          </Popover>
        </Row>
      </Demo>

      <Demo title="Combinations">
        <Row>
          <Popover>
            <PopoverTrigger>
              <Button size="md" variant="base">
                Top, end
              </Button>
            </PopoverTrigger>
            <PopoverContent size="md" side="top" align="end" title="Top, end">
              <p>{BODY}</p>
            </PopoverContent>
          </Popover>
          <Popover>
            <PopoverTrigger>
              <Button size="md" variant="base">
                Right, start
              </Button>
            </PopoverTrigger>
            <PopoverContent size="md" side="right" align="start" title="Right, start">
              <p>{BODY}</p>
            </PopoverContent>
          </Popover>
          <Popover>
            <PopoverTrigger>
              <Button size="md" variant="base">
                No title, side right
              </Button>
            </PopoverTrigger>
            <PopoverContent size="md" side="right" aria-label="No title, side right">
              <p>{BODY}</p>
            </PopoverContent>
          </Popover>
          <Popover>
            <PopoverTrigger>
              <Button size="md" variant="base">
                Long title
              </Button>
            </PopoverTrigger>
            <PopoverContent size="md" title="A title long enough to wrap beside the close button">
              <p>{BODY}</p>
            </PopoverContent>
          </Popover>
        </Row>
      </Demo>

      <Demo
        title="In context"
        note="A property panel for a map pin. The map stays usable while it's open, which is why this is a Popover and not a Dialog."
      >
        <Row>
          <Popover>
            <PopoverTrigger>
              <IconButton size="md" variant="base" aria-label="Pin settings">
                <MapPin aria-hidden="true" />
              </IconButton>
            </PopoverTrigger>
            <PopoverContent size="md" align="start" title="Pin">
              <FieldRow label="Icon">
                <Select size="md" variant="ghost" aria-label="Icon" defaultValue="circle">
                  <option value="circle">Circle</option>
                  <option value="star">Star</option>
                  <option value="flag">Flag</option>
                </Select>
              </FieldRow>
              <FieldRow label="Color">
                <Select size="md" variant="ghost" aria-label="Color" defaultValue="berry">
                  <option value="berry">Berry</option>
                  <option value="moss">Moss</option>
                  <option value="ochre">Ochre</option>
                  <option value="cornflower">Cornflower</option>
                </Select>
              </FieldRow>
            </PopoverContent>
          </Popover>
        </Row>
      </Demo>
    </Specimen>
  )
}
