import '../assets/style.css'
import Background from './Background/Background.js';
import Header from './Header/Header.js';
import BackToTopButton from './Miscellaneous/BackToTopButton.js';
import WorkInProgressBar from './Miscellaneous/WorkInProgressBar.js';
import PortfolioDisplay from './Portfolio/Display/PortfolioDisplay.js';
import PortfolioExpand from './Portfolio/Expand/PortfolioExpand.js';

function App() {
  return (
    <>
      <WorkInProgressBar/>

      <Background />

      <BackToTopButton />
      <Header />

      <PortfolioDisplay />
      <PortfolioExpand />
    </>
  )
}

export default App;