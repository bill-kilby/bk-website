import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './assets/style.css'
import App from './components/App.js'
import { PortfolioEntriesProvider } from './contexts/PortfolioEntriesContext.js';

const root = document.getElementById("root")!;

createRoot(root).render(
  <StrictMode>
    <PortfolioEntriesProvider>
      <App />
    </PortfolioEntriesProvider>
  </StrictMode>,
)
