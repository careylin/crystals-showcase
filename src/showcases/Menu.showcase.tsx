import {
  ArrowDownAZ,
  Archive,
  BookOpen,
  CalendarDays,
  CircleHelp,
  Copy,
  Ellipsis,
  ExternalLink,
  Globe,
  LogOut,
  Megaphone,
  Pencil,
  Play,
  Plus,
  Sun,
  Trash2,
} from 'lucide-react'
import { useId, useState } from 'react'
import { Demo, Row, Specimen } from './kit'
import {
  Button,
  Dropdown,
  IconButton,
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuItem,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
  SIZES,
  Text,
} from '@careylin/crystals'

const STATUSES = [
  { value: 'active', label: 'Active' },
  { value: 'all', label: 'All' },
]

export default function MenuShowcase() {
  const [columns, setColumns] = useState({ owner: true, updated: false })
  const [sort, setSort] = useState('name')
  const [status, setStatus] = useState('active')
  const sortLabelId = useId()

  return (
    <Specimen
      eyebrow="No. 030 · Controls / Actions / Rounded"
      name="Menu"
      binomial="Menua enumerata"
      note="Press a button to open each one. Its rows have the same shape as SideNav items. Arrow keys move the highlight, a letter jumps to an item, and picking one closes the menu."
    >
      <Demo title="Sizes">
        <Row>
          {SIZES.map((size) => (
            <Menu key={size}>
              <MenuTrigger>
                <Button size="md" variant="base">
                  {size}
                </Button>
              </MenuTrigger>
              <MenuContent size={size}>
                <MenuItem icon={<Pencil />}>Rename</MenuItem>
                <MenuItem icon={<Copy />}>Duplicate</MenuItem>
                <MenuItem icon={<Trash2 />}>Delete</MenuItem>
              </MenuContent>
            </Menu>
          ))}
        </Row>
      </Demo>

      <Demo title="Options" note="Each one alone, at md. Align defaults to start, so the menu's edge meets the trigger's.">
        <Row>
          <Menu>
            <MenuTrigger>
              <Button size="md" variant="base">
                Plain
              </Button>
            </MenuTrigger>
            <MenuContent size="md">
              <MenuItem>Rename</MenuItem>
              <MenuItem>Duplicate</MenuItem>
              <MenuItem>Delete</MenuItem>
            </MenuContent>
          </Menu>

          <Menu>
            <MenuTrigger>
              <Button size="md" variant="base">
                Icons
              </Button>
            </MenuTrigger>
            <MenuContent size="md">
              <MenuItem icon={<Pencil />}>Rename</MenuItem>
              <MenuItem icon={<Copy />}>Duplicate</MenuItem>
            </MenuContent>
          </Menu>

          <Menu>
            <MenuTrigger>
              <Button size="md" variant="base">
                Trailing
              </Button>
            </MenuTrigger>
            <MenuContent size="md">
              <MenuItem trailing="⌘R">Rename</MenuItem>
              <MenuItem trailing="⌘D">Duplicate</MenuItem>
            </MenuContent>
          </Menu>

          <Menu>
            <MenuTrigger>
              <Button size="md" variant="base">
                Negative tone
              </Button>
            </MenuTrigger>
            <MenuContent size="md">
              <MenuItem>Rename</MenuItem>
              <MenuItem tone="negative">Delete</MenuItem>
            </MenuContent>
          </Menu>

          <Menu>
            <MenuTrigger>
              <Button size="md" variant="base">
                Disabled
              </Button>
            </MenuTrigger>
            <MenuContent size="md">
              <MenuItem>Rename</MenuItem>
              <MenuItem disabled>Duplicate</MenuItem>
              <MenuItem>Delete</MenuItem>
            </MenuContent>
          </Menu>

          <Menu>
            <MenuTrigger>
              <Button size="md" variant="base">
                Label
              </Button>
            </MenuTrigger>
            <MenuContent size="md">
              <MenuLabel>Label</MenuLabel>
              <MenuItem>Rename</MenuItem>
              <MenuItem>Duplicate</MenuItem>
            </MenuContent>
          </Menu>

          <Menu>
            <MenuTrigger>
              <Button size="md" variant="base">
                Separator
              </Button>
            </MenuTrigger>
            <MenuContent size="md">
              <MenuItem>Rename</MenuItem>
              <MenuSeparator />
              <MenuItem>Delete</MenuItem>
            </MenuContent>
          </Menu>
        </Row>
        <Row>
          <Menu>
            <MenuTrigger>
              <Button size="md" variant="base">
                Checkbox items
              </Button>
            </MenuTrigger>
            <MenuContent size="md">
              <MenuCheckboxItem
                checked={columns.owner}
                onCheckedChange={(owner) => setColumns((current) => ({ ...current, owner }))}
              >
                Owner
              </MenuCheckboxItem>
              <MenuCheckboxItem
                checked={columns.updated}
                onCheckedChange={(updated) => setColumns((current) => ({ ...current, updated }))}
              >
                Last updated
              </MenuCheckboxItem>
            </MenuContent>
          </Menu>

          <Menu>
            <MenuTrigger>
              <Button size="md" variant="base">
                Radio items
              </Button>
            </MenuTrigger>
            <MenuContent size="md">
              <MenuRadioGroup aria-label="Sort by" value={sort} onValueChange={setSort}>
                <MenuRadioItem value="name">Name</MenuRadioItem>
                <MenuRadioItem value="date">Date</MenuRadioItem>
                <MenuRadioItem value="size">Size</MenuRadioItem>
              </MenuRadioGroup>
            </MenuContent>
          </Menu>

          <Menu>
            <MenuTrigger>
              <Button size="md" variant="base">
                Align end
              </Button>
            </MenuTrigger>
            <MenuContent size="md" align="end">
              <MenuItem>Rename</MenuItem>
              <MenuItem>Duplicate</MenuItem>
            </MenuContent>
          </Menu>

          <Menu>
            <MenuTrigger>
              <Button size="md" variant="base">
                Side top
              </Button>
            </MenuTrigger>
            <MenuContent size="md" side="top">
              <MenuItem>Rename</MenuItem>
              <MenuItem>Duplicate</MenuItem>
            </MenuContent>
          </Menu>
        </Row>
      </Demo>

      <Demo title="Combinations">
        <Row>
          <Menu>
            <MenuTrigger>
              <Button size="md" variant="base">
                Icons, trailing, disabled
              </Button>
            </MenuTrigger>
            <MenuContent size="md">
              <MenuItem icon={<Pencil />} trailing="⌘R">
                Rename
              </MenuItem>
              <MenuItem icon={<Copy />} trailing="⌘D" disabled>
                Duplicate
              </MenuItem>
              <MenuSeparator />
              <MenuItem icon={<Trash2 />} tone="negative" trailing="⌫">
                Delete
              </MenuItem>
            </MenuContent>
          </Menu>

          <Menu>
            <MenuTrigger>
              <Button size="md" variant="base">
                Label and radio items
              </Button>
            </MenuTrigger>
            <MenuContent size="md">
              <MenuLabel id={sortLabelId}>Sort by</MenuLabel>
              <MenuRadioGroup aria-labelledby={sortLabelId} value={sort} onValueChange={setSort}>
                <MenuRadioItem value="name" icon={<ArrowDownAZ />}>
                  Name
                </MenuRadioItem>
                <MenuRadioItem value="date" icon={<CalendarDays />}>
                  Date
                </MenuRadioItem>
              </MenuRadioGroup>
            </MenuContent>
          </Menu>

          <Menu>
            <MenuTrigger>
              <Button size="md" variant="base">
                Long label
              </Button>
            </MenuTrigger>
            <MenuContent size="md">
              <MenuItem icon={<Pencil />}>A label long enough to show how wide the menu grows before it stops</MenuItem>
              <MenuItem icon={<Copy />}>Duplicate</MenuItem>
            </MenuContent>
          </Menu>
        </Row>
      </Demo>

      <Demo title="In context" note="An account menu, row actions, and a filter. The filter's Dropdown shows the chosen value.">
        <Row>
          <Menu>
            <MenuTrigger>
              <Button size="md" variant="tertiary">
                Account
              </Button>
            </MenuTrigger>
            <MenuContent size="md">
              <MenuLabel>naturalist@example.com</MenuLabel>
              <MenuItem icon={<Plus />}>Create organization</MenuItem>
              <MenuSeparator />
              <MenuItem icon={<Megaphone />}>Feedback</MenuItem>
              <MenuItem icon={<CircleHelp />}>Get help</MenuItem>
              <MenuItem icon={<Globe />}>Language</MenuItem>
              <MenuItem icon={<Sun />} trailing="System">
                Appearance
              </MenuItem>
              <MenuItem icon={<BookOpen />} trailing={<ExternalLink />}>
                Field notes
              </MenuItem>
              <MenuSeparator />
              <MenuItem icon={<LogOut />}>Log out</MenuItem>
            </MenuContent>
          </Menu>

          <Menu>
            <MenuTrigger>
              <IconButton size="md" variant="ghost" aria-label="Row actions">
                <Ellipsis aria-hidden="true" />
              </IconButton>
            </MenuTrigger>
            <MenuContent size="md" align="end">
              <MenuItem icon={<Play />}>Start session</MenuItem>
              <MenuSeparator />
              <MenuItem icon={<Archive />} tone="negative">
                Archive agent
              </MenuItem>
            </MenuContent>
          </Menu>

          <Menu>
            <MenuTrigger>
              <Dropdown size="md" variant="tertiary">
                <Text color="tertiary">Status</Text>{' '}
                {STATUSES.find((option) => option.value === status)?.label}
              </Dropdown>
            </MenuTrigger>
            <MenuContent size="md">
              <MenuRadioGroup aria-label="Status" value={status} onValueChange={setStatus}>
                {STATUSES.map((option) => (
                  <MenuRadioItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuRadioItem>
                ))}
              </MenuRadioGroup>
            </MenuContent>
          </Menu>
        </Row>
      </Demo>
    </Specimen>
  )
}
