import { useContext, useEffect, useState } from "react";
import { PortfolioEntriesContext } from "../../../contexts/PortfolioEntriesContext.js";
import EntryExpand from "./EntryExpand.js";
import PortfolioExpandBackground from "./PortfolioExpandBackground.js";
import EntryExpandExitButton from "./EntryExpandComponents/EntryExpandExitButton.js";
import UpdatePageMetadata from "../../Miscellaneous/PageMetadataHelper.js";

function PortfolioExpand(){
    const [isPortfolioExpand, setIsPortfolioExpand] = useState(URLContainsPortfolioEntry);
    const entries = useContext(PortfolioEntriesContext);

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
        
        UpdatePageMetadata({
            title: "billkilby.dev",
            description: ".NET Developer based in London.",
            ogTitle: "billkilby.dev",
            ogDescription: ".NET Developer based in London.",
        });
    };


    if (!isPortfolioExpand) return;
    
    const entryTitle = new URL(window.location.href).searchParams.get("portfolioEntry");
    const entry = entries!.byTitle[entryTitle!];
    
    UpdatePageMetadata({
        title: `${entry!.title} | billkilby.dev`,
        description: entry!.description,
        ogTitle: `${entry!.title} | billkilby.dev`,
        ogDescription: entry!.description
    });

    return (
        <>
            <button onClick={handleClick}
                    className="fixed top-0 left-0 py-4 w-full h-screen z-100">
                <PortfolioExpandBackground />
                <EntryExpand entry={entry!} />
            </button>
            <EntryExpandExitButton />
        </>
    )
}

const URLContainsPortfolioEntry = () =>
  new URL(window.location.href).searchParams.has("portfolioEntry");

export default PortfolioExpand;