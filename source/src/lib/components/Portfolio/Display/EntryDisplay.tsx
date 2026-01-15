import type { PortfolioEntry } from "../../../../data/contracts/PortfolioEntry.js";
import EntryTagDisplay from "./EntryTagDisplay.js";

type EntryDisplayProps = {
    entry : PortfolioEntry;
    year : string;
}

function EntryDisplay({ entry, year } : EntryDisplayProps) {
    const thumbnailPath = `images/${entry!.thumbnail}`;
    const bgColour = GetYearEntryColour(year);

    const handleClick = () => {
        const url = new URL(window.location.href);
        url.searchParams.set("portfolioEntry", entry.title);
        window.history.pushState({}, "", url);
        window.dispatchEvent(new Event("popstate"));
    };

    return (
        <button onClick={handleClick}
                className={`w-full sm:w-76 md:w-88 h-fit pb-3
                        rounded-2xl ${bgColour}
                        cursor-pointer duration-200 transition-transform hover:scale-105 hover:rotate-1`}>

            <img className="w-full h-16 rounded-lg object-cover" src={thumbnailPath} alt={`${entry.title} Capsule`} />

            <div className="w-full
                            text-center text-2xl text-white font-bold
                            text-shadow-md text-shadow-gray-900">
                {entry!.title}
            </div>

            <EntryTagDisplay tags={entry!.tags} />
        </button>
    )
}

function GetYearEntryColour(yearStr : string) : string {
    const year = parseInt(yearStr);
    if (year % 2 != 0){
        return "bg-oat-500/70"
    } else {
        return "bg-oat-1000/60"
    }
}

export default EntryDisplay;