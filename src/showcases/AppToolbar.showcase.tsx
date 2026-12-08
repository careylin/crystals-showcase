import { Plus, Upload } from 'lucide-react'
import { Demo, Specimen } from './kit'
import {
  AppToolbar,
  Button,
  PageLayout,
  PageLayoutContent,
  PageLayoutHeader,
  PageLayoutPane,
  SegmentedControl,
  SIZES,
  Text,
} from '@careylin/crystals'

const GAMUTS = [
  { value: 'srgb', label: 'sRGB' },
  { value: 'p3', label: 'P3' },
]

const addRamp = (
  <Button size="sm" variant="base">
    <Plus />
    Add ramp
  </Button>
)

const exportButton = (
  <Button size="sm" variant="primary">
    <Upload />
    Export
  </Button>
)

export default function AppToolbarShowcase() {
  return (
    <Specimen
      eyebrow="No. 044 · Surfaces / Layout / Tabular"
      name="AppToolbar"
      binomial="Toolbarus summus"
      note="The title, its controls and one rule beneath, for the top of an app. It ends with a light/dark toggle unless told not to. Put it in a padded PageLayoutHeader. There are no variants."
    >
      <Demo title="Sizes" note="The size is the theme toggle's. Size the controls you pass in to match.">
        {SIZES.map((size) => (
          <AppToolbar key={size} size={size} title={size} />
        ))}
      </Demo>

      <Demo title="Options" note="Each one alone, at md.">
        <AppToolbar size="sm" title="Title" />
        <AppToolbar size="sm" title="Description" description="A line of copy beside the title." />
        <AppToolbar size="sm" title="Start" start={addRamp} />
        <AppToolbar size="sm" title="End" end={exportButton} />
        <AppToolbar size="md" title="No theme toggle" themeToggle={false} />
        <AppToolbar size="md" title="Heading level" level="h2" />
      </Demo>

      <Demo
        title="Combinations"
        note="With the toggle off, an empty end leaves nothing at the trailing edge. When the row is too narrow, the trailing controls wrap under the title."
      >
        <AppToolbar
          size="md"
          title="Description, start, end"
          description="Convert between color formats"
          start={addRamp}
          end={
            <>
              <SegmentedControl aria-label="Gamut" size="sm" options={GAMUTS} defaultValue="srgb" />
              {exportButton}
            </>
          }
        />
        <AppToolbar size="md" title="Start, no theme toggle" start={addRamp} themeToggle={false} />
      </Demo>

      <Demo
        title="In context"
        note="In a padded header of an app-shell page. The page gives the header, the pane and the content their room above and below."
      >
        <div className="showcase-page-frame">
          <PageLayout variant="app-shell">
            <PageLayoutHeader padded>
              <AppToolbar title="Opal" description="Convert between color formats" end={exportButton} />
            </PageLayoutHeader>
            <PageLayoutPane padded width="sm">
              <Text as="p" catalog>
                Pane
              </Text>
            </PageLayoutPane>
            <PageLayoutContent as="div">
              <Text as="p" catalog>
                Content
              </Text>
            </PageLayoutContent>
          </PageLayout>
        </div>
      </Demo>
    </Specimen>
  )
}
