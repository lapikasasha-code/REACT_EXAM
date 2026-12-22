import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import ShopProvider from './context/ShopProvider'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ShopProvider>
      <App />
    </ShopProvider>
  </StrictMode>
)
