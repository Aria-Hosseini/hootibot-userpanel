import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ThemeProvider } from './context/ThemeContext.tsx'
import { AddtoCheckoutProvider } from './context/AddtoCheckoutProvider.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
    <AddtoCheckoutProvider>
    <App />
    </AddtoCheckoutProvider>
    </ThemeProvider>
  </StrictMode>,
)
