import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// styles imported in App.jsx via main.scss
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
