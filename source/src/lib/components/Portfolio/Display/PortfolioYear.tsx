import type { PortfolioEntry } from "../../../../data/contracts/PortfolioEntry.js";
import PortfolioRow from "./PortfolioRow.js"

type PortfolioYearProps = {
    year : string,
    entries : PortfolioEntry[]
}


function PortfolioYear({ year, entries } : PortfolioYearProps){
    const bgColour = GetYearBackgroundColour(year);
    if (year === "2020") year = "<2020";
    
    return (
        <div className={`my-20 pb-8 rounded-4xl ${bgColour}`}>
            <div className="w-full hfit pt-4 pb-8 text-6xl 
                            font-bold text-white underline text-center
                            text-shadow-lg text-shadow-gray-900">
                {year}
            </div>
            <PortfolioRow entries={entries} />
        </div>
    )
}

function GetYearBackgroundColour(yearStr : string) : string {
    const year = parseInt(yearStr);
    if (year % 2 == 0){
        return "bg-oat-500/75"
    } else {
        return "bg-oat-1000/75"
    }
}

export default PortfolioYear;