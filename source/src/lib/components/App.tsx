import '../assets/style.css'
import Background from './Background/Background.js';
import PortfolioDisplay from './Portfolio/Display/PortfolioDisplay.js';
import PortfolioExpand from './Portfolio/Expand/PortfolioExpand.js';

function App() {
  return (
    <>
      <div className="h-fit text-4xl text-center font-black mt-8">
        Hey! I'm currently renovating my website.
      </div>
      <div className="h-fit text-xl text-center font-black my-2">
        The current situation is very much work in progress. Please bear with!
      </div>
      <div className="h-fit text-sm text-center font-black mb-8">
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