import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, MemoryRouter } from 'react-router-dom'
import { App } from './App'
import './styles.css'

// An embedded preview does not control the address bar, so it keeps routes in memory.
const app =
  import.meta.env.MODE === 'preview' ? (
    <MemoryRouter>
      <App />
    </MemoryRouter>
  ) : (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  )

createRoot(document.getElementById('root')!).render(<StrictMode>{app}</StrictMode>)
