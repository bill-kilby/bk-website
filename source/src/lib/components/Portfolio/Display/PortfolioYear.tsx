import type { PortfolioEntry } from "../../../../data/contracts/PortfolioEntry.js";
import PortfolioRow from "./PortfolioRow.js"

type PortfolioYearProps = {
    year : string,
    entries : PortfolioEntry[]
}


function PortfolioYear({ year, entries } : PortfolioYearProps){
    const bgColour = GetYearBackgroundColour(year);
    
    let yearText = year;
    if (year === "2020") yearText = "<2020";
    
    return (
        <div className={`my-20 pb-8 rounded-4xl ${bgColour}`}>
            <div className="w-full rounded-t-4xl pb-6 pt-2
                            font-bold underline text-white text-center text-5xl lg:text-6xl
                            text-shadow-lg text-shadow-gray-900">
                {yearText}
            </div>
            <PortfolioRow entries={entries} year={year} />
        </div>
    )
}

function GetYearBackgroundColour(yearStr : string) : string {
    const year = parseInt(yearStr);
    if (year % 2 == 0){
        return "bg-oat-500/80";
    } else {
        return "bg-oat-1000/80";
    }
}

export default PortfolioYear;