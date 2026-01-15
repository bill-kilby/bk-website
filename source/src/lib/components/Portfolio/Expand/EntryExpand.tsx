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
        <div className="relative w-[90%] mx-auto max-w-300 h-5/6 xs:h-9/12 z-20
                    bg-oat-1000 rounded-4xl py-8 text-center cursor-default"
                    onClick={handleClick}>

            <EntryExpandImages images={entry.images} title={entry.title} />
            <EntryExpandTitle title={entry.title} />
            <EntryExpandDescription description={entry.description} />

            <div className="w-full h-fit hidden sm:block absolute bottom-0 left-0 p-2
                            rounded-b-3xl bg-oat-500">
                <EntryExpandLinks links={entry.links} />
                <EntryExpandTags tags={entry.tags} />
            </div>
        </div>
    )
};

export default EntryExpand;
