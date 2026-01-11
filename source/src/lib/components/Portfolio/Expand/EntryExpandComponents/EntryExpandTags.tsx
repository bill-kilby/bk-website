import { PortfolioTag } from "../../../../../data/contracts/PortfolioTag.js";
import PortfolioTagDisplay from "../../PortfolioTagDisplay.js";

type EntryExpandTagsProps = {
    tags: PortfolioTag[];
};

function EntryExpandTags( { tags } : EntryExpandTagsProps){
    return (
        <div className="w-full flex flex-wrap justify-evenly gap-4 my-2 py-1.5
                    bg-oat-500/20 rounded-2xl">
            {
                tags.map((tag, index) => (
                    <PortfolioTagDisplay key={index} tag={tag} />
                ))
            }
        </div>
    );
};

export default EntryExpandTags;