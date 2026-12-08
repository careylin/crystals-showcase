import { Moon, Sun } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import {
  Card,
  getTheme,
  Heading,
  SegmentedControl,
  Select,
  SIZES,
  Text,
  TONES,
  VARIANTS,
  type Size,
  type Theme,
  type Tone,
  type Variant,
} from '@careylin/crystals'
import styles from './Pane.module.css'

/** What a pane's dials hand to the specimens inside it. */
export interface Dials {
  size: Size
  /**
   * The variant a component should wear. At "As composed" it's `composed`
   * (undefined means the component's own default). With a variant chosen, it's
   * that variant if the component is in `allowed`; if not, the component keeps
   * `composed` and is listed under the plate.
   */
  variant<T extends Variant>(component: string, allowed: readonly T[], composed?: T): T | undefined
  /**
   * The tone a component should wear. At "As composed" it's `composed`
   * (undefined means the component's own default); with a tone chosen, every
   * specimen that calls this wears that tone. Only panes with `dial: 'tone'`
   * have a tone to give: elsewhere it returns `composed`.
   */
  tone(composed?: Tone): Tone | undefined
}

/** One pane: its header copy and the specimens it renders. Each lives in `panes/`. */
export interface PaneDefinition {
  /** Anchor id, which the side nav links to. */
  id: string
  name: string
  /** One word for the eyebrow, after the pane's number: "Forms". */
  kind: string
  note: ReactNode
  /**
   * What the third dial changes. `variant` by default; use `tone` for a pane of
   * messaging components, which take a tone instead of a variant.
   */
  dial?: 'variant' | 'tone'
  /**
   * Pass `dials.size` to each specimen, and `dials.variant(...)` or
   * `dials.tone(...)`, whichever the pane's `dial` is, to each that takes one.
   */
  render: (dials: Dials) => ReactNode
}

const AS_COMPOSED = 'composed'
type Choice = Variant | Tone | typeof AS_COMPOSED

const THEME_OPTIONS = [
  { value: 'light', label: <Sun />, 'aria-label': 'Light' },
  { value: 'dark', label: <Moon />, 'aria-label': 'Dark' },
] as const

const SIZE_OPTIONS = SIZES.map((size) => ({ value: size, label: size }))

const DIAL_OPTIONS = { variant: VARIANTS, tone: TONES } as const
const DIAL_LABELS = { variant: 'Variant', tone: 'Tone' } as const

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII']

interface PaneProps {
  pane: PaneDefinition
  /** Its place on the page, from 1. Shown as a Roman numeral in the eyebrow. */
  number: number
}

/**
 * A section of specimens on a plate, with dials above it for theme, size and
 * variant (or tone, for a pane with `dial: 'tone'`). The dials pass props down
 * rather than setting attributes on the plate: each component writes its own
 * `data-size`, `data-variant` and `data-tone`, which would override one
 * inherited from a wrapper. The theme does go on the plate, since the theme
 * tokens answer to `data-theme` on any element.
 */
export function Pane({ pane, number }: PaneProps) {
  const { id, name, kind, note, dial = 'variant', render } = pane
  const [theme, setTheme] = useState<Theme>(getTheme)
  const [size, setSize] = useState<Size>('md')
  const [choice, setChoice] = useState<Choice>(AS_COMPOSED)
  const { specimens, declined } = renderSpecimens(render, size, dial, choice)
  const dialLabel = DIAL_LABELS[dial]

  return (
    <section id={id} className={styles.pane} aria-labelledby={`${id}-name`}>
      <header className={styles.header}>
        <Text as="p" catalog>
          Pane {ROMAN[number - 1] ?? number} · {kind}
        </Text>
        <Heading as="h2" size={700} id={`${id}-name`}>
          {name}
        </Heading>
        <Text as="p" size={200} color="secondary">
          {note}
        </Text>
      </header>

      <div className={styles.dials}>
        <div className={styles.dial}>
          <Text catalog id={`${id}-theme`}>
            Light
          </Text>
          <SegmentedControl
            size="sm"
            aria-labelledby={`${id}-theme`}
            options={THEME_OPTIONS}
            value={theme}
            onChange={setTheme}
          />
        </div>
        <div className={styles.dial}>
          <Text catalog id={`${id}-size`}>
            Size
          </Text>
          <SegmentedControl
            size="sm"
            aria-labelledby={`${id}-size`}
            options={SIZE_OPTIONS}
            value={size}
            onChange={setSize}
          />
        </div>
        <div className={styles.dial}>
          <Text as="label" catalog htmlFor={`${id}-${dial}`}>
            {dialLabel}
          </Text>
          <Select
            id={`${id}-${dial}`}
            size="sm"
            aria-label={dialLabel}
            value={choice}
            onChange={(event) => setChoice(event.target.value as Choice)}
          >
            <option value={AS_COMPOSED}>As composed</option>
            {DIAL_OPTIONS[dial].map((option) => (
              <option key={option} value={option}>
                {capitalize(option)}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <Card frame="plate" data-theme={theme} className={styles.plate}>
        {specimens}
      </Card>

      {declined.length > 0 && choice !== AS_COMPOSED ? (
        <Text as="p" size={100} color="tertiary">
          {capitalize(choice)} isn’t a variant of {listOf(declined)}, so {declined.length === 1 ? 'it keeps its' : 'they keep their'} own.
        </Text>
      ) : null}
    </section>
  )
}

/**
 * Renders the specimens and notes which components couldn't take the chosen
 * variant. Outside the component so the list starts empty on every call.
 * A pane's `dial` decides which of `variant` and `tone` answers to the choice;
 * the other returns what it's given.
 */
function renderSpecimens(render: PaneDefinition['render'], size: Size, dial: 'variant' | 'tone', choice: Choice) {
  const declined: string[] = []
  const specimens = render({
    size,
    variant<T extends Variant>(component: string, allowed: readonly T[], composed?: T) {
      if (dial !== 'variant' || choice === AS_COMPOSED) return composed
      const wears = (value: string): value is T => (allowed as readonly string[]).includes(value)
      if (wears(choice)) return choice
      if (!declined.includes(component)) declined.push(component)
      return composed
    },
    tone(composed?: Tone) {
      if (dial !== 'tone' || choice === AS_COMPOSED) return composed
      return choice as Tone
    },
  })
  return { specimens, declined }
}

function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

/** "A", "A and B", "A, B and C". */
function listOf(items: readonly string[]) {
  return items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`
}
