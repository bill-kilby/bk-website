import '../assets/style.css'
import { PortfolioEntriesProvider } from './contexts/PortfolioEntriesContext.js';
import Portfolio from './portfolio/Portfolio.js';

function App() {
  return (
    <PortfolioEntriesProvider>
      <Portfolio />
    </PortfolioEntriesProvider>
  )
}

export default App;