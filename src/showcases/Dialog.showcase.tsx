import { useState } from 'react'
import { Demo, Row, Specimen } from './kit'
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  type DialogSize,
  DialogTrigger,
  Text,
  TextInput,
} from '@careylin/crystals'

const DIALOG_SIZES: readonly DialogSize[] = ['sm', 'md', 'lg']

const BODY = 'Body content sits here, under the title and description.'
const LONG_BODY = Array.from({ length: 14 }, (_, index) => `Paragraph ${index + 1}. The dialog scrolls inside its frame once it reaches the edge of the window.`)

export default function DialogShowcase() {
  const [open, setOpen] = useState(false)

  return (
    <Specimen
      eyebrow="No. 028 · Surfaces / Overlays / Tabular"
      name="Dialog"
      binomial="Dialogus interruptor"
      note="Press a button to open each one. It's modal: the page behind is dimmed and can't be used until it closes. The X, Escape and a click on the backdrop all close it."
    >
      <Demo title="Sizes" note="Size sets the width, padding and type scale.">
        <Row>
          {DIALOG_SIZES.map((size) => (
            <Dialog key={size}>
              <DialogTrigger>
                <Button size="md" variant="base">
                  {size}
                </Button>
              </DialogTrigger>
              <DialogContent size={size} title={`Size ${size}`} description="A short description of the task.">
                <p>{BODY}</p>
              </DialogContent>
            </Dialog>
          ))}
        </Row>
      </Demo>

      <Demo title="Options" note="Each one alone, at md. Without a title, a dialog is named with aria-label.">
        <Row>
          <Dialog>
            <DialogTrigger>
              <Button size="md" variant="base">
                Title
              </Button>
            </DialogTrigger>
            <DialogContent size="md" title="Title">
              <p>{BODY}</p>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger>
              <Button size="md" variant="base">
                No title
              </Button>
            </DialogTrigger>
            <DialogContent size="md" aria-label="No title">
              <p>With no title, the body moves up beside the close button.</p>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger>
              <Button size="md" variant="base">
                Description
              </Button>
            </DialogTrigger>
            <DialogContent size="md" aria-label="Description" description="A description, read out when the dialog opens.">
              <p>{BODY}</p>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger>
              <Button size="md" variant="base">
                Footer
              </Button>
            </DialogTrigger>
            <DialogContent size="md" aria-label="Footer">
              <p>{BODY}</p>
              <DialogFooter>
                <DialogClose>
                  <Button size="md" variant="base">
                    Cancel
                  </Button>
                </DialogClose>
                <DialogClose>
                  <Button size="md" variant="primary">
                    Confirm
                  </Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </Row>
      </Demo>

      <Demo title="Combinations">
        <Row>
          <Dialog>
            <DialogTrigger>
              <Button size="md" variant="base">
                Title and description
              </Button>
            </DialogTrigger>
            <DialogContent size="md" title="Title and description" description="A short description of the task.">
              <p>{BODY}</p>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger>
              <Button size="md" variant="base">
                Everything
              </Button>
            </DialogTrigger>
            <DialogContent size="md" title="Everything" description="Title, description, body and footer together.">
              <p>{BODY}</p>
              <DialogFooter>
                <DialogClose>
                  <Button size="md" variant="base">
                    Cancel
                  </Button>
                </DialogClose>
                <DialogClose>
                  <Button size="md" variant="primary">
                    Confirm
                  </Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger>
              <Button size="md" variant="base">
                Long title
              </Button>
            </DialogTrigger>
            <DialogContent
              size="md"
              title="A title long enough to wrap onto a second line beside the close button"
              description="The close button stays centered on the title."
            >
              <p>{BODY}</p>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger>
              <Button size="md" variant="base">
                Long content
              </Button>
            </DialogTrigger>
            <DialogContent size="md" title="Long content" description="Taller than the window, so it scrolls.">
              {LONG_BODY.map((text) => (
                <p key={text}>{text}</p>
              ))}
              <DialogFooter>
                <DialogClose>
                  <Button size="md" variant="primary">
                    Done
                  </Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </Row>
      </Demo>

      <Demo title="Controlled" note="The open state lives outside the dialog, so something other than a trigger can open it.">
        <Row>
          <Button size="md" variant="base" onClick={() => setOpen(true)}>
            Open from state
          </Button>
          <Text size={100} color="tertiary">
            Open: {open ? 'yes' : 'no'}
          </Text>
        </Row>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent size="md" title="Controlled" description="Closing it in any way sets the state back to no.">
            <DialogFooter>
              <DialogClose>
                <Button size="md" variant="primary">
                  Done
                </Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Demo>

      <Demo title="Fresh each time" note="Type in the field, close the dialog and open it again. What's inside is only mounted while it's open, so it starts empty every time.">
        <Row>
          <Dialog>
            <DialogTrigger>
              <Button size="md" variant="base">
                Open
              </Button>
            </DialogTrigger>
            <DialogContent size="md" title="Fresh each time">
              <TextInput size="md" label="Notes" labelPosition="left" placeholder="Type here" />
              <DialogFooter>
                <DialogClose>
                  <Button size="md" variant="primary">
                    Close
                  </Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </Row>
      </Demo>

      <Demo title="In context" note="A small form. Focus opens on the first field; the X is last in the tab order.">
        <Row>
          <Dialog>
            <DialogTrigger>
              <Button size="md" variant="secondary">
                Edit specimen
              </Button>
            </DialogTrigger>
            <DialogContent size="md" title="Edit specimen" description="Update the record, then save it to the collection.">
              <TextInput size="md" label="Common name" labelPosition="left" defaultValue="Moss agate" />
              <TextInput size="md" label="Found in" labelPosition="left" defaultValue="Sweetwater River, Wyoming" />
              <DialogFooter>
                <DialogClose>
                  <Button size="md" variant="primary">
                    Save changes
                  </Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </Row>
      </Demo>
    </Specimen>
  )
}
