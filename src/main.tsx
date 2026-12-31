import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)
let compatible =
  !location.hash && !matchMedia('(prefers-reduced-motion: reduce)').matches
try {
  if (localStorage.getItem('atwan.theme') === 'light') compatible = false
} catch {
  /* The default theme works without local storage. */
}
if (root.hasChildNodes() && compatible) hydrateRoot(root, app)
else createRoot(root).render(app)
