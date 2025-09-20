import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { UpdateState } from './UpdateState'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UpdateState />
  </StrictMode>,
)
