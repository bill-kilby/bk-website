import { useContext, useEffect, useState } from "react";
import { PortfolioEntriesContext } from "../../../contexts/PortfolioEntriesContext.js";
import EntryExpand from "./EntryExpand.js";

function PortfolioExpand(){
    const [isPortfolioExpand, setIsPortfolioExpand] = useState(URLContainsPortfolioEntry);

    useEffect(() => {
        const onUrlChange = () => {
            setIsPortfolioExpand(URLContainsPortfolioEntry());
        };

        window.addEventListener("popstate", onUrlChange);

        return () => window.removeEventListener("popstate", onUrlChange);
    }, []);

    if (!isPortfolioExpand) return;

    const entries = useContext(PortfolioEntriesContext);
    const url = new URL(window.location.href);

    const entryTitle = url.searchParams.get("portfolioEntry");
    const entry = entries!.byTitle[entryTitle!];
    
    const handleClick = () => {
        const url = new URL(window.location.href);
        url.search = "";
        window.history.pushState({}, "", url);
        window.dispatchEvent(new Event("popstate"));
    };

    return (
        <button onClick={handleClick}
                className="absolute top-0 left-0 py-4 w-screen h-screen
                    bg-slate-900/70 cursor-pointer">
            
            <EntryExpand entry={entry!} />
        </button>
    )
}

const URLContainsPortfolioEntry = () =>
  new URL(window.location.href).searchParams.has("portfolioEntry");

export default PortfolioExpand;