import type { PortfolioEntry } from "../../../data/contracts/PortfolioEntry.js";
import TechnologyDisplay from "./TechnologyDisplay/TechnologyDisplay.js";

type EntryProps = {
    entry : PortfolioEntry;
}

function EntryDisplay({ entry } : EntryProps) {
    return (
        <div className="w-88 h-fit bg-slate-950 rounded-xl p-3">
            <img className="w-full h-16 rounded-lg" src={entry.thumbnail} />
            <div className="w-full text-center text-3xl pt-1 text-white font-bold">
                {entry.title}
            </div>
            <TechnologyDisplay technologies={entry.technologies} />
        </div>
    )
}

export default EntryDisplay;