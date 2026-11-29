import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'devicon/devicon.min.css'
import '@flaticon/flaticon-uicons/css/regular/rounded.css'
import '@flaticon/flaticon-uicons/css/brands/all.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
