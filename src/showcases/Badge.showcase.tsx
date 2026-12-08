import { Sparkles } from 'lucide-react'
import { Demo, Row, Specimen } from './kit'
import { Badge, EMPHASES, SIZES, TONES } from '@careylin/crystals'

export default function BadgeShowcase() {
  return (
    <Specimen
      eyebrow="No. 001 · Signals / Labels / Faceted"
      name="Badge"
      binomial="Badgea taxonomica"
      note="A specimen tag: a pill by default, or chamfered on the trailing corners, with a cut that scales with size. Base is an outline matching the base Button. Badge defaults to xs for sitting next to text; these demos use md."
    >
      <Demo title="Sizes">
        <Row>
          {SIZES.map((size) => (
            <Badge key={size} size={size}>
              {size}
            </Badge>
          ))}
        </Row>
      </Demo>

      <Demo title="Tones" note="Each tone at base emphasis, then at strong.">
        {EMPHASES.map((emphasis) => (
          <Row key={emphasis}>
            {TONES.map((tone) => (
              <Badge key={tone} size="md" tone={tone} emphasis={emphasis}>
                {tone}
              </Badge>
            ))}
          </Row>
        ))}
      </Demo>

      <Demo title="Options" note="Each one alone, at md and base.">
        <Row>
          <Badge size="md">Dot</Badge>
          <Badge size="md" shape="chamfer">
            Chamfer
          </Badge>
          <Badge size="md" icon={<Sparkles />}>
            Icon
          </Badge>
          <Badge size="md" dot={false}>
            No dot
          </Badge>
        </Row>
      </Demo>

      <Demo title="Combinations" note="The dot is ignored when an icon is set, so an icon with the dot off looks the same as an icon alone.">
        <Row>
          <Badge size="md" icon={<Sparkles />} dot={false}>
            Icon, no dot
          </Badge>
          <Badge size="md" shape="chamfer" icon={<Sparkles />}>
            Chamfer, icon
          </Badge>
          <Badge size="md" shape="chamfer" dot={false}>
            Chamfer, no dot
          </Badge>
        </Row>
      </Demo>
    </Specimen>
  )
}
