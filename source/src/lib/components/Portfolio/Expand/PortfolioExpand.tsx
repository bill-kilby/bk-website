import { useContext, useEffect, useState } from "react";
import { PortfolioEntriesContext } from "../../../contexts/PortfolioEntriesContext.js";
import EntryExpand from "./EntryExpand.js";
import PortfolioExpandBackground from "./PortfolioExpandBackground.js";
import EntryExpandExitButton from "./EntryExpandComponents/EntryExpandExitButton.js";

function PortfolioExpand(){
    const [isPortfolioExpand, setIsPortfolioExpand] = useState(URLContainsPortfolioEntry);

    useEffect(() => {
        const onUrlChange = () => {
            setIsPortfolioExpand(URLContainsPortfolioEntry());
        };

        window.addEventListener("popstate", onUrlChange);

        return () => window.removeEventListener("popstate", onUrlChange);
    }, []);

    const handleClick = () => {
        const url = new URL(window.location.href);
        url.search = "";
        window.history.pushState({}, "", url);
        window.dispatchEvent(new Event("popstate"));
    };


    if (!isPortfolioExpand) return;
    
    const entries = useContext(PortfolioEntriesContext);
    const entryTitle = new URL(window.location.href).searchParams.get("portfolioEntry");
    const entry = entries!.byTitle[entryTitle!];

    return (
        <button onClick={handleClick}
                className="fixed top-0 left-0 py-4 w-full h-screen z-100">
            <PortfolioExpandBackground />
            <EntryExpandExitButton />
            <EntryExpand entry={entry!} />
        </button>
    )
}

const URLContainsPortfolioEntry = () =>
  new URL(window.location.href).searchParams.has("portfolioEntry");

export default PortfolioExpand;