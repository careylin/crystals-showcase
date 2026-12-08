import type { ReactNode } from 'react'
import { cx } from './cx'
import { Heading, Text } from '@careylin/crystals'
import { showcaseId } from './id'
import './showcase.css'

/**
 * Shared frame for component showcases, so every `<Name>.showcase.tsx` reads
 * the same: a specimen header, then demos in a fixed order.
 *
 * 1. Sizes: every size, at the default variant.
 * 2. Variants: every variant, at size md.
 * 3. Options: each prop alone (icon, description, disabled...), at md and base.
 * 4. Combinations: the options that interact, together.
 *
 * Leave out a demo that doesn't apply. Label each demo's content with the
 * thing it shows, so the label reads as the caption.
 *
 * The Catalog finds showcases by file name (see `app/Catalog/registry.ts`), so
 * the file must be `<Name>.showcase.tsx` with the component's name, and `Specimen`'s `name`
 * must be that same `<Name>`. That's how the side nav links to the section.
 */

interface SpecimenProps {
  /** Catalog line: `No. 0XX · Kingdom / Phylum / Family`. */
  eyebrow: string
  /** The component's common name. */
  name: string
  /** Faux-Latin name, shown in the brand color. */
  binomial: string
  /** One or two plain sentences on how the component behaves. */
  note?: ReactNode
  children: ReactNode
}

/** A component's section: specimen header, an optional note, then its demos. */
export function Specimen({ eyebrow, name, binomial, note, children }: SpecimenProps) {
  return (
    <section id={showcaseId(name)} className="showcase-section">
      <header className="specimen">
        <Text as="p" catalog>
          {eyebrow}
        </Text>
        <Heading as="h2" size={700}>
          {name}
        </Heading>
        <Text as="p" size={200} family="serif" color="brand">
          {binomial}
        </Text>
        {note ? (
          <Text as="p" size={200} color="secondary">
            {note}
          </Text>
        ) : null}
      </header>
      {children}
    </section>
  )
}

interface DemoProps {
  /** Catalog label for the demo, such as "Sizes" or "Options". */
  title: string
  note?: ReactNode
  /** Extra class on the grid, such as `choice-list` for a narrow stack. */
  className?: string
  children: ReactNode
}

/** One titled demo inside a Specimen. Children are usually `<Row>`s or `<Column>`s. */
export function Demo({ title, note, className, children }: DemoProps) {
  return (
    <div className="demo">
      <Text as="h3" catalog>
        {title}
      </Text>
      {note ? (
        <Text as="p" size={100} color="tertiary">
          {note}
        </Text>
      ) : null}
      <div className={cx('showcase-grid', className)}>{children}</div>
    </div>
  )
}

/** A wrapping row of demo controls. */
export function Row({ children }: { children: ReactNode }) {
  return <div className="showcase-row">{children}</div>
}

/**
 * A vertical stack of demo controls, each on its own line at its natural
 * width. Use it instead of `Row` when side-by-side items would run together.
 */
export function Column({ children }: { children: ReactNode }) {
  return <div className="showcase-column">{children}</div>
}
