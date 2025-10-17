import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ThemeProvider } from './context/ThemeContext.tsx'
import { AddtoCheckoutProvider } from './context/AddtoCheckoutProvider.tsx'
import { ConnectionProvider } from './context/ConnectionContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
    <AddtoCheckoutProvider>
    <ConnectionProvider>
    <App />
    </ConnectionProvider>
    </AddtoCheckoutProvider>
    </ThemeProvider>
  </StrictMode>,
)
