import type { Tone } from '@careylin/crystals'

/** Sample message for each tone, shared by the Callout and Toast demos. */
export const TONE_MESSAGES: Record<Tone, string> = {
  base: 'Only use connectors from developers you trust.',
  muted: 'This feature is still in beta and may change.',
  positive: 'Data is installed and ready to use.',
  negative: 'Couldn’t save your changes. Check your connection.',
  caution: 'Your trial ends in 3 days.',
  info: 'A new version is available.',
}
