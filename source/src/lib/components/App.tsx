import '../assets/style.css'
import { PortfolioEntriesProvider } from '../contexts/PortfolioEntriesContext.js';
import PortfolioDisplay from './Portfolio/Display/PortfolioDisplay.js';
import PortfolioExpand from './Portfolio/Expand/PortfolioExpand.js';

function App() {
  return (
    <PortfolioEntriesProvider>
      <PortfolioDisplay />
      <PortfolioExpand />
    </PortfolioEntriesProvider>
  )
}

export default App;