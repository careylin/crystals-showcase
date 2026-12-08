import { Demo, Specimen } from './kit'
import {
  Card,
  FONT_FAMILIES,
  FONT_SIZES,
  FONT_WEIGHTS,
  Heading,
  HEADING_LEVELS,
  Text,
  TEXT_COLORS,
} from '@careylin/crystals'

const LONG_HEADING = 'Specimens are catalogued by habitat, temperament and size'

export default function HeadingShowcase() {
  return (
    <Specimen
      eyebrow="No. 032 · Content / Type / Tabular"
      name="Heading"
      binomial="Rubrica hierarchica"
      note="The level (as) sets where a heading sits in the outline, and the size sets how big it is, so the two are chosen separately. Serif at size 500 by default, with lines balanced across a wrap."
    >
      <Demo title="Sizes" note="The type scale, --cry-fontsize-50 to 800.">
        {FONT_SIZES.map((size) => (
          <Heading key={size} size={size}>
            {size}
          </Heading>
        ))}
      </Demo>

      <Demo title="Options" note="Each one alone, at the default size.">
        <Text as="p" catalog>
          Level
        </Text>
        {HEADING_LEVELS.map((level) => (
          <Heading key={level} as={level}>
            {level}
          </Heading>
        ))}
        <Text as="p" catalog>
          Weight
        </Text>
        {FONT_WEIGHTS.map((weight) => (
          <Heading key={weight} family="sans" weight={weight}>
            {weight}
          </Heading>
        ))}
        <Text as="p" catalog>
          Family
        </Text>
        {FONT_FAMILIES.map((family) => (
          <Heading key={family} family={family}>
            {family}
          </Heading>
        ))}
        <Text as="p" catalog>
          Color
        </Text>
        {TEXT_COLORS.map((color) => (
          <Heading key={color} color={color}>
            {color}
          </Heading>
        ))}
      </Demo>

      <Demo title="Truncate" note="One line, ended with an ellipsis.">
        <div className="showcase-narrow">
          <Heading truncate>{LONG_HEADING}</Heading>
        </div>
      </Demo>

      <Demo title="Combinations">
        <Heading as="h1" size={800} family="display">
          Display, 800
        </Heading>
        <Heading size={600} color="brand">
          Serif, 600, brand
        </Heading>
        <Heading size={300} family="sans" weight="bold" color="secondary">
          Sans, 300, bold, secondary
        </Heading>
      </Demo>

      <Demo title="In context" note="A heading with a catalog eyebrow and a line of prose.">
        <Card>
          <Text as="p" catalog>
            No. 014
          </Text>
          <Heading as="h3" size={600}>
            Chip
          </Heading>
          <Text as="p" size={400} family="serif">
            Changes color when touched, reverts when ignored.
          </Text>
        </Card>
      </Demo>
    </Specimen>
  )
}
