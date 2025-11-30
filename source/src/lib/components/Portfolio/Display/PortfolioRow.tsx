import type { PortfolioEntry } from "../../../../data/contracts/PortfolioEntry.js";
import EntryDisplay from "./EntryDisplay.js";

type PortfolioRowProps = {
    entries : PortfolioEntry[]
}

function PortfolioRow( { entries } : PortfolioRowProps){
    return (
        <div className="w-full h-fit flex flex-wrap justify-center gap-4">
            {
                entries.map((entry, index) => (
                    <EntryDisplay key={index} entry={entry} />
                ))
            }
        </div>
    )
}

export default PortfolioRow;