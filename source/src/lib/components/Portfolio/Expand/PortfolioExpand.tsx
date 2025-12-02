import { useContext } from "react";
import { PortfolioEntriesContext } from "../../../contexts/PortfolioEntriesContext.js";
import EntryExpand from "./EntryExpand.js";

function PortfolioExpand(){
    const entries = useContext(PortfolioEntriesContext);
    const url = new URL(window.location.href);

    const entryTitle = url.searchParams.get("portfolioEntry");
    if (entryTitle === null) return;
    const entry = entries!.byTitle[entryTitle];
    
    const handleClick = () => {
        window.location.href = window.location.pathname;
    };

    return (
        <button onClick={handleClick}
                className="absolute top-0 left-0 py-4 w-screen h-screen
                    bg-slate-900/70 cursor-pointer">
            
            <EntryExpand entry={entry!} />
        </button>
    )
}

export default PortfolioExpand;