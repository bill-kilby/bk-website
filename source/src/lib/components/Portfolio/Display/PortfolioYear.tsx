import type { PortfolioEntry } from "../../../../data/contracts/PortfolioEntry.js";
import PortfolioRow from "./PortfolioRow.js"

type PortfolioYearProps = {
    year : string,
    entries : PortfolioEntry[]
}


function PortfolioYear({ year, entries } : PortfolioYearProps){
    if (year === "2020") year = "<2020";
    
    return (
        <div>
            <div className="w-full hfit py-4 text-5xl font-bold text-white underline text-center">
                {year}
            </div>
            <PortfolioRow entries={entries} />
        </div>
    )
}

export default PortfolioYear;