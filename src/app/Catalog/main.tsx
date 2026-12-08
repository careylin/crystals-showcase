import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ToastProvider } from '@careylin/crystals'
import '../shared/setup'
import { Catalog } from './Catalog'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ToastProvider>
      <Catalog />
    </ToastProvider>
  </StrictMode>,
)
