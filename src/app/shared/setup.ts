// Shared by every page of the site: the package's CSS, the page defaults, and the saved theme applied before the first render.
import { initTheme } from '@careylin/crystals'
// style.css first: it opens with the `@layer` order that page.css slots into.
import '@careylin/crystals/style.css'
import '@careylin/crystals/fonts.css'
import './page.css'

initTheme()
