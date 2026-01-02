import '../assets/style.css'
import Background from './Background/Background.js';
import WorkInProgressBar from './Miscellaneous/WorkInProgressBar.js';
import PortfolioDisplay from './Portfolio/Display/PortfolioDisplay.js';
import PortfolioExpand from './Portfolio/Expand/PortfolioExpand.js';

function App() {
  return (
    <>
      <WorkInProgressBar/>
      <div className="h-fit text-4xl text-center font-black text-white text-shadow-lg text-shadow-black">
        Hey! I'm currently renovating my website.
      </div>
      <div className="h-fit text-xl text-center font-black my-2 text-white text-shadow-lg text-shadow-black">
        The current situation is very much work in progress. Please bear with!
      </div>
      <div className="h-fit text-sm text-center font-black mb-8 text-white text-shadow-lg text-shadow-black">
        Styling will be done at the end, so it may look ugly for a while.
      </div>

      <Background />

      <div className="h-400"></div>

      <PortfolioDisplay />
      <PortfolioExpand />
    </>
  )
}

export default App;