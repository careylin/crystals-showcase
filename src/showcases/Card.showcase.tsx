import { MoreHorizontal, Plus } from 'lucide-react'
import { Demo, Row, Specimen } from './kit'
import {
  Badge,
  Button,
  Card,
  CardHeader,
  Heading,
  IconButton,
  Text,
  TextInput,
  VARIANTS,
} from '@careylin/crystals'

export default function CardShowcase() {
  return (
    <Specimen
      eyebrow="No. 002 · Surfaces / Containers / Tabular"
      name="Card"
      binomial="Cartula tabularis"
      note="Soft by default. A variant swaps the fill, as on a Button. Three frames mark a highlight: plate (double rule), brackets (corner marks) and faceted (chamfered leading corners). Use them sparingly and don't nest them. An hr inside a frame is a dashed hairline."
    >
      <Demo title="Variants" note="With no variant the card keeps its soft fill. Custom takes a bgColor, and works out the text and border from it.">
        <Card>
          <CardHeader title="No variant" description="The soft fill." />
        </Card>
        {VARIANTS.map((variant) => (
          <Card key={variant} variant={variant}>
            <CardHeader title={variant} description={`The ${variant} variant.`} />
          </Card>
        ))}
        <Card variant="custom" bgColor="var(--cry-color-berry-200)">
          <CardHeader title="custom" description="The custom variant, filled with a token color." />
        </Card>
      </Demo>

      <Demo title="Options" note="Each one alone, at the base variant. A header's title is required.">
        <Card variant="base">
          <CardHeader title="Title" />
        </Card>
        <Card variant="base">
          <CardHeader title="Description" description="A line of copy under the title." />
        </Card>
        <Card variant="base">
          <CardHeader
            title="Actions"
            actions={
              <IconButton size="sm" variant="ghost" aria-label="More">
                <MoreHorizontal />
              </IconButton>
            }
          />
        </Card>
      </Demo>

      <Demo
        title="Combinations"
        note="A plate and a faceted card keep their own fill, so a variant doesn't change them. Brackets take it."
      >
        <Card variant="base">
          <CardHeader
            title="Description, actions"
            description="The actions stay at the trailing edge when the title wraps onto a second line."
            actions={
              <>
                <Button size="sm" variant="tertiary">
                  Edit
                </Button>
                <IconButton size="sm" variant="ghost" aria-label="More">
                  <MoreHorizontal />
                </IconButton>
              </>
            }
          />
        </Card>
        <Card variant="primary" frame="brackets">
          <CardHeader title="Primary, brackets" description="The brackets sit over the brand fill." />
        </Card>
        <Card variant="primary" frame="plate">
          <CardHeader title="Primary, plate" description="The plate ignores the variant." />
        </Card>
      </Demo>

      <Demo title="Frames">
        <Text as="p" catalog>
          Fig. 1 · Soft
        </Text>
        <Card>
          <Row>
            <Button size="sm" variant="tertiary">
              Changes
            </Button>
            <IconButton size="sm" variant="base" aria-label="Add">
              <Plus />
            </IconButton>
          </Row>
          <TextInput size="md" variant="base" label="Commit" placeholder="Write a commit message…" />
          <Button size="md" variant="base" disabled>
            Commit
          </Button>
        </Card>

        <Text as="p" catalog>
          Fig. 2 · Plate
        </Text>
        <Card frame="plate">
          <div className="plate-heading">
            <Text as="p" catalog>
              Common name
            </Text>
            <Heading as="h3" size={600}>
              Chip
            </Heading>
            <Text as="p" size={200} family="serif" color="brand">
              Chipus selectus
            </Text>
          </div>
          <dl className="plate-record">
            <Text as="dt" catalog>Kingdom</Text>
            <Text as="dd" size={200} family="serif">Controls</Text>
            <Text as="dt" catalog>Phylum</Text>
            <Text as="dd" size={200} family="serif">Selection</Text>
            <Text as="dt" catalog>Order</Text>
            <Text as="dd" size={200} family="serif">Toggles</Text>
            <Text as="dt" catalog>Family</Text>
            <Text as="dd" size={200} family="serif">Rounded</Text>
          </dl>
          <Text as="p" size={400} family="serif">
            <Text catalog>Temperament</Text> agreeable. Changes color when touched, reverts when ignored.
          </Text>
          <hr />
          <Text as="p" catalog>
            Resident since 02 Oct 2026
          </Text>
        </Card>

        <Text as="p" catalog>
          Fig. 3 · Brackets
        </Text>
        <Card frame="brackets">
          <div className="plate-split">
            <Text catalog>No. 014</Text>
            <Text catalog>Caution</Text>
          </div>
          <Text as="p" size={400} family="serif">
            Only use connectors from developers you trust. <Text color="brand">They can read what you share.</Text>
          </Text>
          <hr />
          <Text as="p" catalog>
            Habitat: third-party tools
          </Text>
        </Card>

        <Text as="p" catalog>
          Fig. 4 · Faceted
        </Text>
        <Card frame="faceted">
          <dl className="plate-record">
            <Text as="dt" catalog>Kingdom</Text>
            <Text as="dd" size={200} family="serif">Signals</Text>
            <Text as="dt" catalog>Phylum</Text>
            <Text as="dd" size={200} family="serif">Labels</Text>
            <Text as="dt" catalog>Family</Text>
            <Text as="dd" size={200} family="serif">Faceted</Text>
            <Text as="dt" catalog>Species</Text>
            <Text as="dd" size={200} family="serif">Badge</Text>
          </dl>
          <Row>
            <Badge tone="positive">Live</Badge>
            <Badge tone="muted">Beta</Badge>
            <Badge tone="caution">Expiring</Badge>
          </Row>
        </Card>
      </Demo>
    </Specimen>
  )
}
