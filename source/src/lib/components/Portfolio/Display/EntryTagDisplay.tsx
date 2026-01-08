import type { PortfolioTag } from "../../../../data/contracts/PortfolioTag.js";
import PortfolioTagDisplay from "../PortfolioTagDisplay.js";

type EntryTagDisplayProps = {
    tags : PortfolioTag[]
}

function EntryTagDisplay( { tags } : EntryTagDisplayProps ){
    return (
        <div className="w-full flex flex-wrap justify-center gap-1.5 pt-1">
            {
                tags.map((tag, index) => (
                    <PortfolioTagDisplay key={index} tag={tag} />
                ))
            }
        </div>
    )
}

export default EntryTagDisplay;