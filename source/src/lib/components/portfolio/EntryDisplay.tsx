import type { PortfolioEntry } from "../../../data/contracts/PortfolioEntry.js";
import TechnologyDisplay from "./TechnologyDisplay/TechnologyDisplay.js";

type EntryProps = {
    entry : PortfolioEntry;
}

function EntryDisplay({ entry } : EntryProps) {
    const thumbnailPath = `images/${entry.thumbnail}`;

    return (
        <div className="w-88 h-fit bg-slate-950 rounded-xl p-3">
            <img className="w-full h-16 rounded-lg object-cover" src={thumbnailPath} />
            <div className="w-full text-center text-2xl py-2 text-white font-bold">
                {entry.title}
            </div>
            <TechnologyDisplay technologies={entry.technologies} />
        </div>
    )
}

export default EntryDisplay;