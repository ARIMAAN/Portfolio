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

const root = createRoot(document.getElementById('root')!)
const introDelay = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ? 0
  : Math.max(0, 420 - performance.now())

function renderPortfolio() {
  root.render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

if (introDelay > 0) window.setTimeout(renderPortfolio, introDelay)
else renderPortfolio()
