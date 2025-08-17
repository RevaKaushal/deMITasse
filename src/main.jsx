import { StrictMode } from 'react'  //this main.jsx file acts as medium to connect dynamic components root file(apps.jsx) to static file index.html
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
