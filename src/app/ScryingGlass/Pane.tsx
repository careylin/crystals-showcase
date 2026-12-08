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
  VARIANTS,
  type Size,
  type Theme,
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
}

/** One pane: its header copy and the specimens it renders. Each lives in `panes/`. */
export interface PaneDefinition {
  /** Anchor id, which the side nav links to. */
  id: string
  name: string
  /** One word for the eyebrow, after the pane's number: "Forms". */
  kind: string
  note: ReactNode
  /** Pass `dials.size` to each specimen, and `dials.variant(...)` to each that takes a variant. */
  render: (dials: Dials) => ReactNode
}

const AS_COMPOSED = 'composed'
type VariantDial = Variant | typeof AS_COMPOSED

const THEME_OPTIONS = [
  { value: 'light', label: <Sun />, 'aria-label': 'Light' },
  { value: 'dark', label: <Moon />, 'aria-label': 'Dark' },
] as const

const SIZE_OPTIONS = SIZES.map((size) => ({ value: size, label: size }))

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII']

interface PaneProps {
  pane: PaneDefinition
  /** Its place on the page, from 1. Shown as a Roman numeral in the eyebrow. */
  number: number
}

/**
 * A section of specimens on a plate, with dials above it for theme, size and
 * variant. The dials pass props down rather than setting attributes on the
 * plate: each component writes its own `data-size` and `data-variant`, which
 * would override one inherited from a wrapper. The theme does go on the plate,
 * since the theme tokens answer to `data-theme` on any element.
 */
export function Pane({ pane, number }: PaneProps) {
  const { id, name, kind, note, render } = pane
  const [theme, setTheme] = useState<Theme>(getTheme)
  const [size, setSize] = useState<Size>('md')
  const [variant, setVariant] = useState<VariantDial>(AS_COMPOSED)
  const { specimens, declined } = renderSpecimens(render, size, variant)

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
          <Text as="label" catalog htmlFor={`${id}-variant`}>
            Variant
          </Text>
          <Select
            id={`${id}-variant`}
            size="sm"
            aria-label="Variant"
            value={variant}
            onChange={(event) => setVariant(event.target.value as VariantDial)}
          >
            <option value={AS_COMPOSED}>As composed</option>
            {VARIANTS.map((option) => (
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

      {declined.length > 0 && variant !== AS_COMPOSED ? (
        <Text as="p" size={100} color="tertiary">
          {capitalize(variant)} isn’t a variant of {listOf(declined)}, so {declined.length === 1 ? 'it keeps its' : 'they keep their'} own.
        </Text>
      ) : null}
    </section>
  )
}

/**
 * Renders the specimens and notes which components couldn't take the chosen
 * variant. Outside the component so the list starts empty on every call.
 */
function renderSpecimens(render: PaneDefinition['render'], size: Size, dial: VariantDial) {
  const declined: string[] = []
  const specimens = render({
    size,
    variant<T extends Variant>(component: string, allowed: readonly T[], composed?: T) {
      if (dial === AS_COMPOSED) return composed
      const wears = (value: Variant): value is T => (allowed as readonly Variant[]).includes(value)
      if (wears(dial)) return dial
      if (!declined.includes(component)) declined.push(component)
      return composed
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
