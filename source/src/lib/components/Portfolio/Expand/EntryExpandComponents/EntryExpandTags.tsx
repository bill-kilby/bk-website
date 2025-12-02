import type { PortfolioTechnology } from "../../../../../data/contracts/PortfolioTechnology.js"
import TechnologyTag from "../../TechnologyTag.js";

type EntryExpandTagsProps = {
    technologies: PortfolioTechnology[];
};

function EntryExpandTags( { technologies } : EntryExpandTagsProps){
    return (
        <div className="w-full flex flex-wrap justify-evenly gap-4 p-2 bg-slate-900 rounded-3xl  my-1">
            {
                technologies.map((technology, index) => (
                    <TechnologyTag key={index} technology={technology} />
                ))
            }
        </div>
    );
};

export default EntryExpandTags;