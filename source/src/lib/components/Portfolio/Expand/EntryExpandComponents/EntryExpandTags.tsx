import { PortfolioTag } from "../../../../../data/contracts/PortfolioTag.js";
import PortfolioTagDisplay from "../../PortfolioTagDisplay.js";

type EntryExpandTagsProps = {
    tags: PortfolioTag[];
};

function EntryExpandTags( { tags } : EntryExpandTagsProps){
    return (
        <div className="w-full flex flex-wrap justify-evenly gap-4 p-2 bg-slate-900 rounded-3xl  my-1">
            {
                tags.map((tag, index) => (
                    <PortfolioTagDisplay key={index} tag={tag} />
                ))
            }
        </div>
    );
};

export default EntryExpandTags;