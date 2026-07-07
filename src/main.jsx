import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Tracker  from './Components/Tracker.jsx'
import './index.css'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Tracker/>
  </StrictMode>,
)
