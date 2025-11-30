import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'          // <-- REQUIRED IMPORT
import './tailwind.css'              // <-- Tailwind entry file

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
