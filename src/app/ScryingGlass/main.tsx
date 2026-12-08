import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../shared/setup'
import { ScryingGlass } from './ScryingGlass'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ScryingGlass />
  </StrictMode>,
)
