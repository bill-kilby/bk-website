import type { PortfolioEntry } from "../../../data/contracts/PortfolioEntry.js";
import TechnologyDisplay from "./TechnologyDisplay/TechnologyDisplay.js";

type EntryProps = {
    entry : PortfolioEntry;
}

function EntryDisplay({ entry } : EntryProps) {
    const thumbnailPath = `images/${entry!.thumbnail}`;

    return (
        <button onClick={() => alert("TODO: Make a popup with more information")}
                className="w-88 h-fit bg-slate-950 rounded-xl p-3 cursor-pointer 
                    duration-200 transition-transform hover:scale-105 hover:rotate-1">

            <img className="w-full h-16 rounded-lg object-cover" src={thumbnailPath} />

            <div className="w-full text-center text-2xl py-2 text-white font-bold">
                {entry!.title}
            </div>

            <TechnologyDisplay technologies={entry!.technologies} />
        </button>
    )
}

export default EntryDisplay;