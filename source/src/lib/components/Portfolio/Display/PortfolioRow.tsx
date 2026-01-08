import type { PortfolioEntry } from "../../../../data/contracts/PortfolioEntry.js";
import EntryDisplay from "./EntryDisplay.js";

type PortfolioRowProps = {
    entries : PortfolioEntry[];
    year : string;
}

function PortfolioRow( { entries, year } : PortfolioRowProps){
    return (
        <div className="w-full h-fit flex flex-wrap justify-center gap-4">
            {
                entries.map((entry, index) => (
                    <EntryDisplay key={index} entry={entry} year={year} />
                ))
            }
        </div>
    )
}

export default PortfolioRow;