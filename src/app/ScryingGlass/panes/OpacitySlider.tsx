import { useState } from 'react'
import { Slider, type Size } from '@careylin/crystals'

/** Slider needs a controlled value, so it gets a little state of its own. */
export function OpacitySlider({ size }: { size: Size }) {
  const [opacity, setOpacity] = useState(66)
  return <Slider size={size} aria-label="Opacity" unit="%" min={0} max={100} value={opacity} onChange={setOpacity} />
}
