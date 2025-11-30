import type { PortfolioEntry } from "../../../../data/contracts/PortfolioEntry.js";
import TechnologyDisplay from "./TechnologyDisplay/TechnologyDisplay.js";

type EntryDisplayProps = {
    entry : PortfolioEntry;
}

function EntryDisplay({ entry } : EntryDisplayProps) {
    const thumbnailPath = `images/${entry!.thumbnail}`;

    const handleClick = () => {
        const expandUrl = `?portfolioEntry=${entry.title}`;
        window.location.href = expandUrl;
    };

    return (
        <button onClick={handleClick}
                className="w-88 h-fit bg-slate-950 rounded-xl p-3 cursor-pointer relative 
                    duration-200 transition-transform hover:scale-105 hover:rotate-1"
                id={`${entry.title}`}>

            <img className="w-full h-16 rounded-lg object-cover" src={thumbnailPath} />

            <div className="w-full text-center text-2xl py-2 text-white font-bold">
                {entry!.title}
            </div>

            <TechnologyDisplay technologies={entry!.technologies} />
        </button>
    )
}

export default EntryDisplay;