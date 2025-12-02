import type { PortfolioEntry } from "../../../../data/contracts/PortfolioEntry.js"
import EntryExpandDescription from "./EntryExpandComponents/EntryExpandDescription.js";
import EntryExpandImages from "./EntryExpandComponents/EntryExpandImages.js";
import EntryExpandLinks from "./EntryExpandComponents/EntryExpandLinks.js";
import EntryExpandTags from "./EntryExpandComponents/EntryExpandTags.js";
import EntryExpandTitle from "./EntryExpandComponents/EntryExpandTitle.js";

type EntryExpandProps = {
    entry : PortfolioEntry;
};

function EntryExpand({ entry } : EntryExpandProps){
    const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
        event.stopPropagation();
    };

    return (
        <div className="relative w-[90%] mx-auto max-w-400 lg:min-h-250 h-fit
                    bg-slate-800 rounded-4xl p-4 cursor-default text-center"
                    onClick={handleClick}>

            <EntryExpandImages images={entry.images} />
            <EntryExpandTitle title={entry.title} />
            <EntryExpandDescription description={entry.description} />

            <div className="w-full h-fit relative lg:absolute lg:bottom-0 lg:left-0 p-4">
                <EntryExpandLinks links={entry.links} />
                <EntryExpandTags technologies={entry.technologies} />
            </div>
        </div>
    )
};

export default EntryExpand;
