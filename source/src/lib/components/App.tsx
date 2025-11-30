import '../assets/style.css'
import { PortfolioEntriesProvider } from './contexts/PortfolioEntriesContext.js';
import PortfolioDisplay from './Portfolio/Display/PortfolioDisplay.js';

function App() {
  return (
    <PortfolioEntriesProvider>
      <PortfolioDisplay />
    </PortfolioEntriesProvider>
  )
}

export default App;