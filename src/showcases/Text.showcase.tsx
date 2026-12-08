import { Demo, Row, Specimen } from './kit'
import {
  Card,
  FONT_FAMILIES,
  FONT_SIZES,
  FONT_WEIGHTS,
  Heading,
  Text,
  TEXT_COLORS,
} from '@careylin/crystals'

const LONG_TEXT =
  'Specimens are catalogued by habitat, temperament and size, then mounted on a plate for the record.'

export default function TextShowcase() {
  return (
    <Specimen
      eyebrow="No. 033 · Content / Type / Tabular"
      name="Text"
      binomial="Textus communis"
      note="Body text on the type scale. It has no look of its own: size, weight, family and color are inherited until a prop sets them, so it nests safely inside a Heading or a control."
    >
      <Demo title="Sizes" note="The type scale, --cry-fontsize-50 to 800.">
        <Row>
          {FONT_SIZES.map((size) => (
            <Text key={size} size={size}>
              {size}
            </Text>
          ))}
        </Row>
      </Demo>

      <Demo title="Options" note="Each one alone, at size 200.">
        <Row>
          {FONT_WEIGHTS.map((weight) => (
            <Text key={weight} size={200} family="sans" weight={weight}>
              {weight}
            </Text>
          ))}
        </Row>
        <Row>
          {FONT_FAMILIES.map((family) => (
            <Text key={family} size={200} family={family}>
              {family}
            </Text>
          ))}
        </Row>
        <Row>
          {TEXT_COLORS.map((color) => (
            <Text key={color} size={200} color={color}>
              {color}
            </Text>
          ))}
        </Row>
        <Text size={200} catalog>
          Catalog
        </Text>
      </Demo>

      <Demo title="Truncate" note="One line, ended with an ellipsis. The element becomes block-level.">
        <div className="showcase-narrow">
          <Text as="p" size={200} truncate>
            {LONG_TEXT}
          </Text>
        </div>
      </Demo>

      <Demo title="Combinations" note="Size, family and color still override the catalog voice.">
        <Row>
          <Text size={300} family="serif" color="brand">
            Serif, brand
          </Text>
          <Text size={200} family="sans" weight="bold" color="negative">
            Sans, bold, negative
          </Text>
          <Text size={100} catalog color="primary">
            Catalog, primary
          </Text>
          <Text size={200} catalog family="sans">
            Catalog, sans
          </Text>
        </Row>
      </Demo>

      <Demo title="In context" note="A catalog label over a heading and prose: the mono label with serif text pairing.">
        <Card>
          <Text as="p" catalog>
            Common name
          </Text>
          <Heading as="h3" size={600}>
            Chip
          </Heading>
          <Text as="p" size={400} family="serif">
            <Text catalog>Temperament</Text> agreeable. Changes color when touched, reverts when ignored.{' '}
            <Text color="brand">Seen near filter bars.</Text>
          </Text>
        </Card>
      </Demo>
    </Specimen>
  )
}
