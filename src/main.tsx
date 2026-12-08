import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

window.history.scrollRestoration = 'manual'

const [navigation] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
const { pathname, search, hash } = window.location
if (navigation?.type === 'reload' && pathname === '/' && hash) {
  window.history.replaceState(window.history.state, '', pathname + search)
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
